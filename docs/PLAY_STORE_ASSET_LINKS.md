# Play Store / TWA Digital Asset Links

Trusted Web Activity (TWA) and Play App Signing need
`https://anodeh.co.za/.well-known/assetlinks.json` to list the Android
package and its signing-certificate SHA-256 fingerprints.

## Placeholder file

The live file is `public/.well-known/assetlinks.json`:

- Package: `za.co.anodeh.app`
- `sha256_cert_fingerprints` starts as an **empty array** until you sign
  the app (JSON cannot hold comments)

Fill fingerprints after you have a release keystore or Play App Signing
certificate, then redeploy.

## Fingerprint from a local keystore (`keytool`)

```bash
keytool -list -v -keystore /path/to/your-release.keystore -alias YOUR_ALIAS
```

Copy the **SHA256** line (colons optional; Google accepts either form), for
example:

```text
AB:CD:EF:12:...
```

Put it in the array:

```json
"sha256_cert_fingerprints": [
  "AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90"
]
```

## Fingerprint from Play App Signing

1. Open [Google Play Console](https://play.google.com/console) → your app.
2. **Setup → App signing** (or **Release → Setup → App integrity**).
3. Under **App signing key certificate**, copy the **SHA-256 certificate
   fingerprint**.
4. Add that value to `sha256_cert_fingerprints` in
   `public/.well-known/assetlinks.json`.

If you also upload with an upload key, include **both** the app signing
and upload key SHA-256 values in the array so local and Play-signed
builds verify.

## Verify after deploy

```bash
curl -sI https://anodeh.co.za/.well-known/assetlinks.json
# Expect: HTTP 200 and Content-Type: application/json

curl -s https://anodeh.co.za/.well-known/assetlinks.json
```

Google’s statement list tester:

`https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://anodeh.co.za&relation=delegate_permission/common.handle_all_urls`

## Related files

- Web app manifest: `public/manifest.webmanifest` (linked from the root layout)
- Middleware allowlists `/.well-known` so auth layout logic does not touch it
