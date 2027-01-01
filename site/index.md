# BloodBank

An agent for your terminal, written in [Blood](https://github.com/anomalyco/blood). It works with the plan or the key that you already have, and every command it runs is locked into a sandbox.

- Pre-alpha, Linux only, for now. Licence MITNC-1.0.
- Source: https://github.com/ngmisl/bloodbank
- Page: https://ngmisl.github.io/bloodbank/

## Start

```sh
curl -fsSL https://raw.githubusercontent.com/ngmisl/bloodbank/main/install.sh | sh
bloodbank doctor                 # what works on this computer, and what to do about the rest
bloodbank login                  # which plans and keys are there
```

One file goes into `~/.local/bin`, for Linux on x86-64 or ARM. Nothing is built, and no root is needed. It runs on old and new systems, because it brings its own C library; `curl`, `bash` and `git` should be there. Then go to the folder of a project:

```sh
bloodbank init                   once: the agent gets to know the project and writes AGENTS.md
bloodbank                        talk with an agent about the project
bloodbank run "TASK"             one task, then end. What comes in over a pipe is added to it
bloodbank run -c "MORE"          go on with the last conversation here
bloodbank use SERVICE/MODEL      the model for next time
```

`bloodbank help` lists the rest. In a talk, F1 or `/help` does. New versions come with `bloodbank update`; nothing else looks for updates, so BloodBank never fetches anything of that kind by itself.

## What it is

- **Your plan or your key.** ChatGPT and Claude plans through the makers' own programs, or a key for OpenAI, Anthropic, NanoGPT, OpenRouter and others, or a model on your own computer.
- **A sandbox that is always on.** Commands see the project and nothing else of yours, write only there, and have no internet until you say yes. If the sandbox can't be built, nothing runs.
- **Fewer tokens.** Long output comes back short, with every error still in it, and the whole output is kept in a file. Tokens are counted exactly, not guessed.
- **One file.** The Blood team's tools, a PDF reader, a reader for pictures, the Blood skill and the Blood playbook are inside.
- **A screen worth looking at.** Answers as they are written, changes in colour, every command with its output, menus for the model and for how hard it thinks. Or line by line, if you like that better.
- **A small model decides first.** Jeff, Nemotron, Jev and others say in a moment which tool fits, whether a small model is enough, and whether a risky step is what you asked for.
- **Blood cells.** When a task has parts that don't need each other, the agent starts others like itself. They work at the same time, each in a copy of its own, and what they changed is put together at the end.
- **Search with what you have.** Any search service can be connected, also by the agent itself.

## Plans and keys

| What you have | Sign in | Then |
|---|---|---|
| ChatGPT plan | `bloodbank login codex` | `bloodbank use codex` |
| Claude plan | `bloodbank login claude` | `bloodbank use claude` |
| A key | `bloodbank login nanogpt` | `bloodbank models nanogpt`, `bloodbank use nanogpt/MODEL` |
| A model on this computer | nothing to do | `bloodbank use ollama/MODEL` |

A plan runs through the maker's own program, unchanged: Codex or Claude Code. You sign in there, and BloodBank never sees that login. Keys come from the usual variables, such as `OPENAI_API_KEY`, or are saved by `bloodbank login` in a file that only you can read. Commands in the sandbox never see them.

## The sandbox

A sandbox that is always on. It is built from what Linux has: namespaces, a file system of its own, file rules (Landlock) and a filter for system calls. No Docker and no root. If the sandbox can't be built, nothing runs.

### What a command can do

- read and write in the project folder, and in a `/tmp` and a home folder of its own
- read and run the programs of the system and those in your `PATH`

### What it can't

- see your home folder, your keys, other projects, other programs or your environment
- see files in the project that look like secrets, such as `.env`, `*.key` or `.npmrc`: they are empty in there
- change what would run outside later: git hooks and git settings, `.vscode`, `.envrc`, `.claude` and the like
- reach the internet or servers on this computer, unless you allow it
- leave anything running

For internet, for opening pages and for tools of other programs it asks: yes, always in this project, or no. The sandbox stays on with both. With internet allowed, a command can send out what it can read, and that is the project: the sandbox protects your computer, not the project from the agent that works on it, so keep it in git. A flaw in the Linux kernel could also be a way out, as with every sandbox of this kind.

```sh
bloodbank cage ls -la ~           try it yourself
bloodbank cage --still            a command can't change the project either
bloodbank cage --layer FOLDER     its changes go into that folder instead of the project
```

## Blood cells

For work in several parts, the agent starts blood cells: other agents, each with one task. You don't have to ask for it.

- **Red cells** change files. **White cells** only look: where something is used, what a bug could come from, whether a change is right.
- **Each has a layer of its own** over the project. It sees the project as it was and its own changes, never the half-done work of another. When all are done, the changes come into the project together.
- **Two changed the same file?** Then they are put together line by line. Where that is not possible, the first one's version stays, the other one is kept beside it, and the agent is told to look at both.
- **What you changed in the meantime is never overwritten.** Your version stays, and the agent is told.
- **Questions come to you,** with the name of the cell that asks. The same sandbox and the same permissions count for all.
- **Esc stops them all,** and then nothing of theirs comes into the project. If one fails or takes too long, what it did so far does come, and it is marked as unfinished.

Several at once also cost several times as much. What they used is added to the conversation's numbers. Cells can't start cells, don't commit and don't change the memory. It works with every service, and with `claude` and `codex`.

## Fewer tokens

What `bloodbank brief` made of real output, in tokens of o200k. Short output stays as it is. When something was left out, the agent is told, and where the whole output is.

| Command | Before | After |
|---|---:|---:|
| cargo test, with failures | 1,133 | 237 |
| go test -v | 1,564 | 41 |
| pytest -v, with failures | 2,257 | 329 |
| git diff | 16,530 | 3,721 |
| git log | 5,080 | 1,848 |
| grep with many hits | 13,927 | 3,654 |
| ls -la | 655 | 150 |
| a server's log | 7,523 | 184 |

Tokens are counted exactly, not guessed: 12,663 texts with 4.2 million tokens, all counted the same as by OpenAI's own tiktoken.

## A small model decides first

A decision model writes no text. It gets a message and a few questions, and answers with a label or a number. That takes a fraction of a second and costs next to nothing. It says which tool fits, whether a small model is enough, whether a task needs a plan, whether a message is work for several, and whether a risky step is what you asked for.

On this computer: Jeff, Nemotron 3.5 Decision and others, in Ollama, LM Studio, llama.cpp or vLLM under their usual addresses. Nothing leaves it. NanoGPT, OpenRouter, eu-jev, NVIDIA and TypeSafe work with the key that you have for them. `bloodbank decide` shows which there are, and which one is used. `bloodbank set decide off` turns it off.

What it gets to read: your message, the last few things that were said, and the steps that it has to judge. They go to the service of that model. Without one, or when it does not answer within five seconds, everything goes on as before. It can be wrong in both directions, and it does not replace the sandbox.

## Tools, search and memory

- The agent has few tools of its own: `shell`, `read` (text, folders, PDFs, pictures), `write`, `edit`, `fetch`, `search`, `connect_search`, `clojure`, `memory` and `cells`. In the shell it also finds what BloodBank carries: from the Blood team `bgrep`, `bfd`, `bdiff`, `bdu`, `bjq`, `bcsv`, `btoml`, `bmd`, `bsqlite`, `bawk`, `blood-sd` and `blood-loc`, and `blood_pdf` and `blood_ocr`, which read PDFs and pictures in English and Arabic, on this computer.
- For work that takes many small steps, the agent can write one Clojure script instead of asking for each step. `bloodbank add clojure` fetches Babashka for that and checks it. Blood's own skill and the Blood playbook are built in. Your own go into `~/.config/bloodbank/skills`, and those of a project into its folder.
- Search with the service whose key is there: `SEARXNG_URL`, `BRAVE_API_KEY`, `KAGI_API_KEY`, `TAVILY_API_KEY`, `EXA_API_KEY`, `LINKUP_API_KEY`, `JINA_API_KEY`, `FIRECRAWL_API_KEY`, `OLLAMA_API_KEY` or `SYNTHETIC_API_KEY`. Without one, `codex` and `claude` search with their own. Any other service can be described instead of programmed, also by the agent itself.
- BloodBank keeps short notes about each project for later conversations: what you want there in general, what was decided and why, what was hard to find out. The agent writes them by itself when something is worth keeping, and you see each one as it is written. Keys and passwords are never kept. The notes are in one file on your computer, outside of the project, where the agent's commands can't get to.
- Other agents can use BloodBank's tools and its sandbox over MCP: `bloodbank mcp`. Settings live in `~/.config/bloodbank/settings.json`. A project can't change any of it.

## What was tested, and what was not

BloodBank is pre-alpha: experiments only, no production. Crypto and TLS are unaudited. What follows is what the project says it ran, and what it did not.

### Tested

- **Sandbox:** 60 ways out were tried, with and without the layer of a blood cell, as root and as an ordinary user, on one computer with Linux 6.18: reading secrets, writing outside, reaching the network and other programs, getting powers. None worked. Up to 19 of them don't work outside the sandbox on that computer either, so they show little. None of 22 ways to change a project that is read-only worked either. This is a test, not a proof.
- **Agent:** 193 tests in all three interfaces against a stand-in service. 34 of them are about blood cells. Also 320 small projects with random changes, where the project was afterwards the same as if the cell had worked in it directly.
- **The screen:** 20 tests at a terminal, 13 more line by line, and 11 of the part behind the screen. It was looked at in one terminal program only, xterm.js.
- **`claude` and `codex`:** 41 tests with the real programs, against the stand-in service and with a made-up key.
- **ARM:** the sandbox, agent, terminal, `claude` and `codex` tests also ran on an ARM computer at GitHub, with nothing wrong.
- **Token counts:** 12,663 texts with 4.2 million tokens, all counted the same as by OpenAI's own tiktoken.
- **Pasting pictures:** with a real clipboard on X11. For Wayland and Windows only with stand-ins for their programs.
- **With a real model:** a first short test on 2027-01-01, with one open model over a service, on one Ubuntu computer, each task once, in a small made-up project. It found and fixed a bug in 23 seconds. For three independent modules it started three blood cells by itself, and their tests passed after 2 minutes. It kept a note about the project and used it in the next run. This shows that the parts work together, not how good they are at larger work.

### Not tested

- With a real model: a Claude or ChatGPT plan, `init`, long conversations with their handover, and the full screen.
- The search services, whose formats were taken from published code.
- Whether it does better work than other agents.

## Licence

[MITNC-1.0](https://github.com/ngmisl/bloodbank/blob/main/LICENSE). Parts from others are in [THIRD_PARTY.md](https://github.com/ngmisl/bloodbank/blob/main/THIRD_PARTY.md). Facts and numbers from the project README.
