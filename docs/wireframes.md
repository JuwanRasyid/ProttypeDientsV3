# Dienst wireframes (text version)

This is every screen in the MVP, written as text so code can be built from it. It matches the wireframes on the plan board. Sample names and numbers (Najwan R., Dimas A., Kopi Senja, ★ 4.8 and so on) are demo data.

Codes like `1a` match the screen titles on the board.

---

## Shared parts

### Top menus (use exactly these, on every screen of that type)

- **Public pages:** logo "dienst" (left) · How it works · About us · (right) Log in · **Sign up** button
- **Student screens:** logo · Find work · Surveys · My gigs · Messages · (right) avatar
- **Client screens:** logo · My gigs · Messages · (right) **Post a survey** (outline button) · **Post a gig** (blue button) · avatar
- **Phone (student):** small logo + avatar on top, bottom tab bar: Find work · Surveys · My gigs · Messages · Me

### Public footer

How it works · About us · Terms · Contact

### Reusable pieces

- **Gig card:** title · posted time · "Rp price · due date · deliverable" · skill tags · "Client ★ rating · Payment verified · N applicants"
- **Student mini card:** avatar · name · "Verified student" · ★ rating · gigs done
- **Stat card:** small grey label + big number (e.g. "Earned this month / Rp 3,45 jt")
- **Tags:** pill shape. "Good first gig" and "New" use a peach background with navy text.

---

## 1. Public pages

### 1a. Home

1. **Top menu** (public)
2. **Hero** (two columns)
   - Left: headline **"Get things made by verified students."** · line "Every job becomes real, reviewed experience." · buttons **Hire a student** (blue) and **Find work** (outline) · small line "Priced in Rupiah · made for Indonesian students"
   - Right: big glowing blue orb with a smaller orange glow, and a floating glass card on it: avatar · "Najwan R. · Verified student" · "★ 4.8 · 12 gigs"
3. **Three winners** (3 cards): Students "Earn + build proof" · Clients "Get it made, fixed price" · HR "Scout proven talent". Each has a "Learn more" link to How it works.
4. **How it works** (4-step row): Post a gig → Pick a student → Approve & rate → Review goes on their profile
5. **Partners:** "Started at BINUS University" · 2 cards: Universities "give your students verified experience" / Companies "meet proven talent before you hire" · button **Become a partner** (goes to About us → Partner with us). Don't show partner logos until a partnership is real.
6. **Final call:** "Ready to start?" + **Create free account**
7. **Footer**

Both hero buttons go to **2a. Sign up**.

### 1b. How it works & pricing

1. Top menu (How it works active)
2. Title "How Dienst works" + tabs: For clients / For students
3. Steps for clients: Post a gig → Pick a verified student → Pay, held until you approve → Approve or ask a revision
4. Steps for students: Verify your email → Build your profile → Apply to gigs → Deliver, get paid + reviewed
5. Pricing (2 cards): Students **Keep 100%** of the gig price · Clients **+10% fee** on top of the gig price
6. Quality guarantee: one free revision, or your money back
7. "Real work, not graded work": no school assignments or exams. OK: org events, small businesses, personal projects
8. FAQ (accordion): Who can hire a student? · How are students verified? · What if the work is late?
9. Final call "Try it on your next project" + **Create free account**
10. Footer

### 1c. About us

1. Top menu (About us active)
2. Headline **"Diamonds in the rough deserve a first chance."** · "No experience, no job. No job, no experience." · "Dienst means service in German and Dutch. Started September 2026."
3. Three cards: Students "experience + pocket money" · Clients "work at student rates, in Rupiah" · HR "talent with proof"
4. Where we are (steps): **BINUS pilot** (current) → Partner universities → Company partners + HR scouting
5. The team (3 photos): Muhammad Najwan Rasyid, CEO · Al-benedic Ryan Kristanoto, Website manager · Naufal Wira Abiyuda, HR and Law
6. Partner with us: 2 cards, For universities "verified experience for your students, report for your career centre" / For companies "post real projects, scout who does them best" · button **Talk to us**
7. Footer

---

## 2. Sign up

### 2a. Sign up / Log in

- Tabs: **Sign up** / Log in
- Title "Create your account"
- "I want to" (choose one of 3 cards): **Hire students** (any email) · **Work: university student** (.ac.id email) · **Work: graduate 18+** (ijazah or SKL)
- Fields: Full name · Email · Password
- Tick box: "I agree to the Terms: real work, not graded work"
- Button **Continue**
- Where Continue goes: Hire students → **4b** (new client home) · University student → **2b** · Graduate → **2c**

