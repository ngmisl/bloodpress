# bloodpress

A static site generator, written in [Blood](https://github.com/anomalyco/blood). A folder of Markdown goes in, a
website comes out: HTML, a Markdown twin of every page, `llms.txt`, `robots.txt` and `sitemap.xml`.

The guide, made with bloodpress itself: **https://ngmisl.github.io/bloodpress/**

**This is pre-alpha.** Blood is pre-alpha too, and not audited. Use it for experiments, and look at what comes out.

- A site is content files only: settings, pages, pictures. No code, unless you bring some.
- It checks everything before it writes: dead links, missing pictures and alt texts, typing mistakes in settings. Each
  problem has a file, a line and something to do.
- Pages load nothing from other servers. The same input gives the same bytes.
- A failed build leaves the last good site in place, and so does an interrupted one, except on [some file systems](#what-it-cant-do).
- It has no access to the network, and no unsafe code of its own. It needs three permissions: files, arguments, output.

## Install from source

There is no download yet. You need Blood 0.0.30 or newer and Clang (18 or newer on ARM).

```sh
blood pkg update
blood build -o build/bloodpress
```

Put `build/bloodpress` where your shell finds programs, for example into `~/.local/bin`.

## Quick start

```sh
bloodpress new my-site        # a small site with two pages
bloodpress build my-site      # writes my-site/out
bloodpress check my-site      # only checks; exit code 1 if something is wrong
```

Then open `my-site/out/index.html`. `bloodpress build my-site -o OUT` writes to another folder. That folder is replaced
as a whole, so it has to be new, empty or from bloodpress.

## A site

```
my-site/
    site.toml        settings of the site
    pages/           one .md file for each page; index.md is the first one
    files/           everything in here is copied as it is
    template.html    only if you want your own, see below
    style.css        only if you want your own
```

`site.toml` needs four lines. All others are in [examples/bloodpress/pages/settings.md](examples/bloodpress/pages/settings.md).

```toml
title = "My site"
address = "https://example.com/"
description = "One or two sentences about the site."
language = "en"

[colours]             # the whole theme is made from these four
accent = "#0c5c55"
bright = "#f2a33a"
dark = "#08201f"
paper = "#f5f7f1"
```

## A page

Settings between two lines of `+++`, then Markdown. Only `title` is needed.

```markdown
+++
title = "How to write a page"
menu = "Write"
order = 2
+++

Text with **bold**, `code` and a [link](start.html#commands).
```

Links name pages and files as they are called on the finished site: `start.html`, `photo.png`, `start.md` for the twin.
A `##` heading begins a section. `## Text {#my-id}` sets its id.

| What | How |
|---|---|
| Picture with a caption | `![what it shows](photo.png "The caption")`, alone in a paragraph |
| Several pictures side by side | several of them in one paragraph |
| Smaller pictures for browsers | put `photo.webp` beside `photo.png` |
| Ticks and crosses | `- [x] yes` and `- [ ] no` |
| Table | as usual in Markdown. `--:` sets a column to the right. A bar inside a cell needs a backslash before it |
| Code with colours | the language behind the backticks |
| Command with a copy button | the word `copy` behind the language: `` ```sh copy `` |

Four blocks begin with `:::` and a name, and end with a line of just `:::`. They can't stand inside each other.

```markdown
::: hero
A small line above the title

# The large title

What this is about.

[First button](start.html) [Second button](write.html)

- a badge
- another one

![What the picture shows](photo.png)
:::

::: cards
### One card
Its text.

### Another card
Its text.
:::

::: columns
### What it does
- [x] this

### What it doesn't
- [ ] that
:::

::: small
Small print.
:::
```

Arabic, Hebrew, Persian, Urdu and others read from right to left when `language` says so, for the site or for one page.
A paragraph, list item, cell or button in the other direction is turned by itself.

Everything from content is escaped. HTML in a page is refused, unless `site.toml` says `raw_html = true`. Links with
`javascript:`, paths that lead out of the site and links in the file system are always refused.

`bloodpress theme my-site` puts the template and the style sheet of the theme beside `site.toml`, to change them there.

## What it can't do

- no preview server, no lists of posts, tags, feeds or search
- no resizing of pictures
- it doesn't try links to other sites
- every build makes the whole site again
- it was tried on Linux x86-64 only, and in Chromium only
- on a file system that can't exchange two folders in one step, such as a container's layer over a folder, a second build
  replaces the files one by one: interrupted there, the site is a mix of old and new until the next build

## Examples

| Folder | What it is |
|---|---|
| [examples/bloodpress](examples/bloodpress) | the site of bloodpress, with every block and every setting explained |
| [examples/bloodbank](examples/bloodbank) | the homepage of [BloodBank](https://ngmisl.github.io/bloodbank/), with two demos in WebAssembly as files of its own |

```sh
bloodpress build examples/bloodpress
bloodpress build examples/bloodbank
```

## Work on it

```sh
blood check && blood test && blood lint
```

`src/main.blood` has the commands, `read` and `write` touch the disk, `make` is everything between, without the disk.
`page`, `press` and `line` turn Markdown into HTML, `theme` fills the template, `links` checks the finished pages. The
theme itself is in `theme_page`, `theme_style` and `theme_script`.

## Licence

[MITNC-1.0](LICENSE)
