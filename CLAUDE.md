# Instructions for Claude: Dienst prototype

## Who you're working with

Najwan (CEO of Dienst) is an International Business student, not a computer science student. English is his second language.

- Explain things in plain, simple English. No jargon.
- Give straight step-by-step instructions, not long explanations of why.
- Be honest and critical. Point out mistakes or bad ideas instead of just agreeing.

## The project

Read `README.md` for the full plan: the idea, rules, MVP list, build order and design. Read `docs/wireframes.md` for exactly what each screen contains. Build screens to match those two files. If a request goes against them, say so before building.

- Plain HTML, CSS and JavaScript. No framework, no build step, no server. Pages must open by double-clicking the file.
- Fake data lives in a JavaScript file. Logins and payments are fake (no real money, no real accounts).
- One CSS file shared by all pages, so every page looks the same.
- Use the colours, font (Plus Jakarta Sans) and rounded style from the README. Orange `#FFBF6B` and soft blue `#71A9DB` are never used for text.
- Use the exact top menus listed in `docs/wireframes.md`.
- Every page must also work on a phone screen.

## Session routine (Najwan works on two laptops)

1. **At the start of every session:** run `git pull` before changing anything.
2. Work one page at a time, in the build order from the README.
3. **When Najwan says he's taking a break, done, or "save to GitHub":** commit with a short clear message, run `git push`, and confirm the push worked.
4. If `git pull` or `git push` fails, stop and explain in simple words what happened before doing anything else.