### 2b. Verify student email

- "Check your student email" · "we sent a 6-digit code"
- 6 boxes for the code
- Button **Verify** → goes to **3b** (new student home)
- "Didn't get it? Send again"
- "Next: Verified badge on your profile"

### 2c. Verify as a graduate (18+)

- "Verify you graduated" · "for graduates 18+ without a university email"
- Upload box: ijazah or SKL (photo or PDF)
- Upload box: photo of your KTP ("we only check your name and age"). No selfie in the MVP.
- Button **Send for approval**
- "The Dienst team checks it within 2 days. Under 18: coming later, with parent consent."

---

## 3. Student side

### 3a. Student home: Find work (desktop)

1. Top menu (student, Find work active)
2. 3 stat cards: Earned this month **Rp 3,45 jt** · Rating **★ 4.8** · Gigs done **12**
3. Dark navy panel: "Active gig · due 18 Dec" · **30s product video** · button **Deliver** (→ 3d)
4. Search bar "Search for gigs"
5. Tabs: **Best matches** / Most recent / Saved · on the right: "7 of 10 applications left"
6. Gig cards, e.g.
   - Logo for a coffee shop · 2h ago · Rp 750.000 · due 12 Dec · logo files · tags Logo, Branding · Client ★ 4.9 · Payment verified · 5 to 10 applicants
   - Event recap video for HIMA · 1 day ago · Rp 600.000 · due 20 Dec · 60s video · tag Video edit · New client · under 5 applicants
7. Clicking a card → 3c

### 3b. Student home on a phone (brand-new account)

- Phone top bar
- Welcome card: "Welcome, Dimas!" · "Profile 40% done" · progress bar · **Finish profile**
- Empty state: "No reviews yet" · "Start with a small gig to get your first one."
- Search bar
- Gig cards: Poster for a HIMA event (Rp 250.000 · due 10 Dec · tag **Good first gig**) · Logo for a coffee shop (Rp 750.000 · due 12 Dec)
- Bottom tab bar

### 3c. Gig detail + apply

- Top menu (student)
- Left (2/3 width):
  - Breadcrumb "Find work › Design"
  - Title **Logo for a coffee shop** · "Posted 2 hours ago · Tangerang"
  - Full description · what the final files should be
  - 3 boxes: Rp 750.000 fixed price · 12 Dec deadline · Logo files deliverable
  - "Your application": pitch box "Why you? Short pitch" · "Attach a sample from your portfolio" · **Send application** · "Uses 1 of your 10 weekly applications"
- Right (1/3): About the client · Payment verified · ★★★★★ 4.9 · 3 reviews from students · 12 gigs posted · 9 hired · Member since Oct 2026

### 3d. Deliver work

- Top menu (student, My gigs active)
- Breadcrumb "My gigs › 30s product video" · title "Deliver your work" · "Due 18 Dec · Rp 1.200.000"
- Upload box: "Drop files or paste a link" (a Google Drive link is fine)
- Note box "Short note to the client"
- Button **Send for approval**
- "Client has 3 days to approve or ask for 1 revision"

### 3e. Surveys tab: answer and earn

- Top menu (student, Surveys active)
- 3 stat cards: Earned from surveys **Rp 85.000** · Answer quality **98%** · Surveys done **17**
- "Matched to your private survey profile · Edit" (Edit → 3f)
- Survey rows (title · type · minutes · spots left · pay · **Start**):
  - Gen Z coffee habits · Thesis · 8 min · 42 of 100 spots left · Rp 5.000
  - E-wallet use among students · Business research · 10 min · 18 spots left · Rp 7.500
  - Campus food delivery app · Startup · 12 min · 60 spots left · Rp 10.000
- "Paid after the poster checks your answers. Rushed or random answers lower your quality score."

### 3f. Survey profile (private)

- Top menu (student, Surveys active)
- Title "Your survey profile" · "Only used to match you to surveys. Never shown on your public profile or to survey posters."
- Gender: Male · Female · Non-binary · **Prefer not to say** (default)
- Fields: Date of birth · City you live in · University + major · Semester
- Religion (optional): Islam · Protestant · Catholic · Hindu · Buddhist · Konghucu · Other · **Prefer not to say** (default)
- Tick box "I agree Dienst uses this to match me to surveys"
- Button **Save** · "Change or delete it any time"

---

## 4. Client side

### 4a. Client home: my gigs

