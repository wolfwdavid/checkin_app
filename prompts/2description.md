Review Draft for Author: Prototype Specification for the C.H.E.C.K.-I.N. App
1. What this prototype is

A private, mobile-first habit companion that teaches the C.H.E.C.K.-I.N. method from scratch, reminds the user to do it, lets them quickly log that they did it, asks once per day about overall contentment and when they last did the process, shows their history on a calendar, and prominently encourages them to watch a comforting teaching video from Simone.

The guiding product idea comes straight from the book: the app is not required, but it can help the method become second nature; it should feel like a helpful nudge, not a rigid tracker; and it should help users track shifts in their inner state over time.

2. What this prototype is not

Not social.
Not public.
Not medical.
Not therapy.
Not a punishment-based streak tracker.
Not dependent on capturing personally identifying information.

That direction is strongly supported by the book’s language about “no streak pressure,” “no shame,” “gentle nudges,” and anonymized data only if the user opts in.

3. Global rules for the whole app
3.1 Tone of voice

All copy should feel:

warm
intelligent
gentle
grounded
encouraging
never scolding

Use phrases like:

“begin again”
“pause”
“return”
“no pressure”
“notice”
“you can always start here”

Do not use:

“You failed”
“Don’t break your streak”
“You missed a day”
“Be more disciplined”
“Optimize yourself”

This matches the book’s “No shame. No pressure. Just an open door,” and “compass, not a stopwatch” language.

3.2 Navigation

Bottom navigation bar on every main screen:

Home
Check-In
Calendar
Learn
Settings
3.3 Default privacy stance

The prototype should, by default:

require no sign-in
collect no name
collect no email
collect no phone
collect no location
collect no contacts
collect no photos
collect no microphone
store data locally on device/browser
keep research sharing off unless the user explicitly turns it on

This fits the book’s opt-in anonymized data idea, while following your added requirement to make best efforts not to capture personally identifying information.

3.4 Core data tracked

The prototype stores:

whether the user did a check-in
when they did it
whether it was Full / Quick / Logged only
daily contentment score
optional stress/focus/mood snapshot after a check-in
optional short note
reminder preferences
whether research opt-in is on
4. Exact screen-by-screen specification
SCREEN 1 — Splash / Opening Screen
Purpose

Introduce the app simply and warmly.

Visible content

Top:

App logo or wordmark

Main headline:

C.H.E.C.K.-I.N.

Subheadline:

A gentle daily companion for your reset practice

Body text:

Learn the method. Return to it regularly. Notice the difference.

Primary button:

Get started

Secondary button:

Watch Simone explain it

Text link at bottom:

What is C.H.E.C.K.-I.N.?
Widgets
logo/image area
2 buttons
1 text link
Interaction
“Get started” → Screen 2
“Watch Simone explain it” → Screen 5
“What is C.H.E.C.K.-I.N.?” → Screen 3
Notes to author

Proposed wording only. Replace “reset practice” if that phrase does not feel like your voice.

SCREEN 2 — Welcome / First-Time Orientation
Purpose

Set expectations before onboarding.

Visible content

Headline:

Welcome to the reset

Body text:

This app is here to help you build the habit of checking in.
No pressure. No perfect streaks. Just a simple way to return to yourself.

Three short benefit cards:

Card 1 title:

Learn it from scratch
Card 1 text:
Follow the seven steps at your own pace.

Card 2 title:

Remember to do it
Card 2 text:
Get one gentle daily reminder.

Card 3 title:

Track, don’t guess
Card 3 text:
See when you checked in and how your contentment shifts over time.

Primary button:

Continue

Secondary text link:

Skip intro
Widgets
three cards
primary button
secondary link
Interaction
Continue → Screen 3
Skip intro → Screen 6 Home
Source basis

The “learn it,” “remember to do it,” and “track, don’t guess” framing matches the book’s app description: guided check-ins, reminders, and insights over time.

SCREEN 3 — What is C.H.E.C.K.-I.N.?
Purpose

Teach the essence before setup.

Visible content

Headline:

What is C.H.E.C.K.-I.N.?

Body text:

A simple seven-step method that helps you pause, reset, and return to yourself.
It is designed to fit into moments you already have, especially bathroom breaks and other natural pauses.

Callout box title:

Why it works
Callout text:
Small repeated actions are easier to keep than big heroic efforts.
The goal is not perfection. The goal is making the habit natural.

Section title:

The seven steps
Seven short rows:
Close — Exit. Lock. Arrive.
Home — Enter. Breathe. Settle.
Eliminate — Tense. Release. Clear.
Create — Imagine. Build. Fill.
Kindness — See. Connect. Soften.
Insight — Listen. Reflect. Shift.
New — Commit. Move. Act.

