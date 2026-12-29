# റുമ്മാൻ കളികൾ — five new games for rumman-kids.pages.dev

Five small games in the same shape as the reference app the user sent: static files, no
framework, no build step, inline SVG, all teaching content in one file, gentle on mistakes,
a grown-up gate before anything grown-up.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The shell. Loads the five scripts in order, holds the toast and the grown-up dialog. |
| `style.css` | All styling. Rumman's palette (cream, deep green, maroon, gold). Phone-first. |
| `levels.js` | **All teaching content.** Letters, kalimas, mosque manners, duas, the fasting day, and the five game cards. A teacher can edit this file alone. |
| `art.js` | Every picture, as inline SVG. No image files, no downloads. |
| `audio.js` | The audio rules (see below). |
| `games.js` | The five game functions, each `fn(root, cfg, done)`. |
| `app.js` | Home, learn card, play, star screen, grown-ups page, the gate, saved stars. |
| `sw.js` | Offline cache. On first load it stores the app and all 18 clips, so the games work with no connection afterwards. |
| `audio/` | 18 recorded clips, one voice, 186 KB in total. See below. |

## The five games

1. **അക്ഷരം വരയ്ക്കാം** — trace alif, ba, ta, tha (the first four of Rumman's own letters list).
   Serves the അറബി അക്ഷരങ്ങൾ section, which until now only let a child look and listen.
2. **കലിമ ചേർക്കാം** — build കലിമ ത്വയ്യിബ and കലിമ തംജീദ് from their own pieces, in order.
   Serves കലിമകൾ, which had no game.
3. **പള്ളിയിലെ അദബ്** — sort seven mosque manners onto two sides. Serves പള്ളിയിലെ അദബ്.
4. **ഏതു ദുആ?** — a scene, three duas, pick the one for that moment. Teaches *when*, which the
   existing ദുആ ചേർക്കൽ game does not (that one teaches the wording). One round is a Qur'an
   ayah, played by the reciter.
5. **നോമ്പിന്റെ ദിവസം** — drag the sun along the day to find suhoor, fajr, iftar, isha.
   Serves നോമ്പ്, which had no game.

## Wiring it into Rumman

It is a self-contained static folder. Nothing to install, nothing to compile.

1. Put the seven files in a folder on the same site, e.g. `games/` (so `games/index.html`,
   `games/levels.js`, …). The relative paths are all inside the folder, so it works from any
   subdirectory.
2. Link to it from Rumman's കളികൾ section — one card pointing at `games/` is enough. If the
   section is built from a list in Rumman's own code, add one entry there.
3. To show a single game directly, append `#` plus the game id later if wanted; today the
   games are reached from the folder's own home screen, which is deliberate: the stars and the
   lock order only make sense together.
4. Rumman's header/footer are *not* copied in. The folder has its own minimal header and a
   "റുമ്മാൻ സൈറ്റ്" link back, which sits behind the grown-up gate. If the site has a shared
   layout, replace the header block in `app.js` (`const header = …`) with it.

## Editing content

Everything a teacher would change is in `levels.js`, in plain Malayalam and Arabic:
`QURAN`, `PHRASES`, `LETTERS`, `KALIMAS`, `ADAB`, `MOMENTS`, `FASTING`, and the `GAMES` array
(each card's title, subtitle, learn card, `teach` and `notTeach` lines for parents, and the
"try it at home" line). Game code reads these; it never holds the words itself.

## Audio rules, kept deliberately separate

- `QURAN` — always a real reciter (Mahmoud Khalil Al-Husary), streamed, never a computer voice.
  Needs the internet; says so if it fails.
- `PHRASES` — every other Arabic word, spoken by the device's own Arabic voice.
- Chimes never play over recitation.
- **Recorded clips now ship with the set.** `audio/<id>.mp3` is tried first, and the device
  voice is the fallback when a clip is missing, so nothing ever goes silent. The ids are the
  letter ids (`alif`, `ba`, `ta`, `tha`), the kalima pieces (`tayyib1`…`tayyib3`,
  `tamjeed1`…`tamjeed5`), the two whole kalimas (`tayyib-full`, `tamjeed-full`), and the four
  duas (`wake`, `eat`, `door`, `sleep`).
- **The voice in those clips is synthetic, not a person.** One voice throughout, one speed,
  levelled so no clip is louder than another (all normalised to the same loudness), 32 kbps
  mono so the whole set stays small. A human reciter would change: the natural pauses and the
  length of the madd, the qalqalah and the heavy letters (ض ظ ط), and the warmth - a person
  reads a dua to a child, a machine reads a string. Replacing the files is the only change
  needed; the file names are the contract.
- The Qur'an line in the dua game is never recorded and never synthesised. It is streamed from
  the reciter, as above. That is deliberate.

## The posture, as asked

- A wrong answer never scolds. It wobbles, plays a soft two-note chime, and says
  "ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!". A hint only appears on the second miss.
- **Nothing on any screen turns red as a reaction.** No crosses, no red outlines, no score
  going down. Colour is never the thing that says "wrong" — the wobble and the chime are.
- No faces are drawn. No animals are drawn. No music.
- Stars (3 per game: learned it, played it, did it at home) are kept in `localStorage` on the
  device. Nothing leaves the page, nothing is sent anywhere, no ads, no chat.
- The third star needs a grown-up, behind an arithmetic gate, the same as the parents page.

## Tested

Played through end to end at 390×844 (phone) and checked at 1280×900: all five games reachable
in order, all five finishable, a wrong answer in each handled gently, stars persisting across a
reload, the gate rejecting a wrong answer and accepting a right one. No console errors.

Audio and offline, checked in a browser: the letter clip and a dua clip both requested and
played from `audio/`, the service worker installed and cached all 26 files, and with the
network switched off the page reloaded and all five games were still there.
