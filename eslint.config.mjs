import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [...nextVitals, ...nextTypescript, {
  ignores: [".next/**", "coverage/**", "node_modules/**", "node_modules.failed-install/**", "drizzle/**"],
}];

export default config;