Primary button:

Set up my daily reminder

Secondary button:

Watch the video first
Widgets
text blocks
list of seven rows
two buttons
Interaction
Set up my daily reminder → Screen 4
Watch the video first → Screen 5
Source basis

The seven-step names and short taglines are directly in the manuscript, as is the idea that it piggybacks on bathroom breaks and becomes natural over time.

SCREEN 4 — Setup / Preferences
Purpose

Collect only the minimum needed to personalize the prototype.

Visible content

Headline:

Set up your daily support

Field group 1 label:

When should we ask you to check in?
Radio buttons:
Morning
Midday
Evening
Choose a time

If “Choose a time”:

time picker widget

Field group 2 label:

What should the reminder feel like?
Radio buttons:
Gentle
Practical
Warm
Minimal

Field group 3 label:

What do you want most from this app?
Checkboxes, choose up to 2:
Remember to do the process
Learn the seven steps
Feel calmer
Notice patterns
Build a lasting habit

Privacy callout:

This prototype is designed to avoid collecting personally identifying information wherever possible.

Optional research section:
Headline:

Help improve the method
Toggle label:
Share anonymous usage data for research
Helper text:
Off by default. No name or contact details required.

Primary button:

Finish setup

Text link:

Review privacy choices
Widgets
radio groups
time picker
checkboxes
toggle
primary button
link
Interaction
Finish setup → Screen 6 Home
Review privacy choices → Screen 14 Settings > Privacy section
Source basis

Custom reminders, anonymized opt-in research, and adaptability to the user are directly described in the book.

SCREEN 5 — Video Intro
Purpose

Use Simone’s appeal and comforting presence to teach and reinforce.

Visible content

Headline:

Watch Simone explain the method

Video player card:

thumbnail
play button
duration
title: The C.H.E.C.K.-I.N. Method in 2 minutes

Supporting text:

A short introduction in Simone’s own voice.
Watch this whenever you want a reminder of how the method works.

Buttons below video:

Continue
Watch later

Optional secondary section:
Headline:

What you’ll learn
Bullets:
What the seven steps mean
How to use the process in real life
How to begin without pressure
Widgets
embedded video player
2 buttons
Interaction
Continue → Screen 4 if first time, otherwise Screen 6 Home
Watch later → same destination without playing
Product decision

The book does not specifically require video, but this is one of your strongest prototype decisions and should be treated as core.

SCREEN 6 — Home
Purpose

Make the next action obvious and show light accountability.

Visible content

Top greeting:

Welcome back

Main card headline:

Have you checked in lately?

Main card body:

You can start a guided check-in, or simply log that you already did one.

Primary button:

Start check-in

Secondary button:

Log that I did it

Tertiary text link:

Watch Simone explain it

Second card headline:

Today’s contentment
If not answered yet:
Not answered yet
Button:
Add today’s contentment
If answered:
Today: 4 / 5
Button:
Update

Third card headline:

Last time you did the process
If unknown:
Not logged yet
Button:
Add
If known:
Example text: Today at 2:15 PM
Button:
Edit

Fourth card headline:

Recent activity
Mini calendar strip for last 7 days with simple dots:
filled dot = did a check-in
hollow dot = no check-in logged
small heart or color mark = contentment recorded

Footer card headline:

Need a refresher?
Button:
Open the 7-step guide
Widgets
buttons
mini calendar strip
status cards
Interaction
Start check-in → Screen 8
Log that I did it → Screen 7
Add today’s contentment / Update → Screen 7
Add / Edit last time → Screen 7
Watch Simone explain it → Screen 5
Open the 7-step guide → Screen 9
SCREEN 7 — Daily Reminder / Daily Check-In Prompt
Purpose

This is the once-per-day accountability screen you requested.

Trigger
opens when user taps the daily reminder
can also be opened manually from Home
Visible content

Headline:

Daily check-in

Instruction text:

Take a moment to notice where things stand today.

Question 1 label:

Have you done the process lately?
Radio buttons:
Yes, just now
Yes, earlier today
Yes, yesterday
Yes, more than one day ago
Not yet
I’m not sure

If “Yes, more than one day ago”:
Field label:

When was the last time?
Widgets:
date picker
optional time picker

If “Yes, earlier today”:
Optional:

time picker with label What time was that?

Question 2 label:

How content do you feel overall right now?
Scale widget:
1 to 5 segmented control

Labels under scale:

1 Very low
2 Low
3 Mixed
4 Good
5 Deeply content

Question 3 label:

Optional: one word for today
Text input placeholder:
e.g. steady, scattered, hopeful

