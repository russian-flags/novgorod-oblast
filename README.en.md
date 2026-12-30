# @russian-flags/novgorod-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Novgorod Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Новгородской_области) contains 10 cities. The package includes 8 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

No flag is bundled for Malaya Vishera, Okulovka.

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

The Soltsy entry uses the flag of Soletsky Municipal Okrug. The Chudovo entry uses the flag of Chudovsky Municipal District.

## Preview

The eight SVG files total **66.87 kB** (66,867 bytes).

| City | Flag | slug | SVG size |
| --- | --- | --- | ---: |
| [Borovichi](<https://commons.wikimedia.org/wiki/File:Flag_of_Borovichi_(Novgorod_oblast).png>) | <img src="./assets/borovichi/index.svg" width="120" alt="Borovichi"> | `borovichi` | 2.97 kB |
| [Valday](<https://commons.wikimedia.org/wiki/File:Flag_of_Valday_(Novgorod_oblast).png>) | <img src="./assets/valday/index.svg" width="120" alt="Valday"> | `valday` | 5.13 kB |
| [Veliky Novgorod](<https://commons.wikimedia.org/wiki/File:Flag_of_Veliky_Novgorod.svg>) | <img src="./assets/veliky-novgorod/index.svg" width="120" alt="Veliky Novgorod"> | `veliky-novgorod` | 26.86 kB |
| [Pestovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Pestovo_(Novgorod_oblast).png>) | <img src="./assets/pestovo/index.svg" width="120" alt="Pestovo"> | `pestovo` | 5.29 kB |
| [Soltsy](<https://commons.wikimedia.org/wiki/File:Flag_of_Soletsky_rayon.png>) | <img src="./assets/soltsy/index.svg" width="120" alt="Soltsy"> | `soltsy` | 8.06 kB |
| [Staraya Russa](<https://commons.wikimedia.org/wiki/File:Flag_of_Staraya_Russa_(Novgorod_oblast).png>) | <img src="./assets/staraya-russa/index.svg" width="120" alt="Staraya Russa"> | `staraya-russa` | 6.94 kB |
| [Kholm](<https://www.vexillographia.ru/russia/subjects/towns/holm.htm>) | <img src="./assets/kholm/index.svg" width="120" alt="Kholm"> | `kholm` | 10.36 kB |
| [Chudovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Chudovsky_district.png>) | <img src="./assets/chudovo/index.svg" width="120" alt="Chudovo"> | `chudovo` | 1.26 kB |

## Features

- Metadata and SVG flags for 8 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/novgorod-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/novgorod-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/novgorod-oblast";

console.log(settlements[0]);
// {
//   "slug": "borovichi",
//   "code": "BOROVICHI",
//   "nameRu": "Боровичи",
//   "nameEn": "Borovichi",
//   "flagAlt": "Флаг городского поселения города Боровичи Боровичского муниципального района",
//   "aliases": []
// }

const image = await loadFlag("borovichi", {
  alt: "Flag of Borovichi",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/novgorod-oblast/flags/borovichi";
import svgUrl from "@russian-flags/novgorod-oblast/svg/borovichi";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/novgorod-oblast/flags/borovichi.svg";
import svgUrl from "@russian-flags/novgorod-oblast/svg/borovichi.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/novgorod-oblast@0.1.0/dist/flags/borovichi.svg" alt="Flag of Borovichi" />
```

## City Lookup

Most functions accept:

- slug: `"veliky-novgorod"`;
- code: `"VELIKY_NOVGOROD"`;
- Russian name: `"Великий Новгород"`;
- English name: `"Veliky Novgorod"`;
- alias: `"Veliky Novgorod"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/novgorod-oblast";

console.log(settlements.length); // 8
console.log(settlementSlugs.includes("borovichi")); // true

console.log(resolveSettlementSlug("BOROVICHI")); // "borovichi"
console.log(resolveSettlementSlug("Боровичи")); // "borovichi"
console.log(resolveSettlementSlug("VELIKY_NOVGOROD")); // "veliky-novgorod"
console.log(resolveSettlementSlug("Veliky Novgorod")); // "veliky-novgorod"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/novgorod-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("borovichi");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/novgorod-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/novgorod-oblast>
- Issues: <https://github.com/russian-flags/novgorod-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
