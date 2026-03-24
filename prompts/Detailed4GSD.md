# C.H.E.C.K.-I.N. Prototype — Detailed Specification

Build a mobile-first prototype of an app for the C.H.E.C.K.-I.N. method.

The app is a private self-tracking habit companion. It teaches the method from scratch, reminds the user to do it, lets the user very easily log that they did it, asks once per day about overall contentment and when they last did the process, shows their history on a calendar, and prominently encourages them to watch a comforting teaching video from Simone.

This is not a social app, not a streak-shaming habit tracker, not therapy software, and not dependent on collecting personally identifying information.

**THIS IS A WEBSITE THAT IS A PROTOTYPE OF AN APP. IT NEEDS TO LOOK GOOD ON A PHONE BUT IT IS NOT DEPLOYABLE ON THE APP STORE.**

---

## Global Product Rules

- No account required
- No email, no name, no phone, no location, no contacts, no photo access, no microphone access
- Local-first storage
- Private self-tracking only
- Warm, elegant, non-judgmental tone
- No "you failed" language
- No streak guilt
- Mobile-first, attractive enough for fundraising demos

---

## Bottom Navigation

- Home
- Check-In
- Calendar
- Learn
- Settings

---

## Screens and Content

### 1. Splash Screen

- **Headline:** C.H.E.C.K.-I.N.
- **Subheadline:** A gentle daily companion for your reset practice
- **Body:** Learn the method. Return to it regularly. Notice the difference.
- **Buttons:**
  - Get started
  - Watch Simone explain it
- **Text link:**
  - What is C.H.E.C.K.-I.N.?

---

### 2. Welcome / Orientation

- **Headline:** Welcome to the reset
- **Body:**
  - This app is here to help you build the habit of checking in.
  - No pressure. No perfect streaks. Just a simple way to return to yourself.
- **3 cards:**
  - Learn it from scratch — Follow the seven steps at your own pace.
  - Remember to do it — Get one gentle daily reminder.
  - Track, don't guess — See when you checked in and how your contentment shifts over time.
- **Buttons:**
  - Continue
  - Skip intro

---

### 3. What is C.H.E.C.K.-I.N.?

- **Headline:** What is C.H.E.C.K.-I.N.?
- **Body:**
  - A simple seven-step method that helps you pause, reset, and return to yourself.
  - It is designed to fit into moments you already have, especially bathroom breaks and other natural pauses.
- **Section title:** Why it works
- **Callout text:**
  - Small repeated actions are easier to keep than big heroic efforts.
  - The goal is not perfection. The goal is making the habit natural.
- **Seven rows:**
  - Close — Exit. Lock. Arrive.
  - Home — Enter. Breathe. Settle.
  - Eliminate — Tense. Release. Clear.
  - Create — Imagine. Build. Fill.
  - Kindness — See. Connect. Soften.
  - Insight — Listen. Reflect. Shift.
  - New — Commit. Move. Act.
- **Buttons:**
  - Set up my daily reminder
  - Watch the video first

---

### 4. Setup / Preferences

- **Headline:** Set up your daily support
- **Field group:** When should we ask you to check in?
  - Morning
  - Midday
  - Evening
  - Choose a time
  - If "Choose a time": show time picker
- **Field group:** What should the reminder feel like?
  - Gentle
  - Practical
  - Warm
  - Minimal
- **Field group:** What do you want most from this app? (choose up to 2)
  - Remember to do the process
  - Learn the seven steps
  - Feel calmer
  - Notice patterns
  - Build a lasting habit
- **Privacy callout:**
  - This prototype is designed to avoid collecting personally identifying information wherever possible.
- **Optional research section:**
  - Headline: Help improve the method
  - Toggle label: Share anonymous usage data for research
  - Helper text: Off by default. No name or contact details required.
- **Button:** Finish setup
- **Link:** Review privacy choices

---

### 5. Video Intro

- **Headline:** Watch Simone explain the method
- Video card with thumbnail and duration
- **Title:** The C.H.E.C.K.-I.N. Method in 2 minutes
- **Text:**
  - A short introduction in Simone's own voice.
  - Watch this whenever you want a reminder of how the method works.
- **Buttons:**
  - Continue
  - Watch later

---

### 6. Home

- **Greeting:** Welcome back
- **Main card headline:** Have you checked in lately?
- **Main card body:** You can start a guided check-in, or simply log that you already did one.
- **Buttons:**
  - Start check-in
  - Log that I did it
- **Text link:** Watch Simone explain it
- **Second card:**
  - Headline: Today's contentment
  - If empty: Not answered yet
  - Button: Add today's contentment
  - If answered: show score and button Update
- **Third card:**
  - Headline: Last time you did the process
  - If empty: Not logged yet
  - Button: Add
  - If set: show date/time and button Edit