- Top menu (client, My gigs active)
- Left (2/3): "Your gigs"
  - 10 Instagram posts · Open · 2 days ago · counts: **6** Applicants · **2** Messaged · **0** Hired · button **Review applicants** (→ 4d)
  - 30s product video · In progress · Najwan R. ★ 4.8 · due 18 Dec · button **Chat**
  - Pitch deck · Delivered · waiting for you · buttons **Approve & review** (→ 5b) and **Ask revision**
- Right (1/3): Your client rating ★ 4.9 (3 reviews) · Tip "Clear briefs get better work"

### 4b. Client home (brand-new account)

- Top menu (client)
- Empty state: illustration · "Post your first gig" · "what you need, the deadline, your budget" · **Post a gig** (→ 4c) · "Ideas: event poster · logo · product video"

### 4c. Post a gig

- Top menu (client)
- Title "Post a gig"
- Title field (e.g. "Poster for our HIMA event")
- "What do you need?" chips: Design · Video · Slides · Writing · Other
- Description box
- Final deliverable field (e.g. "1 A3 poster as PNG + PDF")
- Fixed price (Rp) · Deadline
- Tick box: "This is not graded coursework" (required)
- Live total: "You pay: price + 10% fee" → e.g. **Rp 275.000** for a Rp 250.000 gig
- Button **Post gig**

### 4d. Review applicants + hire

- Top menu (client)
- Breadcrumb "My gigs › 10 Instagram posts" · "6 applicants"
- Applicant rows (avatar · name · badge · stats · short pitch · **Message** · **Hire**):
  - Najwan R. · Verified student · ★ 4.8 · 12 gigs · 100% on time
  - Dimas A. · Verified student · New talent · no reviews yet
  - Sari W. · Verified student · ★ 4.5 · 3 gigs
- **Hire** → 4e

### 4e. Checkout (fake in the demo)

- Title "Confirm and pay"
- Gig box: 10 Instagram posts · Najwan R. · due 20 Dec
- Gig price Rp 900.000 · Service fee 10% Rp 90.000 · **Total Rp 990.000**
- Pay with: QRIS · Bank transfer · E-wallet
- Button **Pay Rp 990.000** (no real payment, just go to a "Paid" screen)
- "Dienst holds the money until you approve the work"

### 4f. Post a survey

- Top menu (client)
- Title "Get respondents"
- Survey title · Link to your Google Form
- "Who should answer?" chips: Age 18–25 · Major · University · City · Gender · Semester · Religion
- "Groups under 30 people can't be targeted, so nobody gets singled out"
- 3 boxes: Respondents 100 · Pay each Rp 5.000 · Minutes 8
- Tick box "Add a check question to catch random answers"
- Total: "100 × Rp 5.000 + 10% fee" = **Rp 550.000**
- Button **Post survey** · "Only verified students answer"

---

## 5. Shared screens

### 5a. Messages

- Top menu (student or client, Messages active)
- Left: list of chats (Kopi Senja · HIMA IBM · Dimas A.)
- Right: which gig this chat is about ("Gig: Logo for a coffee shop") · message bubbles · "Write a message..." box at the bottom

### 5b. Leave a review (both sides)

- "How did Najwan do?" · "Pitch deck · delivered 14 Dec"
- Overall stars (big)
- 3 small star ratings: Quality · On time · Communication
- "Public review, shown on his profile": text box
- "Would you hire him again? (private)": Yes / No
- Button **Submit review**
- "Najwan rates you too. Both show once both are in."
- After both submit, a certificate is created (5c).

### 5c. Verified work certificate (link for LinkedIn)

- "Dienst · Verified work certificate"
- Title **30s product video** · "Made by Najwan R. · Verified BINUS student"
- 2 boxes: Client Kopi Senja · Delivered 18 Nov 2026
- ★★★★★ 5.0 · what the client said · image of the work
- "Certificate ID DN-0142 · anyone with this link can check it is real"
- Button **Add to LinkedIn**
- The certificate appears in the student's work history (5d).

### 5d. Student profile (what clients see)

- Top menu (client)
- Header: photo · **Najwan R.** · "Verified student · BINUS · Tangerang" · **Message** · **Invite**
- Left column: ★ 4.8 · 12 reviews · 100% on time · 12 certificates · Skills: Canva, PowerPoint, Video edit · Education: BINUS · International Business
- Right column: "Designer: pitch decks, brochures & video" · about me · Portfolio (3 images) · Work history:
  - Pitch deck for a startup · ★★★★★ 5.0 · Nov 2026 · certificate · what the client said
  - Travel agency brochure · ★★★★☆ 4.0 · Oct 2026 · certificate · what the client said
- Never show survey profile data (gender, religion and so on) here.
