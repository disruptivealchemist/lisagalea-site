# Lisa Galea launch checks

## Production application

- Verify the release commit and alias in the Vercel project lisagalea-site. Check Home, About, Services, Thought Garden, all articles, Testimonials, Give Back, Contact, Privacy, Terms, sitemap and legacy links.
- On mobile and desktop check heading contrast, keyboard focus, menus, Escape and direct opening of ZiggyZap. Ask for the risk article and follow the link. Check for an actual answer and the ai mode response header. The labelled guide is a fallback.
- Finish all 15 quiz questions. Check the score and download the explanations. Confirm email addresses stay out of chat.
- With mail disabled, check that Prepare email produces a draft and no success message. Never use a visitor’s address for testing.

## Website DNS

The authoritative provider observed on 16 December 2026 was SiteGround. Recheck nameservers, export existing records and confirm current project-specific values in Vercel before changing anything. Update only the website records for the apex and www. Preserve mail, verification, media and unrelated records. Keep the old host available for rollback.

Check both public hostnames over HTTPS from outside the account. Verify www forwards to the canonical apex while keeping the path. Confirm the new homepage and article links, old WordPress redirects, canonical URLs and sitemap. Recheck existing mail and media services.

## Sender verification

Use the account’s Resend Domains page to get the exact verification and sending records. Preserve existing inbound mail. Verify lisagalea.com in Resend and test noreply@lisagalea.com with the provider’s simulator. Once accepted, enable MAIL_DOMAIN_VERIFIED in the production environment and redeploy. Check contact and opt-in quiz delivery using an authorised test inbox. Check refusal without consent.

## Recovery

If server mail fails, remove the mail flag and redeploy. If the application fails, restore the previously working Vercel deployment and review any environment changes separately. If the domain switch fails, restore the saved website DNS records. Confirm both hostnames, TLS, mail and media after recovery.
