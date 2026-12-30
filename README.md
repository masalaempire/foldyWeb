# Foldy

The website for [foldy.simonlm.one](https://foldy.simonlm.one). The [Mac app and installer source](https://github.com/masalaempire/foldy) live in a separate repository.

## Preview

Run `python3 -m http.server 4187 --bind 127.0.0.1 --directory public` and open [the local site](http://127.0.0.1:4187/). The page needs no build step. Fonts, trailer, captions, installer and the interactive MacBook frames are hosted here.

## Cloudflare

Connect the repository root on branch `main` and attach the custom domain `foldy.simonlm.one` to the chosen project.

- [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/) — use the project name `foldy-web` from `wrangler.jsonc`, leave the build command empty and deploy with `npx wrangler deploy`. The assets directory is `public`.
- [Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) — select no framework, use `exit 0` as the build command and set the output directory to `public`.

## Downloads

The two download links serve the same Foldy 0.5.0 disk image. This build targets macOS 14 or newer on an Apple silicon MacBook with a supported lid angle sensor. It is ad hoc signed and unnotarized.

SHA-256 for `public/download/Foldy-0.5.0.dmg`

```
ec54fcf84db55da503abe74c5255429b886e55932cda1dc3a2f14518d9c7ea4e
```

For a new release, follow the [packaging instructions](https://github.com/masalaempire/foldy/tree/main/FoldyDMG), replace the versioned file in `public/download`, and update both links, the build notes in `public/index.html` and this checksum. Test the downloaded file against the packaged copy.

The Plus Jakarta Sans and Caveat fonts include their respective licenses in `public/fonts`. The [Foldy source](https://github.com/masalaempire/foldy/blob/main/LICENSE) is MIT licensed.
