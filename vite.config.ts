import { defineConfig } from "vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { sentryTanstackStart } from "@sentry/tanstackstart-react/vite";

import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

const config = defineConfig({
  build: {
    sourcemap: true,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    sentryTanstackStart({
      org: "testappliaction",
      project: "javascript-tanstackstart-react",
      authToken: process.env.SENTRY_AUTH_TOKEN,
      sourcemaps: {
        // https://github.com/sst/sst/blob/432418a2bb8/platform/src/components/aws/tan-stack-start.ts#L409
        assets: ["./.output/**/*"],
        ignore: ["**/node_modules/**"],
        filesToDeleteAfterUpload: ["./dist/**/*.map", "./.output/**/*.map"],
      },
    }),
  ],
  nitro: {
    preset: "aws-lambda",
    awsLambda: {
      streaming: true,
    },
    sourcemap: true,
  },
});

export default config;
