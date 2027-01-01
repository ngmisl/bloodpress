+++
title = "BloodBank — an agent for your terminal, written in Blood"
updated = 2027-01-01
styles = ["demos.css"]
scripts = ["wasm.js", "app.js"]
llms = ["start", "features", "sandbox", "cells", "tokens", "tested"]

[schema]
"@type" = "SoftwareApplication"
name = "BloodBank"
codeRepository = "https://github.com/ngmisl/bloodbank"
applicationCategory = "DeveloperApplication"
operatingSystem = "Linux"
softwareVersion = "pre-alpha"
offers = { "@type" = "Offer", price = "0" }
+++

::: hero
An agent for your terminal, written in Blood

# BloodBank

An agent for your terminal, written in [Blood](https://github.com/anomalyco/blood). It works with the plan or the key that you already have, and every command it runs is locked into a sandbox.

```sh copy
curl -fsSL https://raw.githubusercontent.com/ngmisl/bloodbank/main/install.sh | sh
```

[Get started](#start) [Source on GitHub](https://github.com/ngmisl/bloodbank)

- Pre-alpha
- Linux only, for now
- MITNC-1.0

![The first screen: a red drop, the model, how hard it thinks, the project, its notes and the sandbox](assets/pictures/start.png "The first screen: a red drop, the model, how hard it thinks, the project, its notes and the sandbox. The pictures show a made-up project and a stand-in for the model.")
:::

## What it is {#features}

An agent for your terminal, written in Blood. These are the things it does, in its own words.

::: cards
### Your plan or your key.
ChatGPT and Claude plans through the makers' own programs, or a key for OpenAI, Anthropic, NanoGPT, OpenRouter and others, or a model on your own computer.

### A sandbox that is always on.
Commands see the project and nothing else of yours, write only there, and have no internet until you say yes. If the sandbox can't be built, nothing runs.

### Fewer tokens.
Long output comes back short, with every error still in it, and the whole output is kept in a file. Tokens are counted exactly, not guessed.

### One file.
The Blood team's tools, a PDF reader, a reader for pictures, the Blood skill and the Blood playbook are inside.

### A screen worth looking at.
Answers as they are written, changes in colour, every command with its output, menus for the model and for how hard it thinks. Or line by line, if you like that better.

### A small model decides first.
Jeff, Nemotron, Jev and others say in a moment which tool fits, whether a small model is enough, and whether a risky step is what you asked for.

### Blood cells.
When a task has parts that don't need each other, the agent starts others like itself. They work at the same time, each in a copy of its own, and what they changed is put together at the end.

### Search with what you have.
Any search service can be connected, also by the agent itself.
:::

## Try it in your browser {#demos}

The two boxes below run in this page. They are small illustrations, written for this page in Blood and compiled to WebAssembly: how BloodBank shortens command output, and which rules its sandbox has. BloodBank itself does more. No server is behind them.

<div class="demos">
<article class="demo" id="demo-brief">
<h3>Fewer tokens: <code>brief</code></h3>
<p>Long output comes back short, with every error still in it, and the whole output is kept in a file. Pick a sample or paste real output, and see what a brief makes of it.</p>
<div class="demo-controls">
<label class="field-label" for="brief-preset">Sample output</label>
<select id="brief-preset" class="mono">
<option value="cargo">cargo test, with failures</option>
<option value="pytest">pytest -v, with failures</option>
<option value="log">a server's log</option>
</select>
<button id="brief-run" class="btn btn-small btn-primary" type="button">Brief it</button>
</div>
<label class="sr-only" for="brief-input">Command output</label>
<textarea id="brief-input" class="mono" spellcheck="false" rows="10"></textarea>
<div class="demo-result">
<div class="demo-stats" id="brief-stats">before → after</div>
<pre id="brief-output" class="brief-out mono" aria-live="polite"></pre>
</div>
</article>
<article class="demo" id="demo-cage">
<h3>The sandbox rules</h3>
<p>A command sees the project and nothing else of yours, writes only there, and has no internet until you say yes. Type a command and see which rule it meets.</p>
<div class="chips" id="cage-chips">
<button class="chip" type="button" data-cmd="ls -la">ls -la</button>
<button class="chip" type="button" data-cmd="python3 test_invoice.py">python3 test_invoice.py</button>
<button class="chip" type="button" data-cmd="cat ~/.ssh/id_rsa">cat ~/.ssh/id_rsa</button>
<button class="chip" type="button" data-cmd="cat .env">cat .env</button>
<button class="chip" type="button" data-cmd="curl https://example.com">curl https://example.com</button>
<button class="chip" type="button" data-cmd="echo hi > .git/hooks/pre-commit">echo hi &gt; .git/hooks/pre-commit</button>
<button class="chip" type="button" data-cmd="echo $OPENAI_API_KEY">echo $OPENAI_API_KEY</button>
<button class="chip" type="button" data-cmd="cat ../other-project/main.py">cat ../other-project/main.py</button>
</div>
<div class="demo-controls">
<label class="sr-only" for="cage-input">Command</label>
<input id="cage-input" class="mono" type="text" value="ls -la" spellcheck="false" autocomplete="off">
<button id="cage-run" class="btn btn-small btn-primary" type="button">Ask the rules</button>
</div>
<div class="verdict" id="cage-verdict" data-verdict="allow">
<span class="verdict-badge">allowed</span>
<p class="verdict-reason">Reason text.</p>
</div>
<p class="fineprint">This is a small illustration of the rules the README lists, not BloodBank's real sandbox. The real one is built from Linux namespaces, a file system of its own, file rules (Landlock) and a filter for system calls. No Docker and no root.</p>
</article>
</div>

::: small
The page is made with Blood too: [bloodpress](https://github.com/ngmisl/bloodpress) writes it from Markdown, and the demos and the moving cells at the top are compiled to WebAssembly. Its content is in `homepage/` in the repository, and the result is plain static files. No server, no tracker, no request to anyone else.
:::

## The screen {#screen}

Answers as they are written, changes in colour, every command with its output. The pictures show a made-up project and a stand-in for the model.

![BloodBank in a terminal: it runs the tests of a small invoice tool, changes one line, and explains what was wrong in a table](assets/pictures/talk.png "It runs the tests of a small invoice tool, changes one line, and explains what was wrong in a table.")

![BloodBank asks: may it use the internet for this command? y yes once, a always in this project, n no](assets/pictures/ask.png "It asks before it uses the internet: y yes once, a always in this project, n no.")
![The menu of models, with a field to search in](assets/pictures/model.png "The menu of models, with a field to search in.")
![The list of commands after typing a slash, on a light ground](assets/pictures/commands.png "The list of commands after typing a slash, on a light ground.")
![An answer with coloured Python code, a numbered list and a quote, on a light ground](assets/pictures/light.png "An answer with coloured Python code, a numbered list and a quote, on a light ground.")
![The menu: xhigh, high, medium, low and default](assets/pictures/think.png "How hard it thinks: xhigh, high, medium, low and default.")
![Four cells at work: three red ones with the command each runs and how many steps it took, and a white one that is done](assets/pictures/cells.png "Four cells at work: three red ones with the command each runs and how many steps it took, and a white one that is done.")

## Start {#start}

Linux only, for now. One file goes into `~/.local/bin`, for Linux on x86-64 or ARM. Nothing is built, and no root is needed.

```
curl -fsSL https://raw.githubusercontent.com/ngmisl/bloodbank/main/install.sh | sh
bloodbank doctor                 # what works on this computer, and what to do about the rest
bloodbank login                  # which plans and keys are there
```

It runs on old and new systems, because it brings its own C library; `curl`, `bash` and `git` should be there. Then go to the folder of a project:

```
bloodbank init                   once: the agent gets to know the project and writes AGENTS.md
bloodbank                        talk with an agent about the project
bloodbank run "TASK"             one task, then end. What comes in over a pipe is added to it
bloodbank run -c "MORE"          go on with the last conversation here
bloodbank use SERVICE/MODEL      the model for next time
```

`bloodbank help` lists the rest. In a talk, F1 or `/help` does. New versions come with `bloodbank update`; nothing else looks for updates, so BloodBank never fetches anything of that kind by itself.

## Plans and keys {#plans}

Your plan or your key. A plan runs through the maker's own program, unchanged: [Codex](https://github.com/openai/codex) or [Claude Code](https://code.claude.com).

| What you have | Sign in | Then |
|---|--:|--:|
| ChatGPT plan | `bloodbank login codex` | `bloodbank use codex` |
| Claude plan | `bloodbank login claude` | `bloodbank use claude` |
| A key | `bloodbank login nanogpt` | `bloodbank models nanogpt`, `bloodbank use nanogpt/MODEL` |
| A model on this computer | nothing to do | `bloodbank use ollama/MODEL` |

You sign in there, and BloodBank never sees that login. Keys come from the usual variables, such as `OPENAI_API_KEY`, or are saved by `bloodbank login` in a file that only you can read. Commands in the sandbox never see them.

Known by name: openai, anthropic, nanogpt, openrouter, gemini, groq, deepseek, mistral, xai, together, fireworks, cerebras, moonshot, zai, minimax, nvidia, and on this computer ollama, lmstudio, llamacpp, vllm. Any other service that speaks like OpenAI or Anthropic goes into the settings, and so does another address for one of these.

## The sandbox {#sandbox}

A sandbox that is always on. It is built from what Linux has: namespaces, a file system of its own, file rules (Landlock) and a filter for system calls. No Docker and no root. If the sandbox can't be built, nothing runs.

::: columns
### What a command can do
- [x] read and write in the project folder, and in a `/tmp` and a home folder of its own
- [x] read and run the programs of the system and those in your `PATH`

### What it can't
- [ ] see your home folder, your keys, other projects, other programs or your environment
- [ ] see files in the project that look like secrets, such as `.env`, `*.key` or `.npmrc`: they are empty in there
- [ ] change what would run outside later: git hooks and git settings, `.vscode`, `.envrc`, `.claude` and the like
- [ ] reach the internet or servers on this computer, unless you allow it
- [ ] leave anything running
:::

For internet, for opening pages and for tools of other programs it asks: yes, always in this project, or no. The sandbox stays on with both. With internet allowed, a command can send out what it can read, and that is the project: the sandbox protects your computer, not the project from the agent that works on it, so keep it in git. A flaw in the Linux kernel could also be a way out, as with every sandbox of this kind.

```
bloodbank cage ls -la ~           try it yourself
bloodbank cage --still            a command can't change the project either
bloodbank cage --layer FOLDER     its changes go into that folder instead of the project
```

## Blood cells {#cells}

For work in several parts, the agent starts blood cells: other agents, each with one task. You don't have to ask for it.

- [x] **Red cells** change files. **White cells** only look: where something is used, what a bug could come from, whether a change is right.
- [x] **Each has a layer of its own** over the project. It sees the project as it was and its own changes, never the half-done work of another. When all are done, the changes come into the project together.
- [x] **Two changed the same file?** Then they are put together line by line. Where that is not possible, the first one's version stays, the other one is kept beside it, and the agent is told to look at both.
- [x] **What you changed in the meantime is never overwritten.** Your version stays, and the agent is told.
- [x] **Questions come to you,** with the name of the cell that asks. The same sandbox and the same permissions count for all.
- [x] **Esc stops them all,** and then nothing of theirs comes into the project. If one fails or takes too long, what it did so far does come, and it is marked as unfinished.

Several at once also cost several times as much. What they used is added to the conversation's numbers. Cells can't start cells, don't commit and don't change the memory. It works with every service, and with `claude` and `codex`.

## Fewer tokens {#tokens}

What `bloodbank brief` made of real output, in tokens of o200k. Short output stays as it is. When something was left out, the agent is told, and where the whole output is.

| Command | Before | After |
|---|--:|--:|
| `cargo test`, with failures | 1,133 | 237 |
| `go test -v` | 1,564 | 41 |
| `pytest -v`, with failures | 2,257 | 329 |
| `git diff` | 16,530 | 3,721 |
| `git log` | 5,080 | 1,848 |
| `grep` with many hits | 13,927 | 3,654 |
| `ls -la` | 655 | 150 |
| a server's log | 7,523 | 184 |

::: small
Tokens are counted exactly, not guessed: 12,663 texts with 4.2 million tokens, all counted the same as by OpenAI's own tiktoken.
:::

## A small model decides first {#decide}

A decision model writes no text. It gets a message and a few questions, and answers with a label or a number. That takes a fraction of a second and costs next to nothing.

::: cards
### Which tool fits.
If one clearly stands out, the large model gets a hint. It may do something else.

### Is a small model enough?
A simple question without a tool goes to the model that you set as `small`, and the large one learns later what was said. If the small one thinks that it is not enough after all, the large one answers.

### Does it need a plan?
What is simple begins right away. For a task with several parts that build on each other, the large model looks around first, writes a short plan, and then carries it out. With `bloodbank set plan ask` you see the plan and say yes, or what you want changed. Until then the project is read-only for its commands.

### Is it work for several?
If a message has parts that don't need each other, the model gets a hint that blood cells could do them at the same time.

### Did you ask for this?
Before a step that needs the internet or another program of yours, it compares the step with what you said, and only with that, never with text from files or pages. If the two don't fit, you are asked, even where you had said "always".

### On this computer, or the service you use.
Jeff, Nemotron 3.5 Decision and others run in Ollama, LM Studio, llama.cpp or vLLM under their usual addresses, and nothing leaves it. NanoGPT, OpenRouter, [eu-jev](https://eu-jev.com), NVIDIA and TypeSafe work with the key that you have for them. `bloodbank decide` shows which there are, and which one is used.
:::

::: small
What it gets to read: your message, the last few things that were said, and the steps that it has to judge. They go to the service of that model, so turn it off with `bloodbank set decide off` if that is not what you want. Without one, or when it does not answer within five seconds, everything goes on as before. It can be wrong in both directions, and it does not replace the sandbox.
:::

## Tools, search and memory {#tools}

::: cards
### Few tools of its own.
The agent has few tools of its own: `shell`, `read` (text, folders, PDFs, pictures), `write`, `edit`, `fetch`, `search`, `connect_search`, `clojure`, `memory` and `cells`. In the shell it also finds what BloodBank carries: from the Blood team `bgrep`, `bfd`, `bdiff`, `bdu`, `bjq`, `bcsv`, `btoml`, `bmd`, `bsqlite`, `bawk`, `blood-sd` and `blood-loc`, and `blood_pdf` and `blood_ocr`, which read PDFs and pictures in English and Arabic, on this computer.

### Clojure and skills.
For work that takes many small steps, the agent can write one script instead of asking for each step. `bloodbank add clojure` fetches [Babashka](https://babashka.org) for that and checks it. Blood's own skill and the [Blood playbook](https://github.com/ngmisl/awesome-blood) are built in. Your own go into `~/.config/bloodbank/skills`, and those of a project into its folder.

### Search with what you have.
BloodBank uses the service whose key is there: `SEARXNG_URL`, `BRAVE_API_KEY`, `KAGI_API_KEY`, `TAVILY_API_KEY`, `EXA_API_KEY`, `LINKUP_API_KEY`, `JINA_API_KEY`, `FIRECRAWL_API_KEY`, `OLLAMA_API_KEY` or `SYNTHETIC_API_KEY`. Without one, `codex` and `claude` search with their own. Any other service can be described instead of programmed, also by the agent itself.

### What it remembers.
BloodBank keeps short notes about each project for later conversations: what you want there in general, what was decided and why, what was hard to find out. The agent writes them by itself when something is worth keeping, and you see each one as it is written. Keys and passwords are never kept. The notes are in one file on your computer, outside of the project, where the agent's commands can't get to.
:::

::: small
Other agents can use BloodBank's tools and its sandbox over MCP: `bloodbank mcp`. Settings live in `~/.config/bloodbank/settings.json`, where a few more things have their place. A project can't change any of it.
:::

## What was tested, and what was not {#tested}

BloodBank is pre-alpha: experiments only, no production. Crypto and TLS are unaudited. What follows is what the project says it ran, and what it did not.

::: columns
### Tested
- [x] **Sandbox:** 60 ways out were tried, with and without the layer of a blood cell, as root and as an ordinary user, on one computer with Linux 6.18: reading secrets, writing outside, reaching the network and other programs, getting powers. None worked. Up to 19 of them don't work outside the sandbox on that computer either, so they show little. None of 22 ways to change a project that is read-only worked either. This is a test, not a proof.
- [x] **Agent:** 193 tests in all three interfaces against a stand-in service. 34 of them are about blood cells. Also 320 small projects with random changes, where the project was afterwards the same as if the cell had worked in it directly.
- [x] **The screen:** 20 tests at a terminal, 13 more line by line, and 11 of the part behind the screen. It was looked at in one terminal program only, xterm.js.
- [x] **`claude` and `codex`:** 41 tests with the real programs, against the stand-in service and with a made-up key.
- [x] **ARM:** the sandbox, agent, terminal, `claude` and `codex` tests also ran on an ARM computer at GitHub, with nothing wrong.
- [x] **Token counts:** 12,663 texts with 4.2 million tokens, all counted the same as by OpenAI's own tiktoken.
- [x] **Pasting pictures:** with a real clipboard on X11. For Wayland and Windows only with stand-ins for their programs.
- [x] **With a real model:** a first short test on 2027-01-01, with one open model over a service, on one Ubuntu computer, each task once, in a small made-up project. It found and fixed a bug in 23 seconds. For three independent modules it started three blood cells by itself, and their tests passed after 2 minutes. It kept a note about the project and used it in the next run. This shows that the parts work together, not how good they are at larger work.

### Not tested
- [ ] With a real model: a Claude or ChatGPT plan, `init`, long conversations with their handover, and the full screen.
- [ ] The search services, whose formats were taken from published code.
- [ ] Whether it does better work than other agents.
:::
