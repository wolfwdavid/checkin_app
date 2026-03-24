I’m drafting this as an implementation-ready spec, not just a concept note, so it will be easy to hand to GSD and then trim back. I’m re-pulling the exact source passages first so the product choices stay faithful to your friend’s method and language.

I have enough now to turn this into a real build brief. The two strongest source-backed anchors are: the app is meant to be a gentle habit-forming “digital nudge,” not a guilt-driven tracker, and the method already includes a concrete seven-step flow plus explicit app features like reminders, quick check-ins, personal insights, a 2-minute rule, and anonymized research opt-in.

Thought for 49s

Below is a deliberately over-specified prototype spec you can hand to GSD and trim down later.

This spec is grounded in your friend’s materials, which describe the app as a personalized nudge to help the method become second nature, explicitly reject rigid streak/guilt mechanics, and explicitly call for instant check-ins, personal insights, customizable reminders, anonymized research opt-in, inclusion, and a built-in 2-minute rule. The book also defines the seven-step flow as Close, Home, Eliminate, Create, Kindness, Insight, New/Next and frames the method as a bathroom-linked ritual that should eventually work anywhere.

The PDF strongly suggests keeping the first build narrow and demoable: it is framed around a startup app prototype, revenue potential, and a handoff bounded by roughly 100 development hours or completion of specified software.

Prototype Specification: C.H.E.C.K.-I.N. Habit Companion
1. Product Summary

Build a mobile-first, attractive, calming, habit/accountability app prototype that teaches the C.H.E.C.K.-I.N. method from scratch, helps the user remember to do it regularly, tracks whether they did it, tracks a simple daily contentment score, and encourages users to rewatch a comforting instructional video from the creator.

This is not a social app, not a therapy app, and not a heavy wellness tracker. It is a private self-tracking habit companion.

2. Product Positioning

The app should feel like:

a gentle companion
a daily reset prompt
a visually pleasing personal ritual tracker
a “return to yourself” tool

It should not feel like:

Duolingo for wellness
a productivity punishment tool
a quantified-self dashboard monster
therapy or medical software
a surveillance product

The source materials are very clear that this should be a digital nudge, not a digital leash, with no streak pressure and gentle nudges, not overwhelm.

3. Primary User

A person who:

is open to using the method
may be learning it for the first time
may forget to do it
wants a little accountability
wants privacy
wants something easy and quick
may benefit from soothing video guidance
does not want to create an account for a prototype
4. Prototype Goals

The prototype must prove these four things:

A new user can understand the method quickly.
A user can perform a guided check-in in under 2–3 minutes.
A user can see whether they have been doing the method regularly.
A user can reflect on overall contentment and view it on a calendar/graphic over time.
5. Core Product Principles
Teach from scratch, but lightly.
The app should teach the seven steps clearly without overwhelming the user.
Habit first, depth second.
The first win is getting the user to return regularly.
Private by default.
No social features in this prototype.
Minimal friction.
No mandatory sign-up.
No shame mechanics.
No streak guilt, no red warning states, no “you failed” language. This is directly aligned with the source text.
Use video as comfort and re-teaching.
Your added requirement should be treated as core.
Local-first and PII-minimizing.
Best efforts should be made not to capture personally identifying information.
6. Non-Goals for This Prototype

Do not build:

community features
friends/accountability partners
leaderboards
chat/forums
therapist/coach marketplace
journaling system with long-form entries
AI chatbot
wearable integrations
ads
complex onboarding quizzes
health claims
medical diagnosis features
backend user account system unless absolutely needed later
7. Recommended Delivery Format

For speed, fundraising demos, and GSD friendliness, build this as:

a mobile-first web app or PWA
optimized for phone first
capable of being packaged later as a native app if desired
local-first storage
no login required in the prototype

This keeps scope tight and fits the “quick attractive prototype” goal.

8. Information Architecture

Top-level navigation should be extremely simple:

Home
Check-In
Calendar
Learn
Settings

Optional persistent bottom nav:

Home
Check-In
Calendar
Learn
Settings
9. Main User Flows
Flow A: Brand new user

Open app → brief welcome → optional short intro video → seven-step carousel → choose reminder time/style → land on Home

Flow B: Daily use