Question 4 label:

Optional: anything you want to remember about today?
Multiline text area placeholder:
Short note

Primary button:

Save today’s check-in

Secondary button:

Start a guided check-in now

Text link:

Skip for now
Save behavior

If user selects a “Yes” option, save a log entry and contentment entry.

If user selects “Not yet,” save contentment only, and optionally no check-in log.

Why this matters

This screen implements exactly the change you requested: the reminder also asks contentment and asks when the user last did the process.

SCREEN 8 — Start Check-In
Purpose

Let the user choose how deep they want to go.

Visible content

Headline:

Ready to check in?

Body text:

Choose the version that fits this moment.

Option card 1:
Title:

Full guided check-in
Text:
Move through all seven steps
Button:
Start full check-in

Option card 2:
Title:

Quick reset
Text:
A shorter version for when time is tight
Button:
Start quick reset

Option card 3:
Title:

Log only
Text:
If you already did the process, record it now
Button:
Log it

Footer text:

No pressure. A small pause still counts.
Widgets
3 option cards
3 buttons
Interaction
Start full check-in → Screen 9
Start quick reset → Screen 17
Log it → Screen 7 with “Yes, just now” preselected
Source basis

The book clearly supports instant check-ins and the 2-minute rule, so fast entry matters.

SCREEN 9 — Seven-Step Carousel Overview
Purpose

Swipeable overview before stepping into the guided flow.

Visible content

Headline:

The 7 steps

Intro text:

You can move through these quickly or take your time.
Each step is an invitation, not a demand.

Seven swipeable cards:

Card 1:

Close
Exit. Lock. Arrive.
Create a protected space to reset.

Card 2:

Home
Enter. Breathe. Settle.
Let your breath bring you back.

Card 3:

Eliminate
Tense. Release. Clear.
Let go of what does not need to be carried right now.

Card 4:

Create
Imagine. Build. Fill.
Choose what you want to invite in.

Card 5:

Kindness
See. Connect. Soften.
Meet yourself without judgment.

Card 6:

Insight
Listen. Reflect. Shift.
Notice what becomes clear.

Card 7:

New
Commit. Move. Act.
Take one small next step.

Button:

Begin guided check-in

Text link:

Watch Simone explain these steps
Source basis

These step titles and summaries come directly from the manuscript.

5. Exact guided flow screens
SCREEN 10 — Guided Step 1: Close

Headline:

Close

Subheadline:

Exit. Lock. Arrive.

Body text:

Create a protected space to reset.
Close the door if you can. If you can’t, imagine a clear boundary around this moment.

Micro-action prompt:

Take one slow breath. Let the world wait.

Optional button:

Play Simone’s voice for this step
Disabled in prototype if audio not yet available

Bottom buttons:

Back
Next
Source basis

This wording is based on the manuscript’s “Close the door and lock the busy world out,” “Take a breath. Let the world wait,” and boundary language.

SCREEN 11 — Guided Step 2: Home

Headline:

Home

Subheadline:

Enter. Breathe. Settle.

Body text:

Feel your feet on the ground.
Take a slow breath into your belly.
Let your out-breath soften your shoulders.

Optional prompt:

If it helps, notice a scent or imagine one that feels safe and familiar.

Bottom buttons:

Back
Next
Source basis

This follows the manuscript’s breath, arrival, and scent language.

SCREEN 12 — Guided Step 3: Eliminate

Headline:

Eliminate

Subheadline:

Tense. Release. Clear.

Body text:

Notice where you are holding tension.
Tense one area gently for a few seconds.
Then release and feel the difference.

Optional prompt:

You might silently think: “I am” on the inhale and “Free” on the exhale.

Bottom buttons:

Back
Next
Source basis

This is drawn from the manuscript’s progressive muscle relaxation and release instructions.

SCREEN 13 — Guided Step 4: Create

Headline:

Create

Subheadline:

Imagine. Build. Fill.

Body text:

Now that space has opened, choose what you want to invite in.
Peace? Strength? Softness? Confidence?
Picture a place or feeling that helps your body remember safety.

Field label:

What are you inviting in right now?
Choice chips:
Calm
Confidence
Softness
Energy
Focus
Other

If Other:

short text input

Bottom buttons:

Back
Next
Source basis

This matches the manuscript’s “What do you invite in?” and guided imagery/happy place language.

SCREEN 14 — Guided Step 5: Kindness

Headline:

Kindness

Subheadline:

See. Connect. Soften.

Body text:

Acknowledge yourself without judgment.
If it feels okay, place a hand on your heart or gently stroke your arms.
You do not need to fix anything right now.

