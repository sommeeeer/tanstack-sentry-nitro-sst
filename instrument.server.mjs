import * as Sentry from '@sentry/tanstackstart-react'
Sentry.init({
  dsn: 'https://8edc7d17f0de2e16c3ae00f0c99f2fde@o4510901489893376.ingest.de.sentry.io/4510907345010768',
  // Adds request headers and IP for users, for more info visit:
  // https://docs.sentry.io/platforms/javascript/guides/tanstackstart-react/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
})
