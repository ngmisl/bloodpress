+++
title = "bloodpress"
menu = "What it is"
llms = ["out", "problems"]
+++

::: hero
Static sites, written in Blood

# bloodpress

A folder of Markdown goes in, a website comes out. Your texts stay plain files that you can read, and the program tells you what is wrong before anything is written.

```sh copy
bloodpress new my-site && bloodpress build my-site
```

[Get started](start.html) [How to write a page](write.html)

- Pre-alpha
- No network
- No unsafe code of its own

![On the left the folder of a site: site.toml, pages with index.md and about.md, files with photo.jpg. An arrow leads to the folder out: index.html, index.md, about.html, about.md, photo.jpg, style.css, llms.txt, sitemap.xml and robots.txt](pictures/press.svg)
:::

## What goes in {#in}

A site is a folder. There is no code in it, unless you bring some.

::: cards
### One file of settings
`site.toml` has the name of the site, its address, its language and four colours. Everything else has a default.

### Pages
Each page is a Markdown file in `pages/`, with a few lines of settings on top. Blocks for a hero, cards, columns and small print are [lines with three colons](write.html#blocks).

### Files
Pictures, scripts and everything else go into `files/` and come out as they are.
:::

## What comes out {#out}

The same content, for people and for programs:

- [x] an HTML page for every Markdown file, with navigation, for large and small screens
- [x] a Markdown twin beside it: `write.html` is also there as [`write.md`](write.md)
- [x] `llms.txt`, `robots.txt` and `sitemap.xml`
- [x] the address of each page, its picture and its description for search engines and for links that someone shares

Nothing on a page is loaded from other servers: no fonts, no scripts, no counters. The same input gives the same bytes, and no date appears that you didn't write.

## It says what is wrong {#problems}

Before it writes, bloodpress looks at every page: links that lead nowhere, pictures that are missing or have no alt text, settings with typing mistakes, HTML where none is allowed. Each problem has a file, a line and something to do:

```
pages/about.md:12: the link to `contcat.html` leads nowhere
    A page `pages/name.md` is `name.html` here, and `files/name.pdf` is `name.pdf`.
1 problem. Nothing was written.
```

If a build fails, or is stopped halfway, the last good site is still there. The new one is built beside it and takes its place in one step. Not every file system can do that, [see here](limits.html#where).

## Two sites, one program {#examples}

The source has two examples, and the same program builds both: this site, and the [homepage of BloodBank](https://ngmisl.github.io/bloodbank/), an agent for the terminal. The one of BloodBank also brings demos in WebAssembly as files of its own.

![The homepage of BloodBank, dark red, with its name, a command to copy and a picture of a terminal](pictures/bloodbank.png "The BloodBank example, built with bloodpress.")
