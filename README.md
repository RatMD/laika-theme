RatMD.Laika - OctoberCMS Demonstration Theme
============================================

This theme rebuilds the October CMS demo with [RatMD.Laika](https://github.com/RatMD/laika-plugin)
and [laika.js](https://github.com/RatMD/laika.js). Start with a familiar page, then open its Vue
file to see how October supplies the data and Vue renders it.

Visit [laika.works](laika.works) for more details.

- [RatMD.Laika](https://github.com/RatMD/laika-plugin) (OctoberCMS Plugin) 
- [@rat.md/laika](https://github.com/RatMD/laika.js) (TypeScript library) 
- [RatMD.Laika](https://github.com/RatMD/laika-theme) (OctoberCMS Demo Template) 

> [!CAUTION]
> The Laika project is still experimental. Check for breaking changes before upgrading.

## Features

- Follow the **home page** from its October route to a shared Vue layout.
- Render the **October demo to-do list** inside a Vue component.
- Try **AJAX handlers** with a calculator that runs its arithmetic in PHP.
- Explore **Tailor collections** through the blog and wiki.
- Fetch **JSON data** for posts, authors and categories.

## Requirements

- October CMS 4.2+ (Recommended: 4.4+), using PHP 8.4+ with RatMD.Laika.
- Keep `October.Demo` enabled for `demoTodo` and `backendLink`.
- Development: node.js 22+, with npm and vite.

## Installation

From the root of your October CMS project, install the plugin and fetch the demo theme from GitHub:

```sh
php artisan plugin:install RatMD.Laika
php artisan theme:install RatMD.Laika --from=git@github.com:RatMD/laika-theme.git
```

Skip the first command if the plugin is already installed. Preview **Laika Demonstration**
in the October CMS backend to explore it without changing your live theme.

## Usage

Open [pages/Index.vue](pages/Index.vue) and follow its layout to [layouts/Home.vue](layouts/Home.vue).
Then compare [pages/Components.vue](pages/Components.vue) with [pages/Ajax.vue](pages/Ajax.vue)
to see how a CMS component and a PHP handler work in Vue.

To edit the frontend, run these commands from `themes/ratmd-laika`:

```sh
npm ci
npm run dev
```

Keep the October CMS preview open while Vite runs. Stop the development server and run
`npm run build` to regenerate the production assets in `assets/build`.

## Documentation

See [Demo Theme](https://laika.works/docs/demo-theme) and [Create your first theme](https://laika.works/docs/first-theme).

## Testing

Run `npm run type-check` in the theme directory.

## Copyright & License

Published under the [MIT License](LICENSE.md). \
Copyright © 2026 Sam <sam@rat.md> (https://rat.md)
