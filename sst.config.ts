// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "aws-tanstack-start",
      removal: input.stage === "production" ? "retain" : "remove",
      home: "aws",
    };
  },
  async run() {
    new sst.aws.TanStackStart("tanstack-sentry-nitro-sst", {
      environment: {
        SENTRY_AUTH_TOKEN:
          // DONT DO THIS IN PROD, THIS IS JUST FOR TESTING PURPOSES
          "YOUR_TOKEN",
      },
    });
  },
});
