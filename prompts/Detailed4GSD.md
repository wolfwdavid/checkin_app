Build a mobile-first prototype OF AN app for the C.H.E.C.K.-I.N. method.

The app is a private self-tracking habit companion. It teaches the method from scratch, reminds the user to do it, lets the user very easily log that they did it, asks once per day about overall contentment and when they last did the process, shows their history on a calendar, and prominently encourages them to watch a comforting teaching video from Simone.

This is not a social app, not a streak-shaming habit tracker, not therapy software, and not dependent on collecting personally identifying information.

**THIS IS A WEBSITE THAT IS A PROTOTYPE OF AN APP. IT NEEDS TO LOOK GOOD ON A PHONE BUT IT IS NOT DEPLOYABLE ON THE APP STORE.**

Global product rules:
- no account required
- no email, no name, no phone, no location, no contacts, no photo access, no microphone access
- local-first storage
- private self-tracking only
- warm, elegant, non-judgmental tone
- no “you failed” language
- no streak guilt
- mobile-first, attractive enough for fundraising demos

Bottom navigation:
- Home
- Check-In
- Calendar
- Learn
- Settings

Screens and exact content:

1. Splash screen
- headline: C.H.E.C.K.-I.N.
- subheadline: A gentle daily companion for your reset practice
- body: Learn the method. Return to it regularly. Notice the difference.
- buttons:
  - Get started
  - Watch Simone explain it
- text link:
  - What is C.H.E.C.K.-I.N.?

2. Welcome / orientation
- headline: Welcome to the reset
- body:
  - This app is here to help you build the habit of checking in.
  - No pressure. No perfect streaks. Just a simple way to return to yourself.
- 3 cards:
  - Learn it from scratch — Follow the seven steps at your own pace.
  - Remember to do it — Get one gentle daily reminder.
  - Track, don’t guess — See when you checked in and how your contentment shifts over time.
- buttons:
  - Continue
  - Skip intro

3. What is C.H.E.C.K.-I.N.?
- headline: What is C.H.E.C.K.-I.N.?
- body:
  - A simple seven-step method that helps you pause, reset, and return to yourself.
  - It is designed to fit into moments you already have, especially bathroom breaks and other natural pauses.
- section title: Why it works
- callout text:
  - Small repeated actions are easier to keep than big heroic efforts.
  - The goal is not perfection. The goal is making the habit natural.
- seven rows:
  - Close — Exit. Lock. Arrive.
  - Home — Enter. Breathe. Settle.
  - Eliminate — Tense. Release. Clear.
  - Create — Imagine. Build. Fill.
  - Kindness — See. Connect. Soften.
  - Insight — Listen. Reflect. Shift.
  - New — Commit. Move. Act.
- buttons:
  - Set up my daily reminder
  - Watch the video first

4. Setup / preferences
- headline: Set up your daily support
- field group: When should we ask you to check in?
  - Morning
  - Midday
  - Evening
  - Choose a time
- if choose a time: show time picker
- field group: What should the reminder feel like?
  - Gentle
  - Practical
  - Warm
  - Minimal
- field group: What do you want most from this app?
  - Remember to do the process
  - Learn the seven steps
  - Feel calmer
  - Notice patterns
  - Build a lasting habit
  - choose up to 2
- privacy callout:
  - This prototype is designed to avoid collecting personally identifying information wherever possible.
- optional research section:
  - headline: Help improve the method
  - toggle label: Share anonymous usage data for research
  - helper text: Off by default. No name or contact details required.
- button: Finish setup
- link: Review privacy choices

5. Video intro
- headline: Watch Simone explain the method
- video card with thumbnail and duration
- title: The C.H.E.C.K.-I.N. Method in 2 minutes
- text:
  - A short introduction in Simone’s own voice.
  - Watch this whenever you want a reminder of how the method works.
- buttons:
  - Continue
  - Watch later

6. Home
- greeting: Welcome back
- main card headline: Have you checked in lately?
- main card body: You can start a guided check-in, or simply log that you already did one.
- buttons:
  - Start check-in
  - Log that I did it
- text link:
  - Watch Simone explain it
- second card:
  - headline: Today’s contentment
  - if empty: Not answered yet
  - button: Add today’s contentment
  - if answered: show score and button Update
- third card:
  - headline: Last time you did the process
  - if empty: Not logged yet
  - button: Add
  - if set: show date/time and button Edit
- fourth card:
  - headline: Recent activity
  - show mini 7-day strip with dots
