# AdMob Setup

The current `public/app-ads.txt` contains a configuration placeholder and must not be treated as verified AdMob authorization.

1. Sign in to AdMob and open the account Publisher ID.
2. Replace `REPLACE_WITH_REAL_PUBLISHER_ID` in `public/app-ads.txt` with the real `pub-` ID.
3. Keep the first and last fields as `google.com` and `f08c47fec0942fa0`.
4. Use `DIRECT` only if the account relationship is direct.
5. Deploy and test `https://sunil18developer.github.io/app-ads.txt`.
6. Confirm authorization in AdMob. Website publishing alone does not complete verification.

Do not add private keys or credentials to this repository.
