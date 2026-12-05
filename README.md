# Dienst: prototype v3

**Get things made by verified students. Every job becomes real, reviewed experience.**

Dienst (German and Dutch for "service") is a freelance platform where anyone can hire a verified student for small, fixed-price work. Students earn pocket money, and every finished job adds a client review and a verified certificate to their profile. Over time that profile becomes proof of real experience they can show recruiters. It started at BINUS University as a Creative Innovation project.

- **Full plan (sitemap, user flows, all wireframes, MVP, colours):** [Dienst prototype plan board](https://claude.ai/artifact/AkMQovkBdCqTbHpf4hPZCC)
  The board is private until the owner shares it. Ask Najwan for access.
- **Prototype deadline:** mid-December 2026

## Team

| Name | Role |
|---|---|
| Muhammad Najwan Rasyid | CEO |
| Al-benedic Ryan Kristanoto | Website manager |
| Naufal Wira Abiyuda | HR and Law |

## Who uses it

| Who | What they get | What they pay |
|---|---|---|
| Students | Pocket money, verified work history, reviews to add on LinkedIn | Nothing, they keep 100% |
| Clients (anyone: students, student orgs, UKM, startups) | Work done by verified students, revision or refund | Gig price + 10% service fee |
| Corporate HR (later) | Scout students with proof of real work | Later: scouting plan |

## Rules the website must follow

1. **Real work, not graded work.** No school assignments or exams. Org events, small businesses and personal projects only. Clients tick a box when posting a gig.
2. **Only verified students do the work.** University students verify with their .ac.id email (6-digit code). High school graduates (18+) upload an ijazah or SKL plus a photo of their KTP (no selfie), and the team approves them by hand. Later: an automatic selfie check. Under-18s come later, with parent consent.
3. **Ratings go both ways.** Client and student rate each other. Both reviews show only after both are submitted.
4. **The survey profile is private.** Gender, age, city and religion (optional) are only used to match surveys. They're never shown on the public profile. Groups under 30 people can't be targeted.
5. **Payments are fake in the demo.** Checkout shows gig price + 10% fee, but no real money moves.

## What's in the MVP

- Sign up / log in (Hire students, University student, Graduate 18+)
- Student: Find work feed, Gig detail + apply (10 applications a week), Deliver work
- Student: Surveys tab (answer paid surveys) + private survey profile
- Client: My gigs home, Post a gig, Review applicants + hire, Checkout, Post a survey
- Both: Messages, Leave a review, Student profile, Verified work certificate (link for LinkedIn)
- Public pages: Home, How it works & pricing, About us (with a partners section)

**Later (pitch only):** partnership programme with universities and companies, under-18 users, real payments, HR scouting, BinusMaya login, smart matching, Mentor and Deadline features, mobile app.

## Build order

Build the path the demo shows first, in this order:

1. Home
2. Sign up
3. Post a gig
4. Student home (Find work)
5. Gig detail + apply
6. Review applicants
7. Checkout
8. Deliver work
9. Leave a review
10. Student profile

Then, if there's time: Surveys, How it works, About us, Messages, Certificate, and the screens for brand-new (empty) accounts.

## Design

- **White is the main colour.** Blue is for things you click. Orange is for things that reward you (stars, money, a first gig).
- **Font:** Plus Jakarta Sans (Google Fonts), everywhere.
- **Shape:** big rounded corners (20–24px), soft shadows, pill-shaped buttons and tabs.
- **Landing pages:** futuristic and minimal: huge headline, lots of white space, a glowing blue orb behind a floating glass card.
- **App screens:** soft dashboard: light grey-blue background, white cards, one dark navy panel for the active gig.

| Colour | Hex | Use |
|---|---|---|
| White | `#FFFFFF` | Main background |
| Mist | `#F4F7FC` | App background behind cards |
| Ink navy | `#0E1A33` | All text + the one dark panel |
| Primary blue | `#1860C3` | Buttons, links, active tab, logo |
| Hover blue | `#3D80CB` | Hover states, charts |
| Soft blue | `#71A9DB` | Tags, gradients. Never for text |
| Signature orange | `#FFBF6B` | Stars, coin icons, warm glow. Never for text |
| Peach | `#FFD6B3` | Tag backgrounds, with navy text on top |

> **Note:** say "Started at BINUS University", not "Now live at BINUS University", until there's a real pilot.

## Files

```
README.md            The plan (this file)
CLAUDE.md            Instructions Claude Code reads automatically every session
docs/wireframes.md   Every screen, written out as text
```

This is the main repo from now on. The plan was moved here from DientsPrototypeV2, so no code has been written yet.

## Working on two laptops (Lenovo + Fujitsu)

1. **Before you start:** open the project in VS Code → Source Control → `...` → **Pull**.
2. **When you stop:** write a short note → **Commit** → **Push**.
3. Never code on both laptops without pushing in between.
4. If you change your mind about the plan, update the board first, then the code.