Optional affirmation choices:

I see you
I am here for you
I’ve got you
You are enough
Skip affirmations

Bottom buttons:

Back
Next
Source basis

This follows the manuscript’s mirror check-in and self-kindness phrases.

SCREEN 15 — Guided Step 6: Insight

Headline:

Insight

Subheadline:

Listen. Reflect. Shift.

Body text:

Pause and notice what becomes clearer when you stop pushing.
Try asking: “What might I not be seeing?”
Stay curious, not harsh.

Optional field:
Label:

Optional insight
Placeholder:
One sentence is enough

Bottom buttons:

Back
Next
Source basis

This aligns with the manuscript’s curiosity and “How can I see this differently?” language.

SCREEN 16 — Guided Step 7: New

Headline:

New

Subheadline:

Commit. Move. Act.

Body text:

Choose one tiny action that matches the person you want to be in the next moment.

Field label:

My next small action
Choice chips:
Drink water
Soften my shoulders
Walk more slowly
Speak more kindly
Take one deep breath
Write my own

If Write my own:

short text input

Bottom buttons:

Back
Finish check-in
Source basis

This reflects the book’s 2-minute rule, one tiny action, and “Who am I choosing to be?” framing.

SCREEN 17 — Quick Reset
Purpose

Short version for real life.

Visible content

Headline:

Quick reset

Body text:

This version is for tight moments.
Pause. Breathe. Release one thing. Choose one thing. Move forward.

Five step mini-list:

1. Pause
2. Breathe
3. Release
4. Choose
5. Go

Primary button:

Start 60-second timer

Secondary button:

Log that I did a quick reset
Timer state

After tapping timer:

circular timer animation
text changes to:
Breathe
Release
Choose
Begin again

End of timer button:

Done

After Done:

go to Screen 18
Source basis

This is a product adaptation of the “instant check-in” and “2-minute rule” idea.

SCREEN 18 — After Check-In Reflection
Purpose

Capture simple data without making it feel like homework.

Visible content

Headline:

How do you feel now?

Question 1:

Stress
Scale:
Lower / Same / Higher

Question 2:

Focus
Scale:
Lower / Same / Higher

Question 3:

Mood
Scale:
Lower / Same / Higher

Question 4:

Contentment right now
Scale 1–5:
1 Very low
2 Low
3 Mixed
4 Good
5 Deeply content

Optional field:

One word
Placeholder:
e.g. calmer

Optional field:

Short note
Placeholder:
Anything worth remembering?

Primary button:

Save

Secondary button:

Skip

Helper text:

Saved privately on this device
Source basis

Tracking stress, focus, creativity, and mood over time is explicit in the manuscript; contentment is your added requirement.

SCREEN 19 — Completion Screen
Purpose

Finish with warmth and a next step.

Visible content

Headline:

Well done

Body text:

That moment counts.
You can always begin again later.

Buttons:

Go to Home
View Calendar
Watch Simone explain the method

Optional quote area:

No pressure. Just return.
6. Calendar and history
SCREEN 20 — Calendar
Purpose

Give visual accountability without shame.

Visible content

Headline:

Calendar

Month selector:

left arrow / current month / right arrow

Legend:

● Check-in logged
♥ Contentment recorded
◎ Both

Calendar cells:
Each day can show:

no mark
check-in dot
contentment heart
combined marker

When user taps a day, open day detail drawer:

Drawer title:

[Day, Month Date]

Possible fields:

Check-in status: Done / Not logged
Type: Full / Quick / Logged only
Time: 2:15 PM
Contentment: 4 / 5
Note: [short note]
Buttons:
Edit
Delete entry

Top-right toggle:

Month view
Trend view
Empty state text
Your history will appear here as you go.
Tone rule

Do not show missed streaks. Do not use red shame states.

SCREEN 21 — Trend View
Purpose

Simple graph for contentment and consistency.

Visible content

Headline:

Trends

Toggle buttons:

Contentment
Check-ins

For Contentment:
simple line chart labeled:

x-axis = dates
y-axis = 1 to 5

For Check-ins:
simple bar chart:

number of check-ins per day

Below chart:
Headline:

What you may be noticing
Auto-generated simple text, example:
You have logged 4 check-ins this week.
Your average contentment this week is 3.8.
Product rule

Keep interpretation light. No fake AI therapy voice.

7. Learn section
SCREEN 22 — Learn
Purpose

Central teaching hub.

Visible content

Headline:

Learn

Section 1 title:

Watch Simone
Card:
The C.H.E.C.K.-I.N. Method in 2 minutes
Button:
Play video

Section 2 title:

The 7-step guide
Button:
Open the guide

