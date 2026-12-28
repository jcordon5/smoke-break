# Smoke Break

Any book, rolled into five-minute cigarettes. Twenty to a pack.

**[Roll one here](https://smokeabook.pages.dev/)**. It works in the browser.

![A pack of twenty five-minute reads](docs/og.png)

Pick an EPUB. It gets cut into pieces of about five minutes, where chapters, scenes and paragraphs end, and you get a new EPUB back: packs of twenty, each with its warning label. Your original book is not touched.

- Your book never leaves the browser. There is no server, no account and no tracking.
- When you light one on the page, it burns as you scroll.
- You can pass a cigarette on. The text travels inside the link itself, so nothing is stored anywhere.
- On the e-reader, each one opens with a QR code that passes it to a friend: all of it if it fits, most of it if not. The text is inside the code.
- You can install the page as an app. It works offline.
- Two packs are on the house: twenty short stories (English or Spanish), and *Dr Jekyll and Mr Hyde*.
- Books with DRM cannot be rolled.

No tobacco was involved.

## On a CrossPoint reader

`smoke-break.crosspoint-plugin/` is a plugin for [CrossPoint](https://github.com/crosspoint-reader/crosspoint-reader). It adds the same page to the reader's own web interface, so a book goes from your computer to the reader already rolled. The free packs can also be downloaded on the reader itself.

Install it from Plugin Hub on the reader (Home > Plugins), or copy the folder to `/.crosspoint/plugins/smoke-break/` on the SD card. Then open File Transfer on the reader, go to its web page and look in Plugins.

## How a whole cigarette fits in a QR code

Both sides already know the language. Before packing a cigarette, the page reads a pile of public domain stories (`web/sabe-en.txt`, `web/sabe-es.txt`), so it only has to write down what it would not have guessed. It is a small context-mixing compressor, in `web/src/prensa.js`. Changing one comma in those files breaks every code made before.

## Building

Plain JavaScript, no dependencies. The sources are in `web/src`.

```
python3 web/monta.py      # builds docs/ and the plugin
node web/packs.mjs        # rolls the free packs again (needs playwright)
```

Both take a base URL if you want to host your own copy.

## Credits

Code: MIT. Short stories: [Wikisource](https://wikisource.org), public domain. *Jekyll and Hyde*: Project Gutenberg. Fonts: Bricolage Grotesque and Newsreader, SIL Open Font License.
