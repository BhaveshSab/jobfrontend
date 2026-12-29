# Private release artifacts

Place the actual `jobautomation-v1.0.0.zip` here for local/VPS development. **Never put a release zip in `public/` or commit one to Git.**

After generating Prisma Client and configuring `DATABASE_URL`, seed its metadata:

```bash
npm run prisma:generate
RELEASE_FILE=private_releases/jobautomation-v1.0.0.zip npm run release:seed
```

For Vercel Private Blob, upload the zip as a private Blob, set `RELEASE_STORAGE_MODE=blob`, and set `RELEASE_STORAGE_KEY` to the Blob pathname when seeding. Vercel uses OIDC automatically; local Blob development can use the server-only `BLOB_READ_WRITE_TOKEN` fallback. With `RELEASE_STORAGE_MODE=local`, place the zip here instead. The download route streams private content and never exposes a static public zip URL.
