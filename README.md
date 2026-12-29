# @russian-flags/novgorod-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Новгородской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Новгородской области](https://ru.wikipedia.org/wiki/Города_Новгородской_области) содержит 10 записей. В пакет включено флагов — 8. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Не включены города Малая Вишера, Окуловка.

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

Для следующих городов показаны флаги муниципальных образований — Сольцы. Прежние варианты доступны в файлах `assets/<slug>/alternative.svg`. Они не входят в API пакета.

## Превью

| Город | Флаг | Размер | slug |
| --- | --- | ---: | --- |
| [Боровичи](<https://commons.wikimedia.org/wiki/File:Flag_of_Borovichi_(Novgorod_oblast).png>) | <img src="./assets/borovichi/index.svg" width="120" alt="Боровичи"> | 16,20 Кбайт | `borovichi` |
| [Валдай](<https://commons.wikimedia.org/wiki/File:Flag_of_Valday_(Novgorod_oblast).png>) | <img src="./assets/valday/index.svg" width="120" alt="Валдай"> | 28,28 Кбайт | `valday` |
| [Великий Новгород](<https://commons.wikimedia.org/wiki/File:Flag_of_Veliky_Novgorod.svg>) | <img src="./assets/veliky-novgorod/index.svg" width="120" alt="Великий Новгород"> | 28,60 Кбайт | `veliky-novgorod` |
| [Пестово](<https://commons.wikimedia.org/wiki/File:Flag_of_Pestovo_(Novgorod_oblast).png>) | <img src="./assets/pestovo/index.svg" width="120" alt="Пестово"> | 8,58 Кбайт | `pestovo` |
| [Сольцы](<https://commons.wikimedia.org/wiki/File:Flag_of_Soletsky_rayon.png>) | <img src="./assets/soltsy/index.svg" width="120" alt="Сольцы"> | 24,40 Кбайт | `soltsy` |
| [Старая Русса](<https://commons.wikimedia.org/wiki/File:Flag_of_Staraya_Russa_(Novgorod_oblast).png>) | <img src="./assets/staraya-russa/index.svg" width="120" alt="Старая Русса"> | 29,71 Кбайт | `staraya-russa` |
| [Холм](<https://www.vexillographia.ru/russia/subjects/towns/holm.htm>) | <img src="./assets/kholm/index.svg" width="120" alt="Холм"> | 167,08 Кбайт | `kholm` |
| [Чудово](<https://commons.wikimedia.org/wiki/File:Flag_of_Chudovsky_district.png>) | <img src="./assets/chudovo/index.svg" width="120" alt="Чудово"> | 4,53 Кбайт | `chudovo` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (8).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/novgorod-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/novgorod-oblast
```

## Быстрый старт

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
  alt: "Флаг города Боровичи",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/novgorod-oblast/flags/borovichi";
import svgUrl from "@russian-flags/novgorod-oblast/svg/borovichi";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/novgorod-oblast/flags/borovichi.svg";
import svgUrl from "@russian-flags/novgorod-oblast/svg/borovichi.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/novgorod-oblast@0.1.0/dist/flags/borovichi.svg" alt="Флаг города Боровичи" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"veliky-novgorod"`;
- код: `"VELIKY_NOVGOROD"`;
- русское название: `"Великий Новгород"`;
- английское название: `"Veliky Novgorod"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/novgorod-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("borovichi");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/novgorod-oblast>
- Issues: <https://github.com/russian-flags/novgorod-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
