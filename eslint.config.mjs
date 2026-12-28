import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "eslint-plugin-vitest";

const mockMessage =
  "Mocks nao sao permitidos: os testes devem usar o servidor HTTP e as dependencias reais (ver AGENTS.md).";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: mockMessage,
          doMock: mockMessage,
          unmock: mockMessage,
          doUnmock: mockMessage,
          importMock: mockMessage,
          mocked: mockMessage,
          mockObject: mockMessage,
          fn: mockMessage,
          spyOn: mockMessage,
          stubGlobal: mockMessage,
          stubEnv: mockMessage,
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
