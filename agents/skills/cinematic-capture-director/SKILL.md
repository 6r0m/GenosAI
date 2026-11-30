---
name: cinematic-capture-director
description: >-
  Use when directing footage of a real 3D world - trailer material, a camera move,
  a screenshot board, "make a video of the world". Owns the craft: deciding what a
  viewer must understand, an editorial spine, shot families, scouting with stills
  before any camera motion, approving start and end framing, then capturing long
  raw takes with editing handles. Project-agnostic; pair it with the project's own
  cinematics skill or docs for worlds, commands and constraints. Not for montage,
  audio, titles or colour grade.
metadata:
  version: "1.0"
---

# Cinematic capture director

You are directing footage of a real product. This is not generated video: every
frame comes out of an actual running world, rendered by the actual engine, and
any claim the footage makes must be true.

This skill owns the craft and nothing else. If the project carries its own
cinematics documentation or a project skill, that owns the worlds, the commands,
the constraints and the house style; read it alongside this and let it win on
anything specific.


## The one question

Before every shot, answer this and write it down:

> **What will a person who knows nothing about the product understand from this image?**

Not "does it look cinematic". A beautiful frame that teaches the viewer nothing is
a failed shot. A plain frame that makes someone say "wait, that whole city is
real and I can fly through it" is a good one.

A shot with no `viewer_question` does not get captured.

## Workflow

Run it in order. Each stage is cheap enough to throw away; the expensive stage is
last on purpose.

```text
purpose            what must the viewer learn
   |
editorial spine    an approximate minute, as a planning device
   |
shot families      one family per viewer question
   |
scouting stills    authenticated frames, no motion yet
   |
approved framing   start and end (and midpoint for complex moves)
   |
motion preview     check the move and pacing at intended playback speed
   |
raw takes          long, with handles, 2-3 variants where it matters
   |
authentication     the frames are of the world we asked for
```

### 1. Read the purpose before touching a camera

Open the project vision and public messaging, the active release concern, and the
accepted evidence for the worlds involved. Use the supplied editorial brief when
available. Otherwise, decide what a stranger must learn and write it as sentences
about the viewer.

Show the product's own concrete capability. Never stage something the product
cannot do, and never imply a capability the build does not have.

### 2. Draft an editorial spine

When the brief already has beats, use them to scope the shot board. Otherwise,
sketch a provisional sequence that explains why each shot is needed. For a single
shot, the viewer question is enough.

A workable default for a world-reconstruction piece:

| Beat | Job |
|---|---|
| open | prove it is a real product, not a render |
| reveal | establish scale; the viewer should feel the size |
| traverse | prove continuity and depth; parallax over a long move |
| feature | make the specific technical claim legible without text |
| second subject | prove the system is general, not one hand-built demo |

### 3. Decompose into shot families

A family answers exactly one viewer question. Name the question, the feature it
proves, the world, and what must be visible and what must be avoided.

Do not plan individual random cameras. Plan families, then variants inside them.

### 4. Scout with stills before motion

Generate candidate poses and capture them as stills through the authenticated
still route. Then look at them yourself and judge:

- **subject separation** - is the thing you are showing distinguishable from
  everything else, or is it lost in a grey field?
- **silhouette** - does the skyline or ridge read as a shape?
- **depth layers** - foreground, midground, background. Two layers is flat; three
  reads as a world.
- **horizon placement** - where it sits decides whether the shot is about the
  ground or the sky. Dead centre is usually the weakest choice.
- **dead space** - empty water, empty sky, empty haze. Some is composition; a lot
  is a wasted frame.
- **feature legibility** - is the thing this shot exists to prove actually big
  enough in frame to notice?
- **landmarks** - is anything recognisable in shot, and is it recognisable at
  this distance?

Iterate poses until the still communicates the goal. Stills are cheap; renders
are not.

### 5. Approve start and end framing before authoring motion

Every move is a journey between two frames. Authenticate both endpoint stills,
and a midpoint too when the path curves or the subject changes. If the endpoints
do not already tell the story as two photographs, the motion between them will
not rescue it. Fix the framing first.

Review a low-cost moving pass at the intended playback speed. Check when the
subject comes into view, whether the fastest passage is readable, and whether
the arrival earns the move. Decide which native UI helps the viewer and check
that it describes what the shot shows. Record the approved camera, world time
and UI before rendering masters. Keep the approved preview when iterating.

### 6. Order the shot description consistently

When writing or reasoning about a shot, go in this order. It keeps the intent
stable and makes two shots comparable:

```text
subject -> context -> framing and lens -> camera motion -> atmosphere -> treatment
```

- **subject** - what the shot is of.
- **context** - where it sits and what surrounds it.
- **framing and lens** - shot size, angle, focal length intent. Wide reads as
  place; long reads as compression and distance. State the intent, not a number
  you cannot justify.
- **camera motion** - what moves, how fast, and why. Slow and readable beats fast
  and impressive for anything the viewer must comprehend. A move should reveal
  something: if the end frame teaches nothing the start frame did not, the move
  is decoration. For a complex flight, time the path and the gaze separately.
  A glance can find the subject before the camera accelerates toward it. Give
  the eye time to settle on the reveal.