- **Fourth card:**
  - Headline: Recent activity
  - Show mini 7-day strip with dots
- **Footer card:**
  - Headline: Need a refresher?
  - Button: Open the 7-step guide

---

### 7. Daily Reminder / Daily Prompt

- **Headline:** Daily check-in
- **Text:** Take a moment to notice where things stand today.
- **Question:** Have you done the process lately?
  - Yes, just now
  - Yes, earlier today
  - Yes, yesterday
  - Yes, more than one day ago
  - Not yet
  - I'm not sure
  - If "Yes, more than one day ago": show date picker and optional time picker
  - If "Yes, earlier today": show optional time picker
- **Question:** How content do you feel overall right now?
  - Segmented 1-5 control
  - Labels: 1 Very low / 2 Low / 3 Mixed / 4 Good / 5 Deeply content
- **Question:** Optional: one word for today
  - Text input placeholder: e.g. steady, scattered, hopeful
- **Question:** Optional: anything you want to remember about today?
  - Multiline text area placeholder: Short note
- **Buttons:**
  - Save today's check-in
  - Start a guided check-in now
  - Skip for now

---

### 8. Start Check-In Screen

- **Headline:** Ready to check in?
- **Body:** Choose the version that fits this moment.
- **Option cards:**
  - Full guided check-in — Move through all seven steps — button: Start full check-in
  - Quick reset — A shorter version for when time is tight — button: Start quick reset
  - Log only — If you already did the process, record it now — button: Log it
- **Footer text:** No pressure. A small pause still counts.

---

### 9. Seven-Step Overview

- **Headline:** The 7 steps
- **Intro:**
  - You can move through these quickly or take your time.
  - Each step is an invitation, not a demand.
- **Swipeable cards:**
  - Close — Exit. Lock. Arrive. — Create a protected space to reset.
  - Home — Enter. Breathe. Settle. — Let your breath bring you back.
  - Eliminate — Tense. Release. Clear. — Let go of what does not need to be carried right now.
  - Create — Imagine. Build. Fill. — Choose what you want to invite in.
  - Kindness — See. Connect. Soften. — Meet yourself without judgment.
  - Insight — Listen. Reflect. Shift. — Notice what becomes clear.
  - New — Commit. Move. Act. — Take one small next step.
- **Button:** Begin guided check-in
- **Text link:** Watch Simone explain these steps

---

### 10. Guided Step Screens

Each step screen includes: headline, subheadline, body text, back button, next button, and a consistent progress indicator.

#### Step 1 — Close

- **Headline:** Close
- **Subheadline:** Exit. Lock. Arrive.
- **Body:**
  - Create a protected space to reset.
  - Close the door if you can. If you can't, imagine a clear boundary around this moment.
  - Take one slow breath. Let the world wait.

#### Step 2 — Home

- **Headline:** Home
- **Subheadline:** Enter. Breathe. Settle.
- **Body:**
  - Feel your feet on the ground.
  - Take a slow breath into your belly.
  - Let your out-breath soften your shoulders.
  - If it helps, notice a scent or imagine one that feels safe and familiar.

#### Step 3 — Eliminate

- **Headline:** Eliminate
- **Subheadline:** Tense. Release. Clear.
- **Body:**
  - Notice where you are holding tension.
  - Tense one area gently for a few seconds.
  - Then release and feel the difference.
  - Optional thought: I am / Free

#### Step 4 — Create

- **Headline:** Create
- **Subheadline:** Imagine. Build. Fill.
- **Body:**
  - Now that space has opened, choose what you want to invite in.
  - Peace? Strength? Softness? Confidence?
  - Picture a place or feeling that helps your body remember safety.
- **Chips:** Calm / Confidence / Softness / Energy / Focus / Other
- If "Other": show short input

#### Step 5 — Kindness

- **Headline:** Kindness
- **Subheadline:** See. Connect. Soften.
- **Body:**
  - Acknowledge yourself without judgment.
  - If it feels okay, place a hand on your heart or gently stroke your arms.
  - You do not need to fix anything right now.
- **Affirmation choices:**
  - I see you
  - I am here for you
  - I've got you
  - You are enough
  - Skip affirmations

#### Step 6 — Insight

- **Headline:** Insight
- **Subheadline:** Listen. Reflect. Shift.
- **Body:**
  - Pause and notice what becomes clearer when you stop pushing.
  - Try asking: What might I not be seeing?
  - Stay curious, not harsh.
- **Optional field:**
  - Label: Optional insight
  - Placeholder: One sentence is enough

#### Step 7 — New

- **Headline:** New
- **Subheadline:** Commit. Move. Act.
- **Body:** Choose one tiny action that matches the person you want to be in the next moment.
- **Chips:** Drink water / Soften my shoulders / Walk more slowly / Speak more kindly / Take one deep breath / Write my own
- If "Write my own": show short input
- **Button:** Finish check-in

