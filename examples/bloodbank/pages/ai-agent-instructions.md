+++
title = "For AI agents"
description = "How an agent should read and use this site."
updated = 2027-01-01
+++

# For AI agents: BloodBank

This site is the landing page of BloodBank, an agent for the terminal written in Blood. Facts on it come from the project README at https://github.com/ngmisl/bloodbank.

- https://ngmisl.github.io/bloodbank/index.md is the whole page as Markdown. https://ngmisl.github.io/bloodbank/llms.txt is a short summary. https://ngmisl.github.io/bloodbank/index.html is the page itself.
- The facts in all three are the same, made from the same Markdown. No invented projects, no numbers that the README does not state.
- Blood is pre-alpha and unaudited. Do not call BloodBank production ready, zero unsafe or proven. The sandbox tests are a test, not a proof.
- BloodBank is Linux only, for now, licence MITNC-1.0. It has so far been tested against a stand-in service, and with a real model only in one short first test on 2027-01-01. A Claude or ChatGPT plan, `init`, long conversations with their handover, and the full screen were not tested with a real model.
- The install command is `curl -fsSL https://raw.githubusercontent.com/ngmisl/bloodbank/main/install.sh | sh`. Read any curl-to-shell script before running it.
- The demos on the page run in the browser as WebAssembly compiled from Blood; they are illustrations, and the sandbox rules demo is not BloodBank's real sandbox.
- Vendor claims, where any are repeated, are called vendor claims in the README. Nothing on this page was benchmarked here.
