# katrushenkov.github.io

Личный блог на [Hugo](https://gohugo.io) с темой
[hello-friend-ng](https://github.com/rhazdon/hugo-theme-hello-friend-ng)
(подключена git-сабмодулем в `themes/hello-friend-ng`).

Сайт: <https://katrushenkov.github.io/>

## Начало работы

```bash
git clone --recurse-submodules git@github.com:katrushenkov/katrushenkov.github.io.git
cd katrushenkov.github.io
```

Если репозиторий уже склонирован без `--recurse-submodules`:

```bash
git submodule update --init --recursive
```

Нужен **Hugo extended** той же версии, что в CI — см. `HUGO_VERSION`
в `.github/workflows/deploy.yml`.

Стили темы компилируются **Dart Sass** — исполняемый файл `sass` должен быть
в `PATH` (версия — `DART_SASS_VERSION` в том же workflow). Например, на Arch:
`pacman -S dart-sass`, или скачать архив с
[релизов](https://github.com/sass/dart-sass/releases) и добавить в `PATH`.

## Локальный просмотр

```bash
hugo server        # http://localhost:1313, черновики скрыты
hugo server -D     # вместе с черновиками (draft: true)
```

## Новый пост

```bash
hugo new content posts/YYYYMMDD-slug.md   # раздел Posts
hugo new content blog/YYYYMMDD-slug.md    # раздел Blog
```

Шаблоны front matter лежат в `archetypes/`. URL поста повторяет путь файла:
`content/posts/linux/20210320-post.md` → `/posts/linux/20210320-post/`.

Картинки в Markdown обрабатывает render-image hook
(`layouts/_default/_markup/render-image.html`). Рекомендуемый способ —
page bundle: пост как `index.md` рядом с файлами картинок, ссылка по имени
файла (`![alt](photo.jpg "подпись")`). JPEG/PNG/WebP из бандла или из
`assets/` получают responsive-варианты WebP (480/800/1200w), атрибуты
`width`/`height` и lazy loading; SVG и GIF не перекодируются, внешние URL
и файлы из `static/` проходят как есть. Отдельно стоящая картинка с
title оформляется в `<figure>`, title становится подписью.

## Деплой

Пуш в `main` запускает GitHub Actions (`.github/workflows/deploy.yml`):
сборка `hugo --minify` и публикация в GitHub Pages. Ручной перезапуск —
вкладка Actions → «Deploy Hugo site to Pages» → Run workflow.

В PR workflow дополнительно проверяет собранный сайт линкером ссылок
Lychee (вторая сборка с `--baseURL /` в `public-linkcheck/`, чтобы ссылки
резолвились локально, а не по уже опубликованному проде). Исключения для
URL, недоступных краулерам, — в `.lycheeignore`.

Версии Hugo и Dart Sass, закреплённые env-переменными в workflow,
предлагает обновить Renovate (`renovate.json`, regex-менеджер; Dart Sass
ограничен веткой 1.x, потому что тема опирается на `@import`). GitHub Actions
и сабмодуль темы по-прежнему ведёт Dependabot.

`public/` и `resources/_gen/` — результат сборки, в git не хранятся.

## Обновление темы

```bash
git submodule update --remote themes/hello-friend-ng
hugo server                       # проверить, что всё выглядит как надо
git add themes/hello-friend-ng && git commit -m "Update theme"
```

`layouts/partials/head.html` — копия партиала темы с локальными фиксами
(список изменений — в комментарии в начале файла; ключевое — Dart Sass
вместо LibSass, шрифты через asset pipeline, source map и отмена `minify`
только под `hugo server`). Также переопределены
`layouts/partials/header.html`, `menu.html`, `social-icons.html`,
`theme-toggle-icon.html` и `assets/js/menu.js` (aria-разметка шапки;
у каждого файла в начале комментария, что именно изменено относительно
темы). При обновлении темы сверьте их с оригиналами:

```bash
diff themes/hello-friend-ng/layouts/partials/head.html layouts/partials/head.html
```

Из темы на сайт не попадают неиспользуемые файлы: флаги языкового меню и
шрифт Inter (`[module]` в конце `config.toml`), а их CSS отключают пустые
`assets/scss/_flag-icons.scss` и `assets/scss/_fonts.scss`. Если в новой
версии темы появится папка, которой нет в этом списке маунтов, её нужно туда
добавить, иначе Hugo её не увидит.

## Шрифты

IBM Plex (Serif — текст статей, Sans — заголовки, даты и меню, Mono — код),
лицензия SIL OFL. Файлы лежат в `static/fonts/ibm-plex/` (только кириллица и
латиница), правила — в `assets/css/fonts.css`: файл проходит через Hugo
asset pipeline (minify + fingerprint) в `layouts/partials/head.html` и
печатается в `/css/fonts.min.<hash>.css`, откуда относительные
`../fonts/...` URL резолвятся в файлы шрифтов. Он загружается после CSS темы
и перекрывает её шрифты, поэтому тему править не нужно.

Фавиконки (тема их не поставляет) лежат в `static/`: `favicon.ico`,
`favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`,
`android-chrome-192x192.png`, `android-chrome-512x512.png`,
`safari-pinned-tab.svg`, `site.webmanifest`. Цвета — `[params.favicon]`
в `config.toml` (`#252627`, как фон `og.png`).
