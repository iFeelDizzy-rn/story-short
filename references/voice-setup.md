# Voice setup

Lives in `~/.story-short/voice` (about 2.1 GB): a Python 3.12 environment, plus the voice model (Kokoro-82M, Apache-2.0) and the listening model (Whisper small.en) under `hf/`. It works offline and costs nothing.

Only `Scripts/python.exe` is used. The other programs in `Scripts` still point at the folder this was copied from, so call tools as `python.exe -m pip`.

If the folder is gone, ask the user before downloading about 2 GB, then:

```powershell
python -m venv "$HOME/.story-short/voice"
& "$HOME/.story-short/voice/Scripts/python.exe" -m pip install torch --index-url https://download.pytorch.org/whl/cpu
& "$HOME/.story-short/voice/Scripts/python.exe" -m pip install -r "$HOME/.claude/skills/story-short/references/voice-requirements.txt"
```

The first run then has to fetch the models: set `$env:HF_HUB_OFFLINE = "0"` for that run only.

Other stock voices that were tried: `am_michael`, `am_puck`. To compare voices: `make_voice.py am_fenrir am_michael` (the first one becomes `voice.wav`, each is also saved as `take_<voice>.wav`). Never clone another person's voice, or one taken from a downloaded video.
