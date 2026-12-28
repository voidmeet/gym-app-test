# Gym app, test version

Open it on a phone: https://voidmeet.github.io/gym-app-test/

A test build with sample gyms and sample logins (shown on the sign-in screen). Everything is kept in the browser of the device you use.
The camera picture is processed on the phone and is not uploaded.

What comes from others:
- `vendor/`: Google MediaPipe Tasks Vision, Apache 2.0, in `vendor/LICENSE.txt`
- `figs/`: pictures rendered for this app in Blender. The body starts from the MakeHuman base mesh, which is CC0
- `fonts/`: Archivo, SIL Open Font License, in `fonts/OFL.txt`

## Languages

English, Gujarati and Hindi. The first screen asks for one, and it can be changed on the sign-in screen, under You, and under Account. The words are in `words.js`, one phrase a line: English, Hindi, Gujarati. `lang.js` puts them on the screen and picks the voice. The translations have not been checked by a native speaker yet.

Hindi and Gujarati letters are set in Anek (SIL Open Font License, `fonts/OFL-Anek.txt`).
