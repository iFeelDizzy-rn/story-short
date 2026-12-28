# story-short

A Claude Code skill that turns a short script into a vertical cartoon story video (1440x2560, about a minute): flat ink-outlined characters in a painted 3D world, an AI voice, original music and sound effects.

![Six frames from "Who Pulled the Plug?"](docs/preview.jpg)

## What is inside

| Folder | Content |
|---|---|
| `SKILL.md` | the steps Claude follows, from script to finished video |
| `LIBRARY.md` | index of saved characters, places, props, shot types, music moods and sounds |
| `engine/` | the project every new film starts from (three.js in Remotion, Python for sound) |
| `examples/lake/` | the first film, "Who Pulled the Plug?", with its script, sources and shots |
| `examples/eiffel/` | "The Man Who Sold the Eiffel Tower" |
| `examples/diver/` | "The Diver Under the Church" |
| `examples/pilot/` | "The Pilot Who Went the Wrong Way" |
| `examples/tower/` | "The Skyscraper with a Secret" |
| `examples/race/` | "The Worst Race Ever Run" |
| `examples/giant/` | "The Giant Who Went to Court" |
| `examples/rats/` | "The City That Paid for Rat Tails" |
| `examples/captain/` | "The Fake Captain" |
| `examples/baboon/` | "The Baboon Who Ran the Railway" |
| `examples/hotel/` | "The Hotel That Went Up" |
| `examples/jet/` | "The Jet That Ran Out of Gas" |
| `examples/fool/` | "The Luckiest Fool in America" |
| `examples/chair/` | "The Man in the Flying Lawn Chair" |
| `examples/lottery/` | "The Man Who Bought the Lottery" |
| `examples/shed/` | "The Restaurant That Wasn't There" |
| `examples/ship/` | "The Ship That Became an Island" |
| `examples/spy/` | "The Spy Who Made Everyone Up" |
| `examples/emu/` | "The War Against Birds" |
| `examples/hostage/` | "The Worst Hostage Ever" |
| `examples/cupid/` | "The Fake That Made Michelangelo" |
| `examples/gold/` | "The Gold Hidden in Plain Sight" |
| `examples/bridge/` | "The Man Who Took London Bridge Home" |
| `examples/chicken/` | "The Chicken Who Lost His Head" |
| `examples/pigeon/` | "The Pigeon Who Flew a Missile" |
| `examples/pudding/` | "The Man Who Bought Too Much Pudding" |
| `examples/sweden/` | "The Night a Country Switched Sides" |
| `examples/prank/` | "The Prank That Lasted Ten Years" |
| `examples/ghost/` | "The Army Made of Balloons" |
| `scripts/` | start a new film; save new characters and places to the library |

## Install

Needs Windows, Google Chrome, Node.js, ffmpeg and Python 3.12 (with `numpy scipy pillow`).

```powershell
git clone <this repository> "$HOME\.claude\skills\story-short"
```

The voice (Kokoro, about 2 GB, free and offline) is not in the repository. Set it up with [references/voice-setup.md](references/voice-setup.md).

## Use

In Claude Code, type `/story-short` and paste a script of 150-230 words.

## Credits

The drawing and rendering code in `engine/src/look` and `engine/scripts/short_qa.py`, and the sound code in `engine/audio`, build on [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT, see `LICENSE-cartoon-3d-short`). Voice: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0). Remotion has its own license, which can require a paid plan for companies.