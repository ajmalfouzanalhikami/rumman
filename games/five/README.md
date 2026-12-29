# റുമ്മാൻ കളികൾ — five new games for rumman-kids.pages.dev

Five small games in the same shape as the reference app the user sent: static files, no
framework, no build step, inline SVG, all teaching content in one file, gentle on mistakes,
a grown-up gate before anything grown-up.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The shell. Loads the five scripts in order, holds the toast and the grown-up dialog. |
| `style.css` | All styling. Rumman's palette (cream, deep green, maroon, gold). Phone-first. |
| `levels.js` | **All teaching content.** Letters, kalimas, mosque manners, duas, the fasting day, and the fifteen game cards, each with its source line. A teacher can edit this file alone. |
| `art.js` | Every picture, as inline SVG. No image files, no downloads. |
| `audio.js` | The audio rules (see below). |
| `games.js` | The five game functions, each `fn(root, cfg, done)`. |
| `app.js` | Home, learn card, play, star screen, grown-ups page, the gate, saved stars. |
| `build.sh` | Stamps `sw.js` with a hash of the files. Run it before every publish. |
| `sw.js` | Offline cache. On first load it stores the app, the three fonts and all 18 clips, so the games work with no connection afterwards. |
| `audio/` | 18 recorded clips, one voice, 186 KB in total. See below. |
| `fonts/` | Three font files, 244 KB in total: Amiri (Arabic, subset) and Manjari 400/700 (Malayalam). Bundled, so nothing loads from Google. See below. |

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

### Second set (6-10)

6. **വുദൂ ക്രമം** — the seven steps dragged into order.
7. **നമസ്കാരം** — the order of the prayer, then the fard rak'ah count of each of the five.
8. **അറബി അക്കങ്ങൾ** — ١ to ١٠, match the numeral to the count of dots.
9. **ഹിജ്റ മാസങ്ങൾ** — the twelve in order, one after another.
10. **ആഴ്ചയിലെ ദിവസങ്ങൾ** — the seven Arabic day names in order.

Every religious fact in these five is written with its source in `levels.js`, next to the
content, and the same line shows on the parents page under each game:

| Fact | Source |
| --- | --- |
| Wudu order | Sahih al-Bukhari 159 (Uthman's wudu), Sahih Muslim 226, Bulugh al-Maram 33 |
| Wudu fard parts | Qur'an 5:6 (face, arms to the elbows, wipe the head, feet to the ankles) |
| Rak'ah counts 2/4/4/3/4 | Consensus of the four schools; Bukhari 350 and 3935, Muslim 685 and 687, Ibn Hazm's Maratib al-Ijma' |
| Twelve months | Qur'an 9:36 |
| Numerals and weekday names | Language, no ruling involved |

Points the schools differ on are left out rather than decided here: wiping the ears, the
bismillah, the wording of the intention, and the sunnah rak'ahs.

### Third set (11-15)

11. **ഇസ്‌ലാമിന്റെ അഞ്ചു തൂണുകൾ** — pick the five out of eight; good deeds that are not pillars are rejected gently.
12. **ഈമാനിന്റെ ആറു കാര്യങ്ങൾ** — the same shape, six out of nine, with the pillars as the decoys.
13. **ചെറിയ സൂറകൾ** — the first ayah, then the name; the recitation plays from the reciter.
14. **നല്ല സ്വഭാവം** — a situation, three responses, pick the one the Prophet ﷺ taught.
15. **ദുആയുടെ നേരം** — pair each moment with its dua.

| Fact | Source |
| --- | --- |
| Five pillars | Sahih Muslim 8, the Jibril hadith: shahada, prayer, zakat, fasting Ramadan, hajj if able |
| Six of iman | The same hadith: Allah, His angels, His books, His messengers, the Last Day, His decree |
| Surah openings | Each first ayah taken from api.alquran.cloud in the Uthmani script, basmala removed because it is not part of those ayat |
| Good character | Jami' at-Tirmidhi 1956, Abu Dharr: smiling, guiding the lost, removing a stone or thorn from the road, pouring water into your brother's bucket |
| Dua moments | The duas themselves are from hadith; the clips are recorded |

Deliberately left out: Al-Fatiha as a surah-opening question, because whether the basmala is its
first ayah is disputed between the schools. The travel dua is not in the pairing game yet,
because its Arabic wording has not been checked against a source, and it will not be typed from
memory.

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

## Releasing - one command

Run `./build.sh` before every publish. It reads every file in the folder, computes a short hash of
their contents, and writes that hash into `sw.js` as `const BUILD`. The cache name is built from it,
so a changed game file means a changed cache, and a child who comes back gets the new file instead
of the one their browser saved months ago.

The trap this closes: the cache name used to be a fixed string. It only refreshed when the list of
cached files happened to change, so a corrected word in `levels.js` could sit unseen on a child's
tablet forever. The stamp makes that impossible without anyone remembering to bump it.

`sw.js` also fetches the app files from the network first and falls back to the cache, so even a
release published without running `build.sh` reaches an online visitor on their next load. Offline
play still works from the cache.

## Fonts

`fonts/amiri.woff2`, `fonts/manjari-400.woff2`, `fonts/manjari-700.woff2` are declared at the top of
`style.css` with `@font-face`. There is no Google Fonts link anywhere in the set, so the page looks
the same offline, on a school network that blocks fonts, and in the cached copy.

Amiri is what makes the harakat sit correctly. Without it the browser falls back to a Malayalam or
Latin face for Arabic, the marks collide with the letters, and the line reads as broken to anyone who
reads Arabic. Every Arabic element is set at `line-height` 1.85 to 2.5 for the same reason.

## The dua game's two blocks

The pair game (`ദുആയുടെ നേരം`) shows the four moments in one labelled block and the four duas in a
separate labelled block below, never as two columns side by side. Two columns invite reading across,
and if the shuffled column happens to line up with the fixed one, a child can win by tapping straight
down the rows. `pair()` in `games.js` reshuffles the duas until no dua sits in the same position as
its own moment.

## Tested

Played through end to end at 390×844 (phone) and checked at 1280×900: all five games reachable
in order, all five finishable, a wrong answer in each handled gently, stars persisting across a
reload, the gate rejecting a wrong answer and accepting a right one. No console errors.

Audio and offline, checked in a browser: the letter clip and a dua clip both requested and
played from `audio/`, the service worker installed and cached all 26 files, and with the
network switched off the page reloaded and all five games were still there.