Open app → see “Have you checked in lately?” → tap Start Check-In → complete guided flow → log post-check-in state → return Home

Flow C: End-of-day reflection

Daily prompt appears once per day → asks:

Have you done the process lately?
Overall contentment today?
Optional one-word note

Then calendar is updated.

Flow D: Forgot the method

Open app → tap Learn → watch creator video and/or swipe through seven-step carousel

10. Screen-by-Screen Specification
Screen 1: Welcome / Landing

Purpose:

establish emotional tone
explain what this is
offer quick start

Content:

app name
short line such as: “A gentle daily companion for the C.H.E.C.K.-I.N. method.”
primary CTA: Start
secondary CTA: Watch 2-minute intro
tertiary CTA: See the 7 steps

Tone:

warm
elegant
reassuring
not hypey
Screen 2: Lightweight Onboarding

Keep this to 4–6 taps max.

Questions:

“What brings you here most?”
Feel calmer
Reset during stress
Build a better habit
Learn the method
Stay more grounded
“How would you like reminders to feel?”
Gentle
Practical
Encouraging
Barely-there
“When should we do your daily check-in?”
Morning
Midday
Evening
Custom time
“Do you want to help improve the method with anonymous research data?”
Yes
Not now

Important: this research opt-in is grounded in the source documents, but should be entirely optional and off by default unless clearly accepted.

Screen 3: Home Dashboard

Purpose:

make the next action obvious
reinforce habit gently

Elements:

greeting line
large primary button: Start Check-In
secondary button: Watch Simone explain it
today card:
“Have you checked in lately?”
status: Yes / Not yet
contentment card:
today’s contentment slider or value
mini calendar strip:
recent days with simple markers
“Last check-in” summary
reminder status summary

Example copy:

“No pressure. Just return.”
“A few minutes now can change the feel of the next hour.”
Screen 4: Daily Prompt Modal / Sheet

Triggered:

once per day at chosen time
also accessible manually from Home

Questions:

“Have you done the process lately?”
Yes, fully
Yes, briefly
Not yet
“How content do you feel overall right now?”
Use 1–5 or 1–7 scale. Recommendation: 1–5 for simplicity.
1 Very low
2 Low
3 Mixed / neutral
4 Good
5 Deeply content
Optional:
one-word state
tiny note

Rules:

if user says “not yet,” offer:
Start now
Remind me later
Skip for today

This contentment prompt is your added product decision, not something the source documents specified in detail. It fits the material well because the method emphasizes happiness/contentment as something shaped by repeated small intentional actions.

Screen 5: Guided Check-In Start

Purpose:

begin quickly
avoid clutter

Elements:

“Ready for a reset?”
estimated time: 2 minutes
option A: Full guided check-in
option B: Quick reset
option C: Silent mode

Recommendation:

Full guided = 7-step flow with short guidance
Quick reset = 30–45 second compressed version
Silent mode = user taps through without text prompts
Screen 6: Seven-Step Guided Carousel

This is core.

Each step gets its own card/screen with:

step name
one-line cue
one short explanatory paragraph
optional “why it helps”
optional micro-action
next button
progress indicator (1 of 7, 2 of 7, etc.)

Suggested structure per step:

1. CLOSE

Cue: “Exit. Lock. Arrive.”
Micro-action: “Create a boundary. Let the outside world wait.”

2. HOME

Cue: “Enter. Breathe. Settle.”
Micro-action: “Feel your breath and come back to yourself.”

3. ELIMINATE

Cue: “Tense. Release. Clear.”
Micro-action: “Let tension go. Make space.”

4. CREATE

Cue: “Imagine. Build. Fill.”
Micro-action: “Choose what you want to welcome in.”

5. KINDNESS

Cue: “See. Connect. Soften.”
Micro-action: “Meet yourself with gentleness.”

6. INSIGHT

Cue: “Listen. Reflect. Shift.”
Micro-action: “Ask what might be true or needed now.”

7. NEW / NEXT

Cue: “Commit. Move. Act.”
Micro-action: “Choose one small next step.”

These names and short formulations are directly supported by the uploaded method text.

Requirements for the carousel
swipeable and tappable
clean animations
not visually busy
works one-handed on phone
each step can optionally play short audio later, but audio is not required in the prototype
include a “benefits of regular practice” slide after the 7 steps
Screen 7: Benefits of Regular Practice

