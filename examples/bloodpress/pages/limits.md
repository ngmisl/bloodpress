+++
title = "What it can't do"
menu = "Limits"
description = "bloodpress is pre-alpha. This is what is missing, and what it refuses on purpose."
order = 4
+++

## Missing {#missing}

- [ ] There is no preview server. Open the files in a browser, or use any web server.
- [ ] There are no lists of posts, no tags, no feeds and no search.
- [ ] Every build makes the whole site again.
- [ ] Links to other sites are not tried, because bloodpress has no access to the network.
- [ ] Pictures are copied, not made smaller. A `.webp` beside a picture is yours to make.
- [ ] Blocks can't stand inside each other, and there are only four kinds.
- [ ] `llms.txt` can only repeat sections of pages directly in `pages/`.

## Refused on purpose {#refused}

- [ ] HTML in a page, unless the site allows it
- [ ] links with `javascript:` and other addresses that are neither a page of the site nor `https:`, `http:`, `mailto:` or `tel:`
- [ ] pictures, scripts and style sheets from other servers
- [ ] addresses that lead out of the site, and links in the file system, wherever they point
- [ ] an output folder that has something else in it

## Where it runs {#where}

It was built and tried on Linux with an x86-64 processor, and nowhere else so far. The output folder is exchanged in one step, and not every file system can do that: a container's layer over a folder can't, for example. There, the files are replaced one by one. If such a build is interrupted, the site is a mix of old and new files until the next build, but no file is torn.

## What was tested {#tested}

The tests in the source cover the content, what is refused, and writing. One of them cuts a build off before and after every step that it takes on a simulated disk, and looks whether a whole site is left. Another one does the same on a disk that can't exchange folders, and looks whether the next build makes the site whole. Both examples were also opened in Chromium, 1280 and 390 pixels wide.

It was not tested with other browsers, with screen readers or with very large sites.
Blood itself is pre-alpha and not audited. Use this for experiments, and look at what comes out.
