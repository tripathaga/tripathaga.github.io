# Tripathaga: rules for every session

Read this first, then `docs/PLAN.md` for status and open questions, and `docs/SOURCES.md` before touching any fact, number, picture or sound.

**Status: the opening of the film (F1, the home page) is published and approved (owner, 2027-01-01: "its good now bro", "this vibe only"). F2, from the chariot to Haridwar, is published and approved (owner, 2027-01-01: "Man I love thissss"). F3, from Haridwar down the plain to Sita's crossing, with its corrections and the choice of yugas, is published and approved (owner, 2027-01-01: "Yes, this is the way"). The owner gave the go for the rest of the way, one stretch and one thread at a time. F4, Prayag, with the new background sound of the whole film, is published and approved (owner, 2027-01-01: "Yep, the sound looks good", "let's go in another thread"). F5, Kashi, with its three old stories made longer, is published and approved (owner, 2027-01-01: "The Kashi looks good now"). F6, Patna (the Buddha, Ashoka and the tree, the opium boats, Chhath), is published; the owner then said to go on with the short stretch after it. F7, that stretch (Jahnu's rock, the carriers of her water, the sage Padma, how her stream went east, Farakka, the edge of Bengal), is published and approved (owner, 2027-01-01: "Looks cool bro"). F8, Durga Puja, the first stretch of Bengal, is published and approved (owner, 2027-01-01: "Yes, looks cool"). F9, Kali Puja, made on the owner's word (same day: "Kalipuja bro now"), is published and approved (owner, 2027-01-01: "I like it"). F10, Chaitanya at Nabadwip, is published (2027-01-02). The same day the owner had the film up to there corrected before anything new (river order in Bengal, real changes between scenes, the river as the thread between the stories); they accepted it ("Cool Lets do that"). F11, Dakshineswar with Rani Rashmoni, Ramakrishna and Sarada Devi, is published and approved (owner, 2027-01-02: "Go broski"). F12, the river's own people (the villages she eats, the Padma in Bangladesh, the hilsa, Behula), is published and approved (owner, 2027-01-02: "Looks good though"). The same day the owner had a critic look at the whole film and then gave the go to apply the critique "one whole pass": sound first, then acting, memory, Bengal, Haridwar to Patna. That pass is published and approved (owner, 2027-01-02: "Cool, looks good"). See "C3 record" in `docs/PLAN.md`. C4 (words in parts, three scenes) and F13, the hard history of the Hooghly (Plassey, the European towns, the widows and Rammohun Roy, the ships of workers), were made on the owner's go (same day: "Cool do this whole in a thread then") and are published; the owner has not judged them yet. The film is the whole site.** The owner wants Bengal as it is lived: Durga Puja, Kali Puja, Sri Ramakrishna, Bengal's own stories (2027-01-01; see "Bengal in the film" in `docs/PLAN.md`). The older journey over the measured land (M1) was removed that day on the owner's word. It can be read at commit `2319337`, with its five records, its land files and the photo of Gomukh. What comes next is in `docs/PLAN.md`.

## What it is

A free public website: a journey down Ganga through the places and times of Bharata. Tripathaga is her own name, "she who goes by three paths" (Valmiki Ramayana, Bala Kanda 44.6). The site follows the three: above, on earth, below.

It tells **her life, and our life around her** (owner, 2026-12-29): what happened to her, and what people have lived, believed, built, sung and suffered along her as she flows. No single person or event is its centre.

It is **a film that the visitor's finger moves** (owner, 2026-12-29: "a whole ass movie", "the user to be the one playing the movie"). The stories are seen, not read. See "The film" in `docs/PLAN.md`. It is a journey, not a map with cards. One finger moves the visitor down the river, and she carries them. It is the sister of [Khagola](https://github.com/khagola-sky/khagola-sky.github.io), the owner's sky site: same care, its own look. Khagola may be read and copied from. Never change it from this project.

## How to work

