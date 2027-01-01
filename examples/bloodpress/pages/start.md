+++
title = "Get started"
description = "From the source to a site of your own."
order = 1
+++

## Build the program {#build}

There is no download yet, only the source. You need [Blood](https://github.com/anomalyco/blood) 0.0.30 or newer and Clang. In the folder of the source:

```sh copy
blood pkg update
blood build -o build/bloodpress
```

That makes one file, `build/bloodpress`. Put it where your shell finds programs, for example into `~/.local/bin`.

## Make a site {#new}

```sh
bloodpress new my-site
bloodpress build my-site
```

The first command makes a small site with two pages, the second one writes it to `my-site/out`. Open `my-site/out/index.html` in a browser.

![The site that bloodpress new makes: a dark header, the title My site, two buttons and two cards](pictures/starter.png "The new site, before anything was changed.")

## The folder {#folder}

```
my-site/
    site.toml        the settings of the site
    pages/           one Markdown file for each page
        index.md     the first page
        about.md     becomes about.html
    files/           everything in here is copied as it is
        icon.svg
```

A page in a folder, such as `pages/guide/first.md`, becomes `guide/first.html`.

## The commands {#commands}

| Command | What it does |
|---|---|
| `bloodpress build SITE_FOLDER` | checks the site and writes it to `SITE_FOLDER/out` |
| `bloodpress build SITE_FOLDER -o OUT` | writes it to another folder |
| `bloodpress check SITE_FOLDER` | only checks. The exit code is 1 if something is wrong |
| `bloodpress new FOLDER` | makes a small site to start from |
| `bloodpress theme SITE_FOLDER` | puts the template and the style sheet into the site, to change them there |
| `bloodpress help` | lists the commands |
| `bloodpress version` | says which version this is |

The output folder is replaced as a whole. So bloodpress only touches a folder that is new, empty or written by itself, and stops if it finds a file in it that is not its own.

## Put it on the web {#publish}

The output is a folder of plain files, so any web server will do. bloodpress itself doesn't upload anything. Set `address` in `site.toml` to the place where the site will be, because search engines and shared links need the whole address.
