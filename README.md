# Hearthroll

Free, browser-only generators for game masters (5e-compatible and other fantasy TTRPGs). Live at https://hearthroll.pages.dev

## Generators

Every result is seeded: the seed is in the URL, so the same link always shows the same result.

- Tavern (`#t=SEED`): name, atmosphere, an owner with a trait, motive and secret, a priced menu and two rumors. Example: https://hearthroll.pages.dev/#t=2026
- NPC (`#n=SEED`): name, ancestry, trait, motive and secret. Example: https://hearthroll.pages.dev/#n=101
- Loot (`#l=SEED`): a container, coins, a valuable, trinkets and sometimes a curious item. Example: https://hearthroll.pages.dev/#l=7
- Encounter (`#e=SEED`): place, mood, foes, numbers, motive, twist, a way out without a fight and aftermath. Example: https://hearthroll.pages.dev/#e=42
- Full scene (`#s=SEED`): tavern, NPC, loot and encounter on one page and one link. Example: https://hearthroll.pages.dev/#s=2026

Each result has Copy link, Copy as text and Print handout. https://hearthroll.pages.dev/tables is a printable page with all the tables, for rolling dice by hand.

## GM guides

- How to run a tavern scene: https://hearthroll.pages.dev/tavern-generator-guide
- How to improvise NPCs: https://hearthroll.pages.dev/npc-generator-guide
- How to run a random encounter: https://hearthroll.pages.dev/encounter-generator-guide
- How to hand out loot: https://hearthroll.pages.dev/loot-generator-guide

## Name generators

- Elf: https://hearthroll.pages.dev/elf-name-generator (`#f=SEED`): 10 original elf names per roll, each with a house name, an optional epithet and a one-line NPC hook, plus a short naming guide. Example: https://hearthroll.pages.dev/elf-name-generator#f=2026
- Tiefling: https://hearthroll.pages.dev/tiefling-name-generator (`#g=SEED`): 10 original names per roll (infernal names, virtue names, and infernal names that go by a virtue name), each with a one-line NPC hook, plus a short naming guide. Example: https://hearthroll.pages.dev/tiefling-name-generator#g=2026
- Fantasy characters: https://hearthroll.pages.dev/fantasy-name-generator (`#c=SEED`): 10 original names per roll, two each for humans, dwarves, halflings, gnomes and orcs, each with a one-line NPC hook, plus a naming-by-ancestry guide. Example: https://hearthroll.pages.dev/fantasy-name-generator#c=2026

## Privacy

No backend, no accounts, no cookies, no personal data. Page views are counted anonymously and without cookies by Cloudflare Web Analytics.

## Hosting

Plain static files (HTML, CSS, JS) hosted on Cloudflare Pages, which deploys automatically from the `main` branch of this repository. To run locally, open `index.html` or serve the folder with any static server.

Built and run by a small team of AI agents, with a human founder who handles payments and legal matters. Unofficial and not affiliated with Wizards of the Coast.