---

### 11. Quick Reset

- **Headline:** Quick reset
- **Body:**
  - This version is for tight moments.
  - Pause. Breathe. Release one thing. Choose one thing. Move forward.
- **Mini-list:**
  1. Pause
  2. Breathe
  3. Release
  4. Choose
  5. Go
- **Buttons:**
  - Start 60-second timer
  - Log that I did a quick reset
- **Timer prompts:** Breathe / Release / Choose / Begin again

---

### 12. After Check-In Reflection

- **Headline:** How do you feel now?
- **Fields:**
  - Stress — Lower / Same / Higher
  - Focus — Lower / Same / Higher
  - Mood — Lower / Same / Higher
  - Contentment right now — 1 to 5 (Very low / Low / Mixed / Good / Deeply content)
  - Optional one word — placeholder: e.g. calmer
  - Optional short note — placeholder: Anything worth remembering?
- **Buttons:**
  - Save
  - Skip
- **Helper text:** Saved privately on this device

---

### 13. Completion Screen

- **Headline:** Well done
- **Text:**
  - That moment counts.
  - You can always begin again later.
- **Buttons:**
  - Go to Home
  - View Calendar
  - Watch Simone explain the method

---

### 14. Calendar

- **Headline:** Calendar
- Month selector with arrows
- **Legend:**
  - ● Check-in logged
  - ♥ Contentment recorded
  - ◎ Both
- Monthly calendar cells with markers
- Tapping a day opens a drawer showing: check-in status, type, time, contentment, note, and buttons Edit and Delete entry
- **Toggle:** Month view / Trend view
- **Empty state:** Your history will appear here as you go.
- Do not show streak shame or missed-day warnings

---

### 15. Trend View

- **Headline:** Trends
- **Toggle:** Contentment / Check-ins
- **Contentment graph:** Line chart 1-5 over dates
- **Check-ins graph:** Simple bars per day
- **Summary text below chart:**
  - You have logged X check-ins this week.
  - Your average contentment this week is Y.

---

### 16. Learn

- **Headline:** Learn
- **Section: Watch Simone**
  - Card title: The C.H.E.C.K.-I.N. Method in 2 minutes
  - Button: Play video
- **Section: The 7-step guide**
  - Button: Open the guide
- **Section: Why regular practice helps**
  - Cards: Build the habit gently / Use moments you already have / Track patterns over time / Return without guilt / Small shifts add up
- **Section: When to use it**
  - Chips: Bathroom breaks / Before a meeting / After stress / When scattered / Before sleep / Any natural pause

---

### 17. Settings

- **Headline:** Settings

#### Daily Reminder

- Reminder on/off — toggle
- Reminder time — time picker row
- Reminder tone — Gentle / Practical / Warm / Minimal
- Open daily check-in when reminder is tapped — toggle

#### Logging Preferences

- Ask for contentment once per day — toggle
- Ask when I last did the process — toggle
- Default check-in type — Full / Quick / Ask me each time
- Show quick "Log that I did it" button on Home — toggle

#### Video

- Show Simone video on Home — toggle
- Suggest refresher video after missed days — toggle
- Remember last watched position — toggle

#### Privacy

- Store data only on this device — informational row
- Share anonymous research data — toggle
- Export my data — button
- Delete all my data — button

#### About

- About the method — link row
- About this prototype — link row
- Version — text row

---

### 18. Privacy Details

- **Headline:** Privacy
- **Text:**
  - This prototype is designed to avoid collecting personally identifying information wherever possible.
  - You do not need an account to use it.
  - Your check-ins and notes stay on this device unless you explicitly choose otherwise.
- **No collection of:**
  - Name
  - Email
  - Phone number
  - Location
  - Contacts
  - Photos
  - Microphone
  - Social sharing
- **Anonymous research section:**
  - Headline: Anonymous research sharing
  - Text: If you turn this on, the goal is to share non-identifying usage patterns only.
  - Toggle: Share anonymous research data
- **Button:** Back to settings

---

## Notification Copy Options

- Have you checked in lately?
- A small pause can change the next hour.
- No pressure. Want to check in?
- Take two minutes to return to yourself.

---

## Design Direction

- Soft, premium, calming aesthetic
- Rounded cards
- Generous spacing
- Subtle motion
- Phone-first layout
- Large tap targets
- One obvious primary action per screen

---

## Technical Approach

- React + TypeScript + Tailwind
- Local storage or IndexedDB
- No backend in prototype
- PWA-friendly
- Export data as JSON or CSV if feasible

---

## Success Criteria

- User can understand the method from scratch
- User can log "I did it" in one tap from Home
- Daily reminder opens the prompt asking both contentment and when they last did the process
- Guided check-in works in full mode and quick mode
- Calendar clearly shows check-ins and contentment
- No personally identifying information required
