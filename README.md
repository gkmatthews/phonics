# Sound It Out
Phonics practice with a reading-level selector (K to grade 5). 
# Files:
`index.html` - page
`styles.css` - styling
`script.js` - lessons and activities
`sounds.js` - which audio file each tile and word part plays
`audio/` - one MP3 per sound
`words.js` holds the Blend tab word bank.
`stories.js` makes the random stories and draws their pictures.
# Replacing a sound with your own recording
Save an MP3 with the same name in `audio/` (for example `sh.mp3`). No code changes needed.
# Credits
Sounds were generated with eSpeak NG. Level order follows the Common Core State Standards (RF.K.3 to RF.5.3); see the notice in the page footer.
# Sight words
The six Dolch lists are in `DOLCH` near the activities in `script.js`.
# Recording real voices
Open `record.html` on your published site (for example `https://YOURNAME.github.io/REPO/record.html`).
The microphone needs the https:// address. Record, download the zip, unzip it, and upload the MP3 files into `audio/`.
Recordings stay in that browser until deleted. Sounds you skip keep their current audio.
Files: `record.html`, `record.js`, `record-list.js`, `lame.min.js` (lamejs, LGPL; see `lame-LICENSE.txt`).
The recording page also has voice profiles, a trimmer, and "Restore a backup". Profiles and recordings stay in one
browser on one device; download a zip to back them up or move them to another device.
To hear recordings in the lessons, pick the profile under "Sound voice" on the main page. Sounds that profile has
not recorded use the site's files. This works only on the device that holds the recordings.