Section 3 title:

Why regular practice helps
Five cards:
Build the habit gently
Use moments you already have
Track patterns over time
Return without guilt
Small shifts add up

Section 4 title:

When to use it
Chips:
Bathroom breaks
Before a meeting
After stress
When scattered
Before sleep
Any natural pause
Source basis

The book explicitly says the method should spread beyond the bathroom and into daily life, and that it should feel natural rather than like extra work.

SCREEN 23 — Full 7-Step Guide
Purpose

Reference page outside the active check-in flow.

Visible content

Headline:

The 7-step guide

Accordion items:

Close
Home
Eliminate
Create
Kindness
Insight
New

Each accordion shows:

step title
short phrase
short paragraph
one suggested micro-action

Footer:
Button:

Start a guided check-in
8. Settings
SCREEN 24 — Settings
Purpose

Exactly what you asked for: specific settings, not vague mention of “Settings.”

Visible content

Headline:

Settings

Section 1 title:

Daily reminder
Rows:
Reminder on/off — toggle
Reminder time — time picker row
Reminder tone — choose one:
Gentle
Practical
Warm
Minimal
Open daily check-in when reminder is tapped — toggle

Section 2 title:

Logging preferences
Rows:
Ask for contentment once per day — toggle
Ask when I last did the process — toggle
Default check-in type — choose one:
Full
Quick
Ask me each time
Show quick “Log that I did it” button on Home — toggle

Section 3 title:

Video
Rows:
Show Simone video on Home — toggle
Suggest refresher video after missed days — toggle
Remember last watched position — toggle

Section 4 title:

Privacy
Rows:
Store data only on this device — informational row, no toggle in prototype
Share anonymous research data — toggle
Export my data — button
Delete all my data — button

Section 5 title:

About
Rows:
About the method — link row
About this prototype — link row
Version — informational text
Button behavior
Export my data → download JSON or CSV
Delete all my data → confirmation modal:
headline: Delete all saved data?
body: This will remove your check-ins, contentment history, and settings from this device.
buttons: Delete everything / Cancel
SCREEN 25 — Privacy Details
Purpose

Plain-language reassurance.

Visible content

Headline:

Privacy

Body text:

This prototype is designed to avoid collecting personally identifying information wherever possible.
You do not need an account to use it.
Your check-ins and notes stay on this device unless you explicitly choose otherwise.

Bulleted list:

No name required
No email required
No phone number required
No location tracking
No contact access
No photo access
No microphone access
No social sharing built in

Optional research section:
Headline:

Anonymous research sharing
Text:
If you turn this on, the goal is to share non-identifying usage patterns only.
Toggle:
Share anonymous research data

Button:

Back to settings
9. Notification text
Default push notification copy options

Use one per day only unless changed later.

Option 1:

Have you checked in lately?

Option 2:

A small pause can change the next hour.

Option 3:

No pressure. Want to check in?

Option 4:

Take two minutes to return to yourself.

When tapped:

opens Screen 7 Daily Reminder / Daily Check-In Prompt
10. Exact labels for logs and states
Check-in types
Full
Quick
Logged only
Last-time options
Just now
Earlier today
Yesterday
More than one day ago
I’m not sure
Contentment scale
1 Very low
2 Low
3 Mixed
4 Good
5 Deeply content
Stress / focus / mood options
Lower
Same
Higher
11. Questions for the author to edit directly

This is the section I would explicitly invite her to mark up.

Questions for Simone
App name
Do you want the app to be called:
C.H.E.C.K.-I.N.
The C.H.E.C.K.-I.N. App
Your Pocket-Sized Reset Button
something else?
Voice
Should the app sound more:
warm and maternal
calm and minimal
playful and energizing
grounded and premium
Video
Should the first video be:
a 2-minute overview
a 7-step walkthrough
both
Contentment
Is contentment the right word?
Or would you rather ask about:
calm
groundedness
happiness
wellbeing
inner state
Check-in wording
Should the app say:
Have you checked in lately?
Have you done the process lately?
Have you used the method lately?
Bathroom language
Should the app explicitly mention:
bathroom breaks
natural pauses
both
mostly avoid bathroom language after onboarding
Logging
Should “Log that I did it” stay exactly that?
Or should it be:
Record check-in
I already did one
Mark as done
Affirmations
Are these okay for Kindness?
I see you
I am here for you
I’ve got you
You are enough
Or do you want different phrases?
Research opt-in
Should this appear:
during setup
only in Settings
not in the prototype yet
What must be visible on Home?
choose top priorities:
Start check-in
Log that I did it
Today’s contentment
Last time I did it
Video reminder
Mini calendar