- One thread and one milestone at a time. Stop after each one, and start the next only on the owner's OK.
- Work on a sub-branch, finish and check it there, then merge it to `main` and push. No pull requests. Never force-push.
- Pushing to `main` publishes the site and there is no review after it, so everything in "Definition of done" that applies must pass before the merge.
- If something is unclear, ask, and give a recommended default with each question.
- When a milestone is merged, update its status in `docs/PLAN.md`. There and in the report, list separately what was **verified** (and how) and what was **not verified**.
- No hype in the site, the docs or commit messages. No invented verses, dates, numbers or sources.
- The owner is not a programmer or an astronomer. Say in plain words what changed and what they should look at.

## The one rule about content

Everything is one kind of record: what happened, where, when, and what supports it. Rivers, tirthas, epics, lilas, festivals and history are all records.

1. **Records, not code.** Adding a scripture, a saint or a town means adding records. If a record needs new code, the record format is wrong: fix the format for all of them, or ask.
2. **Does she matter to it?** "What happened to Ganga, on her, or because of her?" If she could be removed and nothing changes, leave it out. Read it generously: the everyday life that exists because she flows there belongs, as well as the great events. Each record says in one sentence why it would not be the same without her.
3. **Four kinds, always marked** by a word and a shape, never by colour alone:
   - **Shastra**: the text says so.
   - **Tradition**: handed down.
   - **History**: supported by documents.
   - **Computed**: worked out by our engine.
4. **The kind belongs to each claim, not to the whole record.** The text may tell the event (Shastra) while only tradition ties it to a present-day town (Tradition). Say both.
5. Nobody is ranked. Where sources differ, show the difference and do not choose for the visitor.
6. Tell colonial history plainly: who did what to whom, without slogans and without softening. The same goes for what Indian rulers, landlords, priests and governments did, and for her condition today.
7. The texts' world and the measured world are never blended. Passing from one to the other is always shown.
8. If a scene shows more than its source says, its card says which part is ours.

## Time

- **Before Kali:** the order the texts give. Never a year.
- **Kali yuga to today:** real years. Say once, without arguing, that historians date the war differently.
- **Ahead:** computed by the engine, for a named place.
- "See the sky of that day" is offered only where a document gives the day. The record check decides this from the kind and the precision of the date, so nobody can switch it on by hand.
- Never print a computed Kumbh, or any computed festival, as an official date. Say who announces the official one.
- On festival times: "For vrata and puja, follow your own panjika."

## Reading, in three depths, only on tap

1. One line in the scene.
2. A tap: the story in short, as told to a friend.
3. Another tap: the verse or document, its exact reference, where sources differ, and what is not known.

No panel opens by itself. Closing returns the visitor exactly where they were: same place on the river, same view, same moment.

## Sources and rights

- Our own words plus the exact reference. The Sanskrit or Bengali verse may be shown. Say which edition the numbering follows, because editions differ.
- Copyrighted translations, the BBT's among them, may be read and linked. Never copy a sentence.
- Quote only what is free to quote, and record why it is in `docs/SOURCES.md`.
- A lead is not a source. A record goes on the site only when its status in `docs/SOURCES.md` is **Verified**.
- Change a fact in `docs/SOURCES.md` first, then in the record.

## Pictures and sound

- Only where they show what words cannot. The journey is complete without any of them.
- We host every file. Each has its maker, licence, source page and date read in `docs/SOURCES.md`, and its credit on the site. If the licence is unclear, leave it out.
- Real photos and clips carry place, date and maker on screen. Drawn scenes are in our own style. Never let a drawn or AI-made picture pass for a photo.
- Sound is off until tapped. While anything can sound, one mute button is in view.
- Nothing loads until it is needed.

## Khagola's code

- Not taken yet: nothing so far needs it. When a milestone needs it, the sky and panjika code is copied from Khagola into `src/khagola/`, at a recorded commit, by a script. **Never edit a file there.** A test compares each file with its recorded hash and fails if one was changed.
- A fault in it is fixed in Khagola first, by its own thread, and then taken over here.
- What only this site needs (the Ganga festivals, the Kumbh) lives outside that folder.
- Surya Siddhanta by default, with the switch to Drik Siddhanta. The choice lasts until changed or the page is left. Every new computed text must be true by both.

