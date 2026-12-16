# Lisa Galea deployment

The production source is the main branch of disruptivealchemist/lisagalea-site. The Vercel project is queen-bees-projects/lisagalea-site. Use https://lisagalea-site.vercel.app to check the published build independently of the apex domain. The separate CMS experiment and media site have different projects.

1. Work from a clean checkout. Keep raw imports, local edits, credentials and working folders out of the release.
2. Run `npm ci`, `npm audit`, `npx eslint src` and `npm run build`. Check desktop and mobile, the article links, chat, quiz, keyboard navigation, consent and contact behaviour with `npm run start`.
3. Review the staged diff. Push the tested commit to main and verify the deployment commit, Ready status and production alias in Vercel. Run the [launch checks](GO-LIVE-RUNBOOK.md) again on the live build.

## Environment

Keep server credentials in Vercel. Use local test values in ignored files only. Redeploy after production settings change.

| Setting | Purpose |
| --- | --- |
| OPENROUTER_API_KEY and OPENROUTER_MODEL | ZiggyZap. Set the public model ID as a readable variable and keep the API key secret. Empty or retired settings default to meta/muse-ember-1.1:free. Check for rate limits before events. If the service is unavailable the site labels its local article guide. |
| RESEND_API_KEY and MAIL_DOMAIN_VERIFIED | Keep the flag unset until sender verification and a successful delivery test. Only the literal value true enables server mail. |
| AGENTS_API_KEY | Server-side key for the private agent route. The production builder UI is disabled. |
| NEXT_PUBLIC_SITE_URL | https://lisagalea.com |
| NEXT_PUBLIC_ADOBE_KIT_ID | Public web font kit identifier if configured. |
