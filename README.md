# Gym app, test version

Open it on a phone: https://voidmeet.github.io/gym-app-test/

A test build with sample gyms and sample logins (shown on the sign-in screen). Everything is kept in the browser of the device you use.
The camera picture is processed on the phone and is not uploaded.

What comes from others:
- `vendor/`: Google MediaPipe Tasks Vision, Apache 2.0, in `vendor/LICENSE.txt`
- `vendor/picture.tflite`: the picture half of Microsoft TinyCLIP (ViT-40M/32, LAION-400M), MIT licence, in `vendor/LICENSE-picture.txt`, packed to 41 MB
- `figs/`: pictures rendered for this app in Blender. The body starts from the MakeHuman base mesh, which is CC0
- `fonts/`: Archivo, SIL Open Font License, in `fonts/OFL.txt`

## Languages

English, Gujarati and Hindi. The first screen asks for one, and it can be changed on the sign-in screen, under You, and under Account. The words are in `words.js`, one phrase a line: English, Hindi, Gujarati. `lang.js` puts them on the screen and picks the voice. The translations have not been checked by a native speaker yet.

Hindi and Gujarati letters are set in Anek (SIL Open Font License, `fonts/OFL-Anek.txt`).

## How it names an exercise

Four models run on the device: Google MediaPipe Pose finds the body, one model reads joint angles, one follows the movement over 3.2 seconds, and one looks at the picture. Their answers are combined in `engine.js`. For a video from the gallery the name is settled at the end, on the whole video. When it is not sure, it shows its best guesses to tap. The training clips are research data, so before the app is sold the models must be trained again on gym clips filmed with consent.
