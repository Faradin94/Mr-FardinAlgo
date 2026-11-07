import { defineConfig, globalIgnores } from "eslint/config"
import nextCoreWebVitals from "eslint-config-next/core-web-vitals"

const eslintConfig = defineConfig([
  ...nextCoreWebVitals,
  {
    rules: {
      "no-console": "warn",
      "no-debugger": "warn",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  globalIgnores([
    "node_modules/**",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".backup-phase4/**",
  ]),
])

export default eslintConfig