This should be part of Learn and optionally shown after the carousel.

Possible benefit cards:

easier to remember to pause
better awareness of stress shifts
stronger sense of self-connection
more regular resetting before overwhelm
clearer patterns over time
habit becoming second nature

This matches the book’s framing around small repeated resets, pattern recognition, and habit becoming automatic.

Screen 8: Post Check-In Reflection

Shown after a check-in.

Ask:

Stress now?
Focus now?
Mood now?
Contentment now?
Optional one-word note

Use extremely simple controls:

5-point faces/icons or 5-point text scale

Then show:

“Saved privately on this device”
“You can view this later in Calendar”

The source text explicitly mentions tracking stress, focus, creativity, and mood over time. You want contentment added as an extra core metric.

Recommendation:
Track:

stress
focus
mood
contentment
Skip creativity in v1 unless it still feels easy.
Screen 9: Calendar / History

This is one of your highest-priority additions.

Purpose:

give the user visual accountability
show regularity without streak shame
show daily contentment

Calendar display:

monthly view
dot or badge for days with check-ins
color intensity or icon for contentment
tap a date to see:
whether check-in was done
type: full / quick / daily prompt only
contentment score
optional note
last recorded stress/focus/mood

Additional toggle:

Month view
Trend view

Trend view:

simple line or bar chart for contentment over time
optionally overlay count of check-ins

Important:
Do not show punitive empty states like broken streaks.
Use soft language:

“Some days were fuller than others.”
“You can always begin again today.”
Screen 10: Learn

Purpose:

teach from scratch
refresh users who forget

Sections:

Watch Simone explain it
The 7-step guide
Why this works
How to use it in real life
Quick refresher
Video section

This should be prominent.

Needs:

featured video tile
thumbnail of your friend
short description like:
“A calming explanation of the method in Simone’s own voice.”
CTA: Watch now

Optional later:

Intro video
7-step walkthrough video
“Use it anywhere” video
“When you forget” video

This aligns with the source framing that the app helps people get started and return to the method until it becomes second nature.

Screen 11: Settings / Privacy

Must be simple and reassuring.

Sections:

reminders
privacy
research opt-in
export/delete data
about the method

Privacy section should plainly say:

this prototype is designed to collect as little personal data as possible
no name required
no email required
no contacts
no location
no photos
no microphone
no advertising profile
no sharing with other users
data stored locally unless the user explicitly opts into something else

Buttons:

Export my data
Delete all my data
Change reminder time
Turn research participation on/off
11. Data Model

Use a tiny, explicit schema.

UserPreferences
reminder_time
reminder_tone
intro_completed
research_opt_in
preferred_mode (full / quick / silent)
privacy_acknowledged
DailyCheckIn
id
date
timestamp
mode (full / quick / silent)
completed (true/false)
step_count_completed
stress_score
focus_score
mood_score
contentment_score
note_short
source (manual / reminder / learn)
DailyReflection
date
has_done_lately (yes_full / yes_brief / not_yet)
contentment_score
note_short
AppState
last_opened_at
total_check_ins
last_video_watched_at
streak_hidden_or_unused
12. Privacy and PII Minimization Requirements

This should be explicit for GSD.

Hard requirements
No account creation in prototype
No email collection
No name field
No phone number
No contact book access
No GPS or precise location
No photo library access
No microphone access
No background tracking
No third-party ad SDKs
No social sharing prompts by default
No cloud sync in v1 unless requested later
Best-efforts privacy architecture
local-first storage only
generate at most a random local device UUID if needed
if analytics exist at all, keep them anonymous and minimal
do not log free-text notes remotely in prototype
if research opt-in is enabled later, make it separate and explicit
Privacy copy requirement

Show a plain-language reassurance such as:
“We designed this prototype to avoid collecting personally identifying information wherever possible.”

13. Notifications / Reminder Logic

Reminder system should be soft and practical.

Daily reminder

Once per day, at the chosen time:

“Have you checked in lately?”
“A small reset can change the next hour.”
“No pressure. Want to pause for two minutes?”
“Would now be a good moment to return to yourself?”
Reminder actions
Start now
Later
Dismiss
Rules
never more than 1 push per day by default
optional second reminder only if user actively enables it
no nagging language
no “you missed yesterday” copy

