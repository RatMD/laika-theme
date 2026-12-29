[![LAIKA Logo](https://raw.githubusercontent.com/RatMD/laika-theme/master/.github/logo.png)](https://laika.works)

RatMD.Laika - OctoberCMS Demonstration Theme
============================================

**Laika** lets you pair the power of OctoberCMS with the ease of Vue 3. Inspired by Inertia, Laika
brings your two favourites together without the headache of managing two routers.

Next stop, the Moon! ... Or visit [laika.works](https://laika.works/) first for more details.

You're currently looking at the **RatMD.Laika** template, which rebuilds the October CMS demo with 
Laika. Explore the [live demo](https://demo.laika.works/) or follow the [demo walkthrough](https://laika.works/docs/demo-theme).

- [RatMD.Laika](https://github.com/RatMD/laika-plugin) (October CMS plugin)
- [@rat.md/laika](https://github.com/RatMD/laika.js) (TypeScript library)
- [RatMD.Laika](https://github.com/RatMD/laika-theme) (October CMS demo theme) **← You’re here**

> [!CAUTION]
> The Laika project is still experimental. Check the
> [upgrade guides](https://laika.works/docs/upgrade-guides) for breaking changes before updating.

## Features

- Follow the **home page** from its October route to a shared Vue layout.
- Render the **October demo to-do list** inside a Vue component.
- Try **AJAX handlers** with a calculator that runs its arithmetic in PHP.
- Explore **Tailor collections** through the blog and wiki.
- Fetch **JSON data** for posts, authors and categories.

## Requirements

- PHP 8.4+ and October CMS 4.2+ (4.4+ recommended) with RatMD.Laika 0.2.1.
- Keep `October.Demo` enabled for `demoTodo` and `backendLink`.
- Demo 0.2.2 uses `@rat.md/laika` `^0.2.2` and Vue 3.5.
- To rebuild the theme, use Node.js 24+ with npm and Vite 7.

## Installation

From the root of your October CMS project, install the plugin and fetch the demo theme from GitHub:

```sh
php artisan plugin:install RatMD.Laika
php artisan theme:install RatMD.Laika --from=git@github.com:RatMD/laika-theme.git
```

Skip the first command if the plugin is already installed. Preview **Laika Demonstration**
in the October CMS backend to explore it without changing your live theme.

## Usage

Open [pages/Index.vue](pages/Index.vue) and follow it to [layouts/Home.vue](layouts/Home.vue).
Then compare [pages/Components.vue](pages/Components.vue) with [pages/Ajax.vue](pages/Ajax.vue)
to see how a CMS component and a PHP handler work in Vue.

To edit the frontend, run these commands from `themes/ratmd-laika`:

```sh
npm install
npm run dev
```

Once `package-lock.json` matches `package.json`, you can use `npm ci` for a clean install.

Keep the October CMS preview open while Vite runs. Stop the development server and run
`npm run build` to regenerate the production assets in `assets/build`.

## Documentation

See [Demo Theme](https://laika.works/docs/demo-theme) and
[Create your first theme](https://laika.works/docs/first-theme).

## Testing

Run `npm run type-check` in the theme directory.

## Copyright & License

Published under the [MIT License](LICENSE.md). \
Copyright © 2026 Sam <sam@rat.md> (https://rat.md)