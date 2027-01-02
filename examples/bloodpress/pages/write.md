+++
title = "How to write a page"
menu = "Write"
order = 2
llms = ["blocks"]
+++

::: hero
Every block, with its source

# How to write a page

A page is Markdown, with a few lines of settings on top and a handful of blocks. This one uses all of them, and shows how each is written.

[The blocks](#blocks) [All settings](settings.html)

- Markdown
- `:::` blocks
- Checked
:::

## The top of a page {#top-lines}

A page begins with its settings, between two lines of `+++`. Only `title` is needed.

```toml
+++
title = "How to write a page"
menu = "Write"
order = 2
+++
```

Below that comes the text. A `##` heading begins a new section. `###` and smaller ones stand inside of it. A single `#` is the large heading of the page: there is only one, at the very top or in the hero. Without it, the title is shown there.

## Text {#text}

```markdown
Words can be **bold**, *slanted*, ~~struck out~~ or `code`.
A [link](start.html) names the page as it is called on the site,
and [this one](start.html#commands) goes to a section.
```

Words can be **bold**, *slanted*, ~~struck out~~ or `code`.
A [link](start.html) names the page as it is called on the site,
and [this one](start.html#commands) goes to a section.

Each heading has an id, made from its text. You can also set one yourself, and it stays when the text changes:

```markdown
## Text {#text}
```

## Lists and quotes {#lists}

```markdown
- a point
- another one
    1. with steps
    2. inside

- [x] something that is so
- [ ] something that is not

> Somebody said this.

---
```

- a point
- another one
    1. with steps
    2. inside

Two kinds of list have marks, a tick and a cross:

- [x] something that is so
- [ ] something that is not

> Somebody said this.

---

## Pictures {#pictures}

Put the file into `files/`, and name it from there. The text in brackets says what the picture shows, for everyone who can't see it. It is required. The text in quotes becomes the caption.

```markdown
![The second page of a new site, with the title About and a list of two points](pictures/second.png "A picture with a caption.")
```

![The second page of a new site, with the title About and a list of two points](pictures/second.png "A picture with a caption.")

Several pictures in one paragraph stand side by side:

```markdown
![The first page of a new site, with a title, two buttons and two cards](pictures/starter.png "The first page")
![The second page of a new site, with the title About and a list of two points](pictures/second.png "The second page")
```

![The first page of a new site, with a title, two buttons and two cards](pictures/starter.png "The first page")
![The second page of a new site, with the title About and a list of two points](pictures/second.png "The second page")

If there is a `second.webp` beside `second.png`, browsers get the smaller one. The size of a picture is read from its file, so that nothing jumps while the page loads.

## Tables {#tables}

Colons in the second line set a column to the right or to the middle. Write `\|` for a bar that is not the edge of a cell.

```markdown
| Sign | Name | Code |
|:----:|---|-----:|
| \| | bar | 124 |
| `\|` | the same, as code | 124 |
```

| Sign | Name | Code |
|:----:|---|-----:|
| \| | bar | 124 |
| `\|` | the same, as code | 124 |

## Code and commands {#code}

Name the language behind the backticks, and comments, texts and numbers get a colour. The word `copy` adds a button. A single line with a button becomes a bar:

````markdown
```sh
bloodpress check my-site    # writes nothing
```

```sh copy
bloodpress build my-site
```
````

```sh
bloodpress check my-site    # writes nothing
```

```sh copy
bloodpress build my-site
```

Colours exist for Blood, Rust, Swift, Kotlin, JavaScript and TypeScript, Python, shell, JSON, C, SQL, YAML, TOML and diffs.

## The blocks {#blocks}

A block begins with `:::` and its name and ends with a line of just `:::`. There are four, and they can't stand inside each other.

### Cards

Every `###` heading begins a card.

```markdown
::: cards
### First
A short text.

### Second
Another one.
:::
```

::: cards
### First
A short text.

### Second
Another one.
:::

### Columns

Two lists side by side, or any other text. Every `###` heading begins a column.

```markdown
::: columns
### It does
- [x] copy files

### It doesn't
- [ ] upload them
:::
```

::: columns
### It does
- [x] copy files

### It doesn't
- [ ] upload them
:::

### Small print

```markdown
::: small
For notes that should not stand in the way.
:::
```

::: small
For notes that should not stand in the way.
:::

### The hero

The dark part at the top of a page. What stands in it decides how it looks: a line above the `#` heading is small, text below it is large. A paragraph of links becomes buttons, a list becomes badges, and a picture stands below. The top of this page is written like this:

```markdown
::: hero
Every block, with its source

# How to write a page

A page is Markdown, with a few lines of settings on top and a handful of blocks. This one uses all of them, and shows how each is written.

[The blocks](#blocks) [All settings](settings.html)

- Markdown
- `:::` blocks
- Checked
:::
```

A page without a hero gets a plain one, with its title and its description.

## Other languages {#languages}

Set `language` in `site.toml`, or on top of a single page. Arabic, Hebrew, Persian, Urdu and others make the whole page read from right to left. A paragraph, or a button, that reads the other way than its page is turned by itself:

```markdown
هذه الفقرة مكتوبة بالعربية، وتُقرأ من اليمين إلى اليسار.
```

هذه الفقرة مكتوبة بالعربية، وتُقرأ من اليمين إلى اليسار.

## HTML {#html}

HTML in a page is refused, and the build says where. If you only mean a `<`, put it into backticks or write `\<`. A site that needs HTML can allow it with `raw_html = true` in `site.toml`. Then it is copied as it is, scripts too, so only do this if you wrote all pages yourself. The Markdown twin leaves blocks of HTML out.
