import { app, BrowserWindow, shell, session } from "electron";
import http from "node:http";
import path from "node:path";
import next from "next";

let server;
let mainWindow;

if (process.env.BOOKMENTOR_TEST_USER_DATA) {
  app.setPath("userData", path.resolve(process.env.BOOKMENTOR_TEST_USER_DATA));
}

function isInternalUrl(value, origin) {
  try {
    return new URL(value).origin === origin;
  } catch {
    return false;
  }
}

async function startBookMentorServer() {
  const appRoot = app.getAppPath();
  const userData = app.getPath("userData");
  process.env.DATABASE_URL = path.join(userData, "bookmentor.db");
  process.env.BOOKMENTOR_DATA_DIR = userData;
  process.env.BOOKMENTOR_MIGRATIONS_DIR = path.join(appRoot, "drizzle");
  const unpackedRoot = app.isPackaged
    ? appRoot.replace(/app\.asar$/, "app.asar.unpacked")
    : appRoot;
  process.env.BOOKMENTOR_SQLITE_NATIVE_BINDING = path.join(
    unpackedRoot,
    "desktop",
    "native",
    `${process.platform}-${process.arch}`,
    "better_sqlite3.node",
  );
  process.env.HOSTNAME = "127.0.0.1";

  const nextApp = next({
    dev: !app.isPackaged,
    dir: appRoot,
    hostname: "127.0.0.1",
    port: 0,
  });
  await nextApp.prepare();
  const handler = nextApp.getRequestHandler();
  server = http.createServer((request, response) => handler(request, response));
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Yerel uygulama sunucusu başlatılamadı.");
  return `http://127.0.0.1:${address.port}`;
}

async function createWindow() {
  const origin = await startBookMentorServer();
  const appRoot = app.getAppPath();
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  mainWindow = new BrowserWindow({
    title: "BookMentor",
    icon: path.join(appRoot, "build", "icon.png"),
    width: 1360,
    height: 900,
    minWidth: 980,
    minHeight: 680,
    backgroundColor: "#f4f2eb",
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  mainWindow.removeMenu();
  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!isInternalUrl(url, origin)) void shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!isInternalUrl(url, origin)) {
      event.preventDefault();
      void shell.openExternal(url);
    }
  });
  await mainWindow.loadURL(origin);
}

const hasLock = app.requestSingleInstanceLock();
if (!hasLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
  app.whenReady().then(createWindow).catch((error) => {
    console.error("BookMentor başlatılamadı:", error);
    app.quit();
  });
}

app.on("window-all-closed", () => {
  if (server) server.close();
  app.quit();
});
