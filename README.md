# mvlanga.com - v2

The second iteration of <a href="https://mvlanga.com" target="_blank">mvlanga.com</a> built
with <a href="https://astro.build/" target="_blank">Astro</a> and hosted
on <a href="https://cloudflare.com/" target="_blank">Cloudflare</a>.

## 🚨 Forking this repo

You can use this code for your own website, **with attribution**.

I like keeping my site open source but invested a large amount of time and effort into building and designing this
version of my website. Please don’t claim this work as your own.

[More details about forking this repo](src/content/blog/2025/04/forking-my-website.md)

### TL;DR

Yes, you can fork this repo. Please give me proper credit by linking back
to [mvlanga.com](https://mvlanga.com). Thanks!

## 🛠 Installation & set up

1. Install and use the correct version of Node using [NVM](https://github.com/nvm-sh/nvm)

    ```sh
    nvm install
    ```

2. Install dependencies

    ```sh
    pnpm install
    ```

3. Start the development server

    ```sh
    pnpm run dev
    ```

## Prepare database for deploying to production

I use [Turso](https://turso.tech/) for the database as Astro suggests
for [Astro DB](https://docs.astro.build/en/guides/astro-db/).

To connect the database for production, refer to
the [official guide on configuring and connecting the database](https://docs.astro.build/en/guides/astro-db/#connect-a-libsql-database-for-production)
from Astro. Additionally, the `.env.example` file in the root directory will guide you in setting up the environment
variables.

## 🚀 Building and running for production

For hosting this hybrid Astro app, I chose [Cloudflare](https://cloudflare.com/).

1. Generate the hybrid production build

    ```sh
    pnpm run build
    ```

## 🔤 Fonts

The `woff2` files in `src/assets/fonts` only contain Latin characters to keep them small. The `woff` files are complete
and used for generating the Open Graph images. To recreate a `woff2` file, use
[fonttools](https://github.com/fonttools/fonttools) (`pip install fonttools brotli`):

```sh
pyftsubset src/assets/fonts/averta-regular.woff \
  --unicodes="U+0000-017F,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215" \
  --layout-features='*' --flavor=woff2 --output-file=src/assets/fonts/averta-regular.woff2
```

## ⏲️ Previous iterations

[**v1** - mvlanga.com](https://v1.mvlanga.com)
