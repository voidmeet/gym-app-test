# Gym app, test version

Open it on a phone: https://voidmeet.github.io/gym-app-test/

A test build with sample gyms and sample logins (shown on the sign-in screen). Everything is kept in the browser of the device you use.
The camera picture is processed on the phone and is not uploaded.

What comes from others:
- `vendor/`: Google MediaPipe Tasks Vision, Apache 2.0, in `vendor/LICENSE.txt`
- `vendor/picture.tflite`: the picture half of Microsoft TinyCLIP (ViT-40M/32, LAION-400M), MIT licence, in `vendor/LICENSE-picture.txt`, trained further by us on exercise pictures and packed to 41 MB
- `vendor/pose-full.task`: Google MediaPipe Pose Landmarker, full size, Apache 2.0. It takes over from the light one in `vendor/pose.json` when the phone is fast enough
- `figs/`: pictures rendered for this app in Blender, a still and a short loop for each of the 120 exercises. The body starts from the MakeHuman base mesh, which is CC0
- `fonts/`: Archivo, SIL Open Font License, in `fonts/OFL.txt`

## Languages

English, Gujarati and Hindi. The first screen asks for one, and it can be changed on the sign-in screen, under You, and under Account. The words are in `words.js`, one phrase a line: English, Hindi, Gujarati. `lang.js` puts them on the screen and picks the voice. The translations have not been checked by a native speaker yet.

Hindi and Gujarati letters are set in Anek (SIL Open Font License, `fonts/OFL-Anek.txt`).

## How it names an exercise

120 exercises. Three models run on the device: Google MediaPipe Pose finds the body, one model follows the movement over 3.2 seconds, and one looks at the picture. The movement model also reads the body in its own directions (left to right, up the spine, out of the chest, and where down is), so the same movement gives the same numbers from any side. The answers are combined in `engine.js`. For a video from the gallery the name is settled at the end, on the whole video. When it is not sure, it shows its best guesses to tap.

It was trained on real clips, on a 3D body doing all 120 exercises filmed from thousands of random sides, on public domain photos (free-exercise-db), on home exercise clips from PushUpBench (anonymousatom/pushupbench on Hugging Face, CC BY 4.0), and on real people recorded in 3D (HuMMan). Several of these sets, HuMMan and Motion-X among them, are for research only. Before the app is sold the models must be trained again without them, on the 3D body, the public domain photos and gym clips filmed with consent.

## Without a connection

`sw.js` keeps the screens on the device, and the models are kept after the first load, so the app opens and counts without a connection after the first visit.