- footer card:
  - headline: Need a refresher?
  - button: Open the 7-step guide

7. Daily reminder / daily prompt
- headline: Daily check-in
- text: Take a moment to notice where things stand today.
- question: Have you done the process lately?
  - Yes, just now
  - Yes, earlier today
  - Yes, yesterday
  - Yes, more than one day ago
  - Not yet
  - I’m not sure
- if Yes, more than one day ago: show date picker and optional time picker
- if Yes, earlier today: show optional time picker
- question: How content do you feel overall right now?
  - segmented 1–5 control
  - labels:
    - 1 Very low
    - 2 Low
    - 3 Mixed
    - 4 Good
    - 5 Deeply content
- question: Optional: one word for today
  - text input placeholder: e.g. steady, scattered, hopeful
- question: Optional: anything you want to remember about today?
  - multiline text area placeholder: Short note
- buttons:
  - Save today’s check-in
  - Start a guided check-in now
  - Skip for now

8. Start Check-In screen
- headline: Ready to check in?
- body: Choose the version that fits this moment.
- option cards:
  - Full guided check-in — Move through all seven steps — button Start full check-in
  - Quick reset — A shorter version for when time is tight — button Start quick reset
  - Log only — If you already did the process, record it now — button Log it
- footer text: No pressure. A small pause still counts.

9. Seven-step overview
- headline: The 7 steps
- intro: You can move through these quickly or take your time.
- intro: Each step is an invitation, not a demand.
- swipeable cards for each step:
  - Close — Exit. Lock. Arrive. — Create a protected space to reset.
  - Home — Enter. Breathe. Settle. — Let your breath bring you back.
  - Eliminate — Tense. Release. Clear. — Let go of what does not need to be carried right now.
  - Create — Imagine. Build. Fill. — Choose what you want to invite in.
  - Kindness — See. Connect. Soften. — Meet yourself without judgment.
  - Insight — Listen. Reflect. Shift. — Notice what becomes clear.
  - New — Commit. Move. Act. — Take one small next step.
- button: Begin guided check-in
- text link: Watch Simone explain these steps

10. Guided step screens
Each step screen should have:
- headline
- subheadline
- body text
- back button
- next button
- consistent progress indicator

Step 1 Close
- headline: Close
- subheadline: Exit. Lock. Arrive.
- body:
  - Create a protected space to reset.
  - Close the door if you can. If you can’t, imagine a clear boundary around this moment.
  - Take one slow breath. Let the world wait.

Step 2 Home
- headline: Home
- subheadline: Enter. Breathe. Settle.
- body:
  - Feel your feet on the ground.
  - Take a slow breath into your belly.
  - Let your out-breath soften your shoulders.
  - If it helps, notice a scent or imagine one that feels safe and familiar.

Step 3 Eliminate
- headline: Eliminate
- subheadline: Tense. Release. Clear.
- body:
  - Notice where you are holding tension.
  - Tense one area gently for a few seconds.
  - Then release and feel the difference.
  - Optional thought: I am / Free

Step 4 Create
- headline: Create
- subheadline: Imagine. Build. Fill.
- body:
  - Now that space has opened, choose what you want to invite in.
  - Peace? Strength? Softness? Confidence?
  - Picture a place or feeling that helps your body remember safety.
- chips:
  - Calm
  - Confidence
  - Softness
  - Energy
  - Focus
  - Other
- if Other, show short input

Step 5 Kindness
- headline: Kindness
- subheadline: See. Connect. Soften.
- body:
  - Acknowledge yourself without judgment.
  - If it feels okay, place a hand on your heart or gently stroke your arms.
  - You do not need to fix anything right now.
- affirmation choices:
  - I see you
  - I am here for you
  - I’ve got you
  - You are enough
  - Skip affirmations

Step 6 Insight
- headline: Insight
- subheadline: Listen. Reflect. Shift.
- body:
  - Pause and notice what becomes clearer when you stop pushing.
  - Try asking: What might I not be seeing?
  - Stay curious, not harsh.
- optional field:
  - label: Optional insight
  - placeholder: One sentence is enough

Step 7 New
- headline: New
- subheadline: Commit. Move. Act.
- body:
  - Choose one tiny action that matches the person you want to be in the next moment.
- chips:
  - Drink water
  - Soften my shoulders
  - Walk more slowly
  - Speak more kindly
  - Take one deep breath
  - Write my own
- if Write my own, show short input
- button: Finish check-in

