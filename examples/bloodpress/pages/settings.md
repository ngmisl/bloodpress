+++
title = "All settings"
menu = "Settings"
description = "What can stand in site.toml, on top of a page and in a template."
order = 3
+++

## site.toml {#site}

The first four are needed.

```toml
title = "My site"
address = "https://example.com/"
description = "One or two sentences about the site."
language = "en"
```

| Name | What it is for |
|---|---|
| `title` | the name of the site, in the header and in the tab of the browser |
| `address` | where the site will be, as a whole web address |
| `description` | for search engines, for `llms.txt`, and for pages that have none of their own |
| `language` | a code such as `en`, `ar` or `pt-BR`. It also decides the direction of the text |
| `direction` | `"ltr"` or `"rtl"`, if the language is not enough to tell |
| `tagline` | a line below the name in the footer |
| `licence`, `licence_link` | the name of the licence, and an address for it |
| `footer` | the last words on every page. Links, `code` and **bold** work here |
| `picture`, `picture_alt` | what other sites show when someone shares a link, and what is on it |
| `icon` | the icon in the tab of the browser, and beside the name |
| `logo` | another picture beside the name |
| `styles`, `scripts` | lists of your own style sheets and scripts, from `files/` |
| `raw_html` | `true` allows [HTML in pages](write.html#html) |

### Colours

All colours of the theme are made from four. bloodpress works out the contrast between them and refuses what is hard to read.

```toml
[colours]
accent = "#0c5c55"    # links and buttons
bright = "#f2a33a"    # small marks on the dark parts
dark = "#08201f"      # header, footer, code, and the text
paper = "#f5f7f1"     # the page
```

### Menu and links

Without `[[menu]]`, the navigation has all pages. With it, it has what you write there. `[[links]]` stand in the footer. Addresses are seen from the first page, and `#name` is a section on it.

```toml
[[menu]]
text = "Start"
link = "start.html"

[[links]]
text = "Blood"
link = "https://github.com/anomalyco/blood"
```

### Words

The theme puts a few words of its own on a page. Here they are in German:

```toml
[words]
skip = "Zum Inhalt"
menu = "Menü"
links = "Mehr"
copy = "Kopieren"
copied = "Kopiert"
licence = "Lizenz"
pages = "Seiten"
```

## On top of a page {#page}

| Name | What it is for |
|---|---|
| `title` | the title. The only one that is needed |
| `description` | for search engines, and below the title of a page without a hero |
| `menu` | a shorter name for the navigation. `""` leaves the page out |
| `order` | a number. Pages with a small one come first, `index.md` always does |
| `updated` | a day such as `2027-01-31`, for the sitemap. Without it, there is no date |
| `language`, `direction` | if they differ from those of the site |
| `styles`, `scripts` | only for this page |
| `llms` | the ids of sections that `llms.txt` repeats in full |
| `[schema]` | data for search engines, by the names of [schema.org](https://schema.org) |

## A theme of your own {#theme}

`bloodpress theme my-site` puts two files beside `site.toml`: `template.html` and `style.css`. Change them as you like. Without one of them, bloodpress uses its own.

In the template, `{{title}}` is a marker, and the page fills it. A marker that doesn't exist, or that stays empty because a setting is missing, is a problem like any other.

| Marker | What takes its place |
|---|---|
| `{{content}}` | the page. The only one that is needed |
| `{{head}}` | title, description, icon, style sheets and the data for other programs |
| `{{scripts}}` | the script of the copy buttons, and your own |
| `{{title}}`, `{{description}}` | of this page |
| `{{language}}`, `{{direction}}` | such as `en` and `ltr` |
| `{{site_title}}`, `{{tagline}}`, `{{licence}}` | from `site.toml` |
| `{{logo}}`, `{{about}}`, `{{footer}}` | the picture, the tagline and the last words, ready to use |
| `{{menu}}`, `{{links}}` | the navigation and the links of the footer |
| `{{home}}` | the address of the first page, seen from this one |
| `{{root}}` | `../` for every folder that the page is in |
| `{{kind}}` | `landing` for a page with a hero, or `text` |
| `{{word_skip}}` | “Skip to content”, or your word for it |
