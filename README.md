# Wedding thank-you page

A single-page thank-you for wedding guests. Next.js, TypeScript, Tailwind CSS and Framer Motion, exported as plain static files.

## Make it yours

1. **Names and date:** edit the top of `src/content.ts`.
2. **Photos:** replace the files in `photos/`, keeping the same names. JPG, PNG, WebP and AVIF work; export iPhone HEIC photos as JPG first.
   - `hero`, `message` and `closing` look best as portrait photos with the couple near the centre. If someone is cropped out, adjust `focus` in `src/content.ts`.
   - Gallery photos can be any shape. Add, remove or reorder them, and edit captions and descriptions, in the `gallery` list.
   - Restart `npm run dev` after changing photos. Resizing, compression and the link-preview image are automatic.
3. **Music (optional):** the music button plays a built-in harp piece. To use your own track, put it in `public/` and set `musicFile` in `src/content.ts`. Use a recording you have the rights to.

## Run

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished site to out/
```

## Publish

Set `NEXT_PUBLIC_SITE_URL` to the final address, for example `https://example.com`, before building. Link previews on WhatsApp and social media need it.

- **Vercel:** import the project and add the variable under Environment Variables. No other settings are needed.
- **Cloudflare Workers:** set the variable in your shell, then run `npm run build` and `npx wrangler deploy`.

Point the QR code at the final address, and test it on a phone before printing.
