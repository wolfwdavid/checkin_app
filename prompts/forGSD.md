Build a mobile-first, attractive prototype app for the C.H.E.C.K.-I.N. method.

Product goal:
Teach the method from scratch, help users remember to do it, track whether they have done it, track a daily contentment score, show check-in and contentment history on a calendar, and prominently encourage users to watch a comforting instructional video from Simone.

Critical constraints:
- This is a private self-tracking app, not a social app.
- No account required in the prototype.
- Best efforts must be made not to capture personally identifying information.
- No name, email, phone, contacts, location, microphone, photos, or ad tracking.
- Local-first storage.
- Tone must be gentle, elegant, non-judgmental, and never streak-shaming.
- Mobile-first design, attractive enough for fundraising demos.

Core screens:
1. Welcome
2. Lightweight onboarding
3. Home dashboard
4. Daily prompt modal
5. Guided check-in start screen
6. Seven-step check-in carousel
7. Benefits of regular practice screen
8. Post-check-in reflection screen
9. Calendar/history screen
10. Learn screen with Simone video
11. Settings/privacy screen

Required features:
- Large "Start Check-In" button on Home
- Secondary "Watch Simone explain it" CTA on Home
- Daily prompt once per day asking:
  - Have you done the process lately?
  - Overall contentment right now? (1-5)
- Calendar view showing days with check-ins and daily contentment
- Trend/graphic view for contentment over time
- Guided seven-step carousel:
  1. Close
  2. Home
  3. Eliminate
  4. Create
  5. Kindness
  6. Insight
  7. New / Next
- Quick reset mode
- Post-check-in reflection that logs:
  - stress
  - focus
  - mood
  - contentment
  - optional short note
- Reminder settings
- Privacy page with plain-language reassurance
- Export and delete local data buttons if feasible

Design direction:
- soft, premium, calming, breathable
- rounded cards
- large tap targets
- minimal clutter
- subtle motion only
- avoid productivity-app harshness

Data model:
- UserPreferences
- DailyCheckIn
- DailyReflection
- AppState

Technical preference:
- React + TypeScript + Tailwind
- local storage or IndexedDB
- PWA-friendly
- no backend in v1

Success criteria:
- user can onboard in under 90 seconds
- user can start a check-in from Home in one tap
- full guided check-in takes under 3 minutes
- user can find the video in under 5 seconds
- calendar clearly shows check-ins + contentment
- no personally identifying information required

Important tone rules:
- never say “you failed”
- never say “don’t break the streak”
- use copy like “begin again”, “return”, “no pressure”, “notice”, “pause”