This aligns with the “custom reminders that work for you, not against you” language.

14. Video Requirements

Since your friend is a major emotional asset, video should be treated as a core feature, not an afterthought.

Prototype minimum

Support:

embedded video player
one hero intro video
one step-by-step explainer video if available
Placement
welcome screen
Home screen secondary CTA
Learn screen primary section
optional nudge after 3 skipped days:
“Need a refresher? Watch Simone guide you through it.”
UX notes
make video thumbnail emotionally inviting
allow full screen
save last watched state if feasible
show short duration prominently
15. Visual Design Direction

Design keywords:

soft
grounded
elegant
breathable
warm
feminine but not exclusively feminine
premium but simple
calming, not sleepy
UI guidance
lots of whitespace
rounded cards
subtle motion
minimal color palette
avoid neon productivity look
typography should feel trustworthy and gentle
large tap targets
one obvious CTA per screen
Accessibility
large text support
strong contrast mode
motion kept subtle
readable at arm’s length
voiceover labels where practical

The source explicitly mentions inclusion and neurodiversity.

16. Tone of Voice

All copy should sound like:

inviting
non-judgmental
lightly encouraging
emotionally intelligent
not clinical
not cheesy
not guru-ish
not “crush your goals”

Good phrases:

“begin again”
“return”
“pause”
“notice”
“gently”
“no pressure”
“you can always start here”

Bad phrases:

“You failed”
“Don’t break the streak”
“Crush your day”
“Optimize yourself”
“Level up your performance” unless used very sparingly in a tailored context
17. Metrics for Prototype Success

For demo/testing, define success as:

User can complete onboarding in under 90 seconds.
User can start a check-in from Home in one tap.
User can complete a full guided check-in in under 3 minutes.
Calendar clearly shows:
whether a check-in happened
daily contentment
User can find the teaching video in under 5 seconds.
User never has to enter personally identifying information.
App never uses shame-based habit tactics.
18. Must-Have vs Should-Have vs Later
Must-Have
mobile-first interface
onboarding
Home
daily prompt
full guided seven-step carousel
quick reset option
post-check-in reflection
calendar/history
daily contentment logging
video section
reminders
privacy/settings
local storage
no account required
Should-Have
trend chart for contentment
trend chart for check-in frequency
mini recent-history strip on Home
“Watch refresher” prompts
export/delete data
research opt-in toggle
Later
audio guidance
multiple video lessons
adaptive suggestions
wearable integrations
optional account and sync
premium content
paid subscription
research portal
clinician/coaching mode
19. Suggested MVP Copy Snippets
Home empty state

“You don’t have to do this perfectly. Just begin again.”

Reminder

“Have you checked in lately?”

Video CTA

“Watch Simone guide you through it.”

Calendar empty state

“No pressure. Your history will appear here as you go.”

After check-in

“Well done. That moment counts.”

Privacy reassurance

“This prototype is designed to avoid collecting personally identifying information wherever possible.”

20. Technical Scope Recommendation for GSD
Preferred stack for speed
React
TypeScript
Tailwind
local storage or IndexedDB
PWA-ready
simple chart library if needed
no backend for v1
Folder structure
/screens
/components
/data
/hooks
/utils
/assets
/content
Content separation

All seven-step content, reminder copy, privacy copy, and benefit cards should live in editable content files so your team can tweak wording without rewriting app logic.

21. Acceptance Criteria

The prototype is complete when:

a new user can install/open it and use it without an account
they can watch an intro video
they can learn the seven steps
they can do a full check-in
they can do a quick reset
once a day the app asks whether they’ve done the process lately
the app records a daily contentment score
the calendar shows check-ins and contentment
the settings page reassures users about privacy and minimal data capture
the overall look is attractive enough for fundraising demos
22. Product Decisions I Recommend Making Now

These are my recommendations, not direct source requirements:

Use a 1–5 contentment scale
Use one push reminder per day by default
Make the prototype local-only
Do not require sign-up
Put video on the Home screen
Keep the first version focused on:
one intro video
one guided flow
one calendar
one daily prompt

That combination is much more likely to feel finished and fundable than a broader but thinner prototype.