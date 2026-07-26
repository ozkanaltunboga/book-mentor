import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["better-sqlite3", "unpdf"],
  experimental: {
    // Windows'ta native SQLite modülünü eşzamanlı sayfa-verisi worker'larında
    // yüklemek erişim ihlali üretebildiği için derleme işçisi tekilleştirilir.
    cpus: 1,
  },
};

export default nextConfig;
