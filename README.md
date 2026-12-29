# worst-website

The worst website ever made, on purpose. Inspired by r/badUIbattles.

Open `index.html` in a browser. No build step, no dependencies, no hope.

## Features

- A loading bar that reaches 130%
- A cursor that is *near* your cursor, plus six decoys. They are all middle fingers
- Popups with four X buttons, one of which works. Ignore them and they shrink, sulk in a pile, and die of loneliness
- 47 cookie toggles that toggle each other
- Kevin, a chatbot. Closing Kevin creates another Kevin
- Scrolling that sometimes goes the other way, and staggers like it has been drinking
- Dark mode (you get a flashlight)
- A sign-up form with a phone number slider in the wind, an on-screen keyboard that reshuffles after every key, and a big green SUBMIT button that resets things

### Meet Dennis

The page opens on DennisSpace, the profile of a man who does not exist.

- Three photos of Dennis (three legs, 15 fingers) riding a duck across a sea of beans
- A bio that slowly turns into the word BEANS
- A friend request you must hold for exactly 4.2 seconds
- A Top 8 you have to bribe your way into, and which votes you back out
- Mail that breeds when deleted, and instant messages with Dennis
- A colour picker with all 16,777,216 colours on one slider

### 1997 edition

- Fonts reshuffle every 18 seconds, picking ugly ones you have installed. Things Dennis wrote are in Dennis Hand, a font he drew himself
- Ransom note headings, word art, tiled backgrounds, and "animated GIFs" that are emoji
- Out-of-tune MIDI music
- A fake browser around the site, with a frame
- A guestbook, a visitor counter that counts clicks, and a webring with one site in it
- A clock that chases your cursor
- Stapley, a helpful stapler
- Somebody occasionally picks up the phone

## Things to actually do

All of it works. You earn Dennisbucks (Ð), which are worth nothing.

- **Get A Job:** count ducks, get taxed
- **Snake:** the controls rotate 90° after every apple
- **Beat Kevin:** tic-tac-toe against a chatbot who cheats once per game
- **Whack-A-Dennis:** hit Dennis, not Kevin
- **Adopt A Dennis:** feed him and he pays rent. Ask him to leave and you get two
- **Retirement Plan:** a slot machine, with slot machine odds
- **Pro Paint Studio Pro:** the brush drifts, the eraser is brown, critics will buy the result
- **Calculator:** tells you a range. The exact answer costs Ð1
- **To-Do:** finishing a task creates two more
- **Hot Furniture Near You:** a dating app for chairs
- **Pay To Suffer Less:** spend Ð to really remove Kevins, popups, cookies and fingers. Ð120 buys something special

## Can it be beaten?

Yes. Every field can be completed and there is an ending.

<details>
<summary>Spoilers</summary>

- **Username:** press Check, then press Check again on the name it gives you.
- **E-mail:** `a@b.c` is valid.
- **Password:** an odd number of characters, at least 7, with a duck, no `e`, and digits adding up to 15 or more.
- **Phone:** any number counts once locked.
- **Year:** `+100` until 1901 or 2001, then `+1`. It has a 7% chance to explode each time.
- **Country:** the Yes and No labels are swapped.
- **Captcha:** the third attempt always passes.
- **Terms:** scroll to the bottom, then *uncheck* the box within 8 seconds.
- **Submit:** the real button is the tiny pale "cancel (submits)" text next to the big green one.

</details>

## The few things it does responsibly

- Nothing you type is sent or stored anywhere, and the page makes no network requests.
- No strobing. Blinking is kept slow, and `prefers-reduced-motion` tones down the movement.
- Sound is quiet and never starts before your first click. The music pauses when you switch tabs, and the in-page store sells an off switch.
- Popups never open on top of your mouse, and shrink out of the way by themselves.
- Closing the tab works.

## Where the photos came from

Dennis is a 3D scene written entirely in a shader, `tools/dennis.frag`. To take new photos, run `npm i puppeteer-core` in `tools/`, then `node render.js 800 880 3 main out.jpg` (views: `main`, `face`, `low`). It expects Chrome in the default Windows location.
