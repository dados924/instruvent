# InstruVent

A local-first browser instrument studio. Follow a lit key through a piano lesson, build a drum loop, or record a take and export it as WAV or MIDI. There is no account or external teacher service in this build.

## Try it locally

Run `python3 -m http.server 8000` here, then open `http://localhost:8000`. The app can reload offline after its first successful visit. Browser storage holds lesson completion; export important recordings before closing the tab. MIDI input depends on the browser and was not verified with hardware.

App code: [Apache License 2.0](LICENSE).