## Stack

- TypeScript, Vite and WebGL 1 through our own small painter (`src/film/painter.ts`). A static site on GitHub Pages. No backend, no accounts.
- `npm run check` (types, lint, unit tests and records), `npm run test:ui` (builds, then browser tests of the built site). The workflow runs both and publishes `dist/`.
- The film: `src/film/`. `shots.ts` is the whole film as a function of the second it is at, `fall.ts` its fall through the sky in depth, `jahnu.ts` (Jahnu, and the hands that lift her), `ride.ts` (gorge, Devprayag, plain) and `ghat.ts` (Haridwar) the way after the chariot, `plain.ts` (the lamp, and the wide river), `shantanu.ts`, `hastina.ts` (Hastinapura) and `sita.ts` the way down the plain, `prayag.ts` (the two waters, the forest, the flight home) and `sand.ts` (Harsha, the tents, the bath at dawn) Prayag, `kashi.ts` (the ghats this morning and tonight), `kashi-before.ts` (how the three old stories begin) and `kashi-then.ts` (Harishchandra, Kabir, the poet) Kashi, `patna.ts` (the way there, and Chhath) and `patna-then.ts` (the Buddha, Ashoka, the opium) Patna, `parting.ts` all from Jahnu's rock to the edge of Bengal, `puja.ts` (autumn, and Durga Puja today) and `puja-then.ts` (the two sisters, King Suratha, 1803) Durga Puja, `kali.ts` (the night of the new Moon today) and `kali-then.ts` (Kali, her first image, Ramprasad) Kali Puja, `dakshineswar.ts` (the temple and Belur today) and `dakshineswar-then.ts` (Rashmoni, Ramakrishna, Tota Puri, Sarada, the steamer, the urn) Dakshineswar, `padma.ts` (the lost village, the Padma, the quarrel, Rabindranath, the hilsa) and `behula.ts` (Tribeni, Behula) the river's own people, `plassey.ts` (1757), `towns.ts` (the Europeans), `rammohun.ts` (the widows) and `ships.ts` (the workers, and the lake in Mauritius) the hard history of the Hooghly, `nadia.ts` (the two waters, and Nabadwip and Halisahar today) and `nadia-then.ts` (Advaita, the eclipse, the boy, the scholar, the robbers, how he leaves) Chaitanya, `spoken.ts` the lines that come by themselves, `later.ts` what comes as a file of its own after the beginning is painted (from King Shantanu on: new stretches go there, so that the start stays light), `length.ts` how long it all is and where the parts put in between begin (`NEW`; with `moved` in `shots.ts` the scenes keep the seconds they were written in), `times.ts` the places that have several times, the yugas that can be chosen there, and where the film goes to another time by itself, `days.ts` the days and nights that fly by meanwhile, `things.ts` and `touch.ts` what answers a finger (each thing's words are in its record, under `things`), `plates.ts`, `plates2.ts`, `plates3.ts`, `plates4.ts`, `plates5.ts`, `plates6.ts`, `plates7.ts`, `plates8.ts`, `plates9.ts`, `plates10.ts`, `plates11.ts`, `plates12.ts` and `plates13.ts` paint the drawings on the phone, `act.ts` (the jointed figure: limbs, poses, `play`, `walks`), `cast.ts` (who plays whom: every person of the film, and the crowds), `harishchandra.ts` (his story, the bar for the others), `beasts.ts` (elephant, crocodile, lion), `troupe.ts` (shadows on the ground), `fore.ts` (the near dark edge of a picture, and `frame`, the way of the camera), `needs.ts` (when each drawing is seen; made by `scripts/needs.mjs`, never by hand: run it after a scene was changed), `pace.ts` (sharpness goes down when a phone is slow and comes back), `bookmark.ts` (where the visitor stopped), `painter.ts` and `shaders.ts` show them, `reel.ts` and `hands.ts` move it. Its moments are records in `records/opening/`. Today is home: the film comes to a place today, goes back to its old stories, and returns to today. A record with `age` begins one time of a place and can be chosen with one tap: time runs there by itself, the story plays from its beginning, and the film comes back to today (owner, 2027-01-01). Time is never dragged by hand. Which yuga a story belongs to must be read in a text first. Today is in Kali yuga too, and every label says so (owner, same day). `awake.ts` keeps the screen from going dark. No cuts, no picture files, at most one line of words at a time. Scenes never fade into each other (owner, 2027-01-02: "the transitions lost their beauty and became fade outs"). **The river is the thread** (owner, same day: "We are following the river, and then suddenly we are not"): a story opens from a spot on her bank, and when it ends the visitor is back on her and goes on to the next. That is `via` in `WAY` in `shots.ts`. Inside a story `how` says what becomes what: a ring that opens on a thing, `along` the bank, the `sun` going round over the same ground, a tree that `pass`es, ripples, `up` or `down`. A scene without either is left through her: she rises over the eye. That is only for where her water is the story, and rare, or it gets repetitive. **Never lay water into a scene that has none** (owner, same day, on the tents: "It's looking like you're flooding it"). Judge each scene and each change by its own story, never one means for all. No deity is cut by the sun's hand, opened by a ring or broken in ripples. Hands lift them only where somebody in the story really takes her water, and the source or living custom says so. No reason, no hands. No computed sky. The film follows the river down: a new stretch goes where its place lies on her, not at the end. Lines are about ten words, in both languages. Words come by themselves, never only on a touch (owner, 2027-01-01: "They should be guided"): each moment's name, its line (`said`) and its further `lines`. An old story begins at its beginning and gets 50 to 75 seconds, never 20 (owner, same day: "The stories feel rushed"). The visitor may know none of the stories (owner, same day: "This site doesn't know what the users know"): the lines say who this is, why it happens, and when much time has passed. It is for a child and for a scholar alike (owner, same day): a name or an old word is explained in a few plain words where it first stands, and the verse is there for who wants it. **Three sets of rules for the film, see "How she sounds, how people act, how it is framed" below.** `sound.ts` is only the switch; all that sounds is in `voices.ts`, which loads at the first tap of the bell. Every voice there comes and goes with its picture, what happens in the picture sounds at that second (`BLOWS`), and each part of the film has its own music (`MOODS`), a melody of its own (`tune`) where it can have one. Real recordings are welcome, with credit, when they are of her and of that place (owner, 2027-01-02: "Use recordings if cool no issues"). Each plays once where its picture is and never loops, and none has talk that can be made out (2027-01-01: the one of Rishikesh had talk in it, repeating). `score.ts` holds her theme, the songs, the drums, the silences and where the recordings (`takes/`) play.
- Screenshots: a card that is wholly opaque over the river made Chromium's software drawing lose the picture. Keep it slightly clear.
- Records are data files checked against one schema by a test.
- Every text the visitor sees goes through one translation function and has its Bengali, written as people in West Bengal speak, not word for word. A test fails without it. English at `/`, Bengali at `/bn/`. `/river/` and `/bn/river/` only lead old links to the film.

## How she sounds, how people act, how it is framed

Written after the critique of 2027-01-02. They hold for every new stretch.

**Sound** (`score.ts`, `voices.ts`)

- What the picture shows leads. Where drums are played, the drums are the loudest thing, and music gives way. Check loudness through the model of a phone's loudspeaker, which has nothing below about 200 Hz.
- Each place sounds like itself: its crowd, oars, bells, loom, rain. A tune laid over everything is not a place.
- Ganga has one theme of her own. It comes only where the story is hers, whole, and changed as the moment needs it. Whoever sings in the picture has a song of their own.
- At the height of a story there is silence (`HUSH`): only fire, water or wind. Two to four seconds. It must lie on the second of the gesture: when a gesture is moved, move the hush and the `BLOWS` with it.
- Recordings: real, credited, licence written down, each once, never looped, no talk that can be made out.

**Acting** (`act.ts`, `cast.ts`)

- The test: hide the words, and a stranger can still tell who suffers, who gives and who leaves.
- At most two people act at a time. The others stand, breathe and look at them.
- Stillness, then one act, then time to feel it. Weight shows: what is heavy bends the back, a fall goes through the knees, grief goes into the neck first.
- People face each other, and hands arrive: what is given passes from hand to hand and is not simply somewhere else.
- Nobody is pasted in. Whoever does something is a figure that bends (`role`, `stage`), not a still drawing that slides. Crowds are baked figures (`extra`).
- Gods hardly move. Kali, and the images of Kali and Durga, keep their form and look at us. A goddess who takes part in a story as a person (Ganga, Uma, Manasa) may act as one.
- Only gestures that the source allows. What is ours stands in the record under `ours`, in both languages.

**Framing** (`fore.ts`)

- Each old story has one picture from afar, one close to a face or a pair of hands, and one from an unusual side. The camera goes between them without a cut (`frame`), and nobody's face is cut off while they act.
- Two scenes after one another never have the same horizon and the same size of people.
- The lower third holds something near and dark (`edge`): grass, steps, a prow, people seen from behind. It leaves the line of words quiet. Broad enough to be read as a thing, or not at all: a thin strip at the side looks like a fault.
- The camera leaves a god before a ring closes on the scene.

## Privacy (hard requirements)

1. No analytics, trackers, cookies, remote fonts or requests to any other site. Links to sources open only on a tap.
2. **The site never asks for location, camera, microphone or motion.** Every sky is that of a place on the river. If the owner ever wants location, Khagola's rules for it apply in full.
3. Nothing the visitor does is sent. One thing is kept, on their own device only: the place in the film where they stopped (`tripathaga-place`, `src/film/bookmark.ts`; owner, 2027-01-02: a bookmark "should be there"). The privacy note says so, and it can be forgotten with one tap. The film never jumps there by itself: it offers it at the title. The place on the river may stand in the address after `#`, so that it can be shared, but only when the visitor taps Share.
4. A strict Content-Security-Policy in the page: files from this site only, no inline scripts or styles, no `data:` addresses. Code may fetch records and sound from this site only. Test on the built site.
5. The privacy note says that GitHub, as host, can see visitors' IP addresses.
6. Automated tests prove 1 to 4.

## Mobile, equal to laptop

- Design at 360 px wide first. Everything works with one thumb. No hover-only features. Touch targets at least 44 px. Respect safe areas, dvh units and both orientations. No horizontal scroll.
- Target phone: Samsung Galaxy F16 in Chrome (MediaTek Dimensity 6300, Mali-G57 MC2, 1080x2340). The laptops have only integrated graphics. Aim for 30 frames a second or better.
- Draw only when something moves. Stop when the tab is hidden. Cap the pixel ratio at 2.
- Everything also works by keyboard and is readable by a screen reader. A plain list of all places and records serves visitors without WebGL.
- The film always moves, also when the device asks for less movement (owner, 2027-01-01: "The pictures should move"). Such a device gets one line at the title about battery saver, and a button for still pictures.
- Judge the film by watching it move, in a strip of frames from the built site, never by single pictures alone.
- Every change to the look needs screenshots at 360x800, 800x360 and 1440x900. Emulation is not a phone: say so, and give the owner a short checklist for theirs.
- Keep within the download sizes in `docs/PLAN.md`. A test holds the limit for the first screen.

## Definition of done

Type check, lint, unit tests, record check, production build, browser tests and mobile screenshots all pass; every new record, picture and sound is Verified in `docs/SOURCES.md`; `docs/PLAN.md` is updated; and the report says plainly what remains unproven.