11. Quick reset
- headline: Quick reset
- body:
  - This version is for tight moments.
  - Pause. Breathe. Release one thing. Choose one thing. Move forward.
- mini-list:
  - 1. Pause
  - 2. Breathe
  - 3. Release
  - 4. Choose
  - 5. Go
- buttons:
  - Start 60-second timer
  - Log that I did a quick reset
- timer should show simple changing prompts:
  - Breathe
  - Release
  - Choose
  - Begin again

12. After check-in reflection
- headline: How do you feel now?
- fields:
  - Stress — Lower / Same / Higher
  - Focus — Lower / Same / Higher
  - Mood — Lower / Same / Higher
  - Contentment right now — 1 to 5 with labels Very low, Low, Mixed, Good, Deeply content
  - Optional one word — placeholder e.g. calmer
  - Optional short note — placeholder Anything worth remembering?
- buttons:
  - Save
  - Skip
- helper text:
  - Saved privately on this device

13. Completion screen
- headline: Well done
- text:
  - That moment counts.
  - You can always begin again later.
- buttons:
  - Go to Home
  - View Calendar
  - Watch Simone explain the method

14. Calendar
- headline: Calendar
- month selector with arrows
- legend:
  - ● Check-in logged
  - ♥ Contentment recorded
  - ◎ Both
- monthly calendar cells with markers
- tapping a day opens drawer showing:
  - Check-in status
  - Type
  - Time
  - Contentment
  - Note
  - buttons Edit and Delete entry
- toggle:
  - Month view
  - Trend view
- empty state:
  - Your history will appear here as you go.
- do not show streak shame or missed-day warnings

15. Trend view
- headline: Trends
- toggle:
  - Contentment
  - Check-ins
- contentment graph: line chart 1–5 over dates
- check-ins graph: simple bars per day
- summary text below chart:
  - You have logged X check-ins this week.
  - Your average contentment this week is Y.

16. Learn
- headline: Learn
- section: Watch Simone
  - card title: The C.H.E.C.K.-I.N. Method in 2 minutes
  - button: Play video
- section: The 7-step guide
  - button: Open the guide
- section: Why regular practice helps
  - cards:
    - Build the habit gently
    - Use moments you already have
    - Track patterns over time
    - Return without guilt
    - Small shifts add up
- section: When to use it
  - chips:
    - Bathroom breaks
    - Before a meeting
    - After stress
    - When scattered
    - Before sleep
    - Any natural pause

17. Settings
- headline: Settings

Section Daily reminder
- Reminder on/off — toggle
- Reminder time — time picker row
- Reminder tone — Gentle / Practical / Warm / Minimal
- Open daily check-in when reminder is tapped — toggle

Section Logging preferences
- Ask for contentment once per day — toggle
- Ask when I last did the process — toggle
- Default check-in type — Full / Quick / Ask me each time
- Show quick “Log that I did it” button on Home — toggle

Section Video
- Show Simone video on Home — toggle
- Suggest refresher video after missed days — toggle
- Remember last watched position — toggle

Section Privacy
- Store data only on this device — informational row
- Share anonymous research data — toggle
- Export my data — button
- Delete all my data — button

Section About
- About the method — link row
- About this prototype — link row
- Version — text row

18. Privacy details
- headline: Privacy
- text:
  - This prototype is designed to avoid collecting personally identifying information wherever possible.
  - You do not need an account to use it.
  - Your check-ins and notes stay on this device unless you explicitly choose otherwise.
- bullet list:
  - No name required
  - No email required
  - No phone number required
  - No location tracking
  - No contact access
  - No photo access
  - No microphone access
  - No social sharing built in
- anonymous research section:
  - headline: Anonymous research sharing
  - text: If you turn this on, the goal is to share non-identifying usage patterns only.
  - toggle: Share anonymous research data
- button: Back to settings

Notification copy options:
- Have you checked in lately?
- A small pause can change the next hour.
- No pressure. Want to check in?
- Take two minutes to return to yourself.

Design direction:
- soft, premium, calming
- rounded cards
- generous spacing
- subtle motion
- phone-first
- large tap targets
- one obvious primary action per screen

Technical approach:
- React + TypeScript + Tailwind
- local storage or IndexedDB
- no backend in prototype
- PWA-friendly
- export data as JSON or CSV if feasible

Success criteria:
- user can understand the method from scratch
- user can log “I did it” in one tap from Home
- daily reminder opens the prompt asking both contentment and when they last did the process
- guided check-in works in full mode and quick mode
- calendar clearly shows check-ins and contentment
- no personally identifying information required