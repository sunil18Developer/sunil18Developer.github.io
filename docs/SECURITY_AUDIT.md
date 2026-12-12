# Security Audit

## Passed

- No API keys, access tokens, passwords or signing files are present.
- No private Android source, keystore or internal URLs are included.
- The workflow uses read-only contents permissions plus the standard Pages deployment permissions.
- No analytics or tracking script is installed.
- No server-side runtime or database is used.
- External links use public HTTPS resources or the public GitHub profile.
- The app-ads.txt publisher field is an explicit placeholder.

## Manual review before release

- Inspect Git history and the public repository settings for unintended files.
- Replace app-ads.txt with the verified AdMob publisher ID.
- Verify the privacy policy against the final Android application dependencies and manifest.
- Confirm that screenshots contain no private UI data.
- Review third-party SDK consent and network behavior.
- Run `npm audit` and apply safe dependency updates when appropriate.