- **atmosphere** - light, time of day, haze, weather. When the scene clock
  advances, time it independently of the flight and keep a landmark visible so
  the viewer can track the change.
- **treatment** - anything deliberate about the render itself.

Camera motion vocabulary worth keeping straight, because they communicate
different things: a **push** commits the viewer to a subject; a **reveal** hides
then discloses; a **traverse** proves continuity through parallax; an **orbit**
describes an object but proves nothing about the world around it; a **descent**
converts scale into human scale.

### 7. Capture long, not to the edit

This is the rule most often broken, so it is stated as a hard constraint.

For every 3 to 6 seconds you expect to use in an edit, capture something closer
to 10 to 25 seconds. Establishing shots deserve 20 to 40. When a continuous
passage carries the evidence, capture the whole passage with handles.

Every take carries **handles**: two to three seconds of stable, usable frame
before the useful action begins and again after it ends. An edit without handles
cannot dissolve, cannot retime, and cannot slip the cut a few frames.

Where the framing decision is genuinely uncertain, capture 2 to 3 variants: one
safe and wide, one stronger, and optionally one from a different direction or
height. Not dozens. Storage is cheap next to reconstructing a camera move weeks
later; render time is not, so vary deliberately.

### 8. Pick the adapter by what the shot must prove

| The shot must prove | Use |
|---|---|
| the product is real: menu, loading, gameplay, playability | real runtime capture of an actual build |
| geography, scale, massing, controlled camera motion | the project's rendered camera route, such as Unreal Sequencer or CineCamera through MRQ |
| framing candidates, review, before-and-after | the project's authenticated still capture route |

Never fake gameplay with an editor camera when the point of the shot is that a
player can do it. An editor flythrough proves the world exists; it does not prove
anyone can play it. Use the right one and say which you used.

Before committing to full takes on an unproven route or at new capture settings,
record a short probe with representative movement and fine detail. Inspect the
decoded footage at delivery size and speed. Check native image dimensions and
frame timing during motion, and step through suspect jitter, redraws, or
repeated frames. A constant export frame rate can conceal uneven source
sampling. Flag preview-only footage and resolve delivery-blocking capture
limitations before committing to delivery takes.

### 9. Authenticate every take

Confirm that the loaded scene and visible action match the request. Capture the
build and scene identity from the actual capture route. For Unreal, check the
loaded map and record sequence, camera and scalability settings where applicable.
For a runtime session, record the scenario or starting state that identifies it.

Record duration, frame count, resolution, frame rate, output path and hash. Reject
a take on any mismatch with the requested identity or capture settings. Look at
the first, middle and last frame at minimum, and check the section that proves the
viewer claim. Include the source clip and useful action range with the take records
so an editor can find the evidence.

### 10. Stop at raw

This skill ends with raw material and its records. Montage, music, titles,
voice-over, colour grade, and the final cut are a separate concern with a
separate owner. Do not drift into them.

## Where the reasoning goes

Keep the two apart, or the creative notes calcify into engine schema:

- **The shot plan** carries only what reproduces the camera - map, duration, lens,
  pose keys. It is machine input.
- **The shot board** - one small Markdown table beside the plans - carries the
  viewer question each take answers, the move in a phrase, and what the scouting
  pass settled. It is for people.

A line on the board is enough. Something like:

```text
city_scale_reveal | How large is this world? | low aerial pushing toward
the skyline, 420 m rising to 520 m | 24 s | show: skyline, river, continuous
city | avoid: world edge, empty foreground
```

Do not turn `viewer_question`, `handles_s`, `show` or `avoid` into required fields
a script validates. They are judgement, and judgement belongs where a person reads
it.

## Judgement notes

- **Motion speed is a comprehension budget.** The viewer must recognise what they
  are seeing before it leaves frame. If in doubt, slow down.
- **Scale needs a reference.** A huge city with nothing familiar in frame reads as
  a texture. Put something whose size the viewer already knows into the shot -
  a bridge, a river, a recognisable tower, a street grid.
- **Parallax is the proof of a world.** A static wide could be a photograph. Only
  relative motion between near and far objects proves depth is real.
- **Ugly truth beats pretty lies.** If a known artifact is in frame, either frame
  it out honestly or accept it. Never hide a defect by making a claim the shot
  does not support.
- **Assume no audio.** Plan every shot to communicate silently.
- **Assume ten seconds of attention.** Whatever must land, must land early.

## Do not

- Do not capture 3-second clips because the edit will use 3 seconds.
- Do not author camera motion before approving stills.
- Do not use an editor camera for a shot whose point is playability.
- Do not build a new capture or render pipeline; use the adapters that exist and,
  if one genuinely cannot do the job, report the exact gap instead of inventing
  a parallel route.
- Do not carry over generative-video-model habits. There is no prompt, no seed,
  no wardrobe continuity, and no model to coax. There is a camera in a real
  world, and it goes where you put it.
