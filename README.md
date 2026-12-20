# Sakshi weds Kevin (Sakshi's side)

A wedding invitation in the mountains: one long scroll, built after the reference film.

1. **Gate.** The names in a golden arch, English or Gujarati, then “Tap to Enter”. The song starts on the tap.
2. **Flight.** The arch dissolves, the clouds part and the view climbs into a starry sky, where the names rise from behind a mountain.
   The page then scrolls by itself until the guest touches it.
3. **Scroll.** Shiv and Parvati · the invitation card · the temple · six golden celebration cards · the Shivling · “Meet the Bride & Groom” ·
   two hands · a wheel of photos · the families · the maps · the bride's feet · the reply on WhatsApp · the countdown · the last scene.

## Paintings

The scenes are paintings in `src/art/`. The prompts and file names are in [`ART_PROMPTS.md`](ART_PROMPTS.md). Until a picture is there,
a simple drawn mountain scene stands in for it. The two hands and the bride's feet stay hidden until their pictures exist.

## Edit the details

English text lives in [`src/invite/config.ts`](src/invite/config.ts) and Gujarati in [`src/invite/config.gu.ts`](src/invite/config.gu.ts);
new text goes in both. Set the WhatsApp number that receives the replies in `RSVP.whatsapp` (config.ts).

One site serves three invitations: `/one`, `/two` (same as the plain link) and `/family`. `?to=Name` adds a guest's name, `?links` opens
the private link maker, and `?open` skips the first screen (`?open&gu` for Gujarati).

## Run

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.
