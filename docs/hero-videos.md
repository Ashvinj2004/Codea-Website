# Homepage hero videos: how to make them

The homepage slideshow (`src/components/home/Hero.astro`) shows a photo on each slide. Each photo slide can
instead play a short, silent AI-generated video made from that photo. This guide says exactly what to give the
video tool and what to bring back.

## 1. The tool

**Use [Kling AI](https://klingai.com), model Kling 3.0 (or the newest Kling model), "Image to Video".** As of
December 2026 it gives the most control for this job: a start frame and an optional end frame, a motion brush to
choose which part of the picture moves and in which direction, and 1080p output.

Backup: **Google Veo 3.1** in Google Flow ("Frames to video"). Same prompts work; it has no motion brush.

## 2. Settings for every video

| Setting | Value |
|---|---|
| Mode | Image to Video, highest quality mode ("Professional"/"Master") |
| Start frame | the input image for the slide (table below) |
| End frame | leave empty unless the slide says otherwise |
| Aspect ratio | 16:9 |
| Resolution | 1080p |
| Length | 10 seconds (8 is also fine) |
| Sound / native audio | **off** (the website plays videos muted) |
| Creativity vs. relevance | about 0.4 (stay close to the photo) |
| Variations | generate 2 to 4, keep the best |

**One rule for all slides:** the left 40% of the frame sits under the slide's headline and buttons. Keep big or
fast motion in the **centre and right**. The left side should stay calm and fairly dark.

## 3. Input images

They are 16:9 crops of the slide photos, framed on the subject, ready to upload:

| Slide | Upload this | Save the result as |
|---|---|---|
| 1. Logistics (Codea FR8) | `hero-video-kit/inputs/port.jpg` | `port.mp4` |
| 3. Engineering teams | `hero-video-kit/inputs/f1.jpg` | `f1.mp4` |
| 4. Retail | `hero-video-kit/inputs/retail.jpg` | `retail.mp4` |
| 5. AI | `hero-video-kit/inputs/ai.jpg` | `ai.mp4` |
| 6. Computer vision | `hero-video-kit/inputs/football.jpg` | `football.mp4` |

(`hero-video-kit/` is on the maintainer's machine and not in the repo. To recreate it, crop each photo in
`src/assets/images/hero/` to 16:9 around the subject.) Slide 2 (cybersecurity) is a designed product panel, not a
photo, so it needs no video.

## 4. Prompts

Copy each prompt and negative prompt exactly. Motion brush notes are for Kling; skip them in Veo.

### Slide 1: Logistics (port.jpg)

**Prompt**
> Cinematic aerial drone shot at golden-hour sunset over a busy container port. The camera glides slowly forward
> and slightly down toward the harbour. The large container ship in the lower right moves steadily out of the port,
> leaving a soft white wake on the water. Ship-to-shore cranes move gently and one crane lowers a container onto the
> ship. Small trucks move along the quay. The sun flares softly, clouds drift slowly, and the water shimmers with
> warm reflections. Photorealistic, smooth and steady, natural motion, same colours, light and composition as the
> photo.

**Negative prompt**
> text, letters, logos, watermark, distorted ship, bending cranes, melting buildings, flicker, jitter, camera shake,
> fast motion, people close up, cartoon, oversaturated

**Motion brush:** brush the container ship with an arrow pointing down-right (out of the harbour); brush one crane
with a short downward arrow. Static brush on the left third of the sky.

### Slide 3: Engineering teams (f1.jpg)

Two versions. Make both and keep the one you like better.

**Prompt A: the car races at the camera and past it**
> A red Formula 1 car on a floodlit race track at night accelerates hard straight toward the camera. It grows
> larger as it approaches, wheels spinning fast, front wing low to the track, with a slight motion blur and heat
> haze. As it reaches the camera it sweeps past to the right and out of frame. Floodlights flare and flicker
> slightly, the two distant cars follow down the straight. Low, track-side camera, locked off. Photorealistic,
> high-speed racing footage, same car livery and lighting as the photo.

**Prompt B: the car races away into the distance**
> A red Formula 1 car on a floodlit race track at night launches away from the camera and races down the straight
> into the distance, getting smaller, rear light glowing, wheels spinning fast, a little tyre smoke and heat haze.
> Floodlights flare and flicker slightly. The camera stays low and track-side, then gently tracks forward behind the
> car. Photorealistic, high-speed racing footage, same car livery and lighting as the photo.

**Negative prompt**
> car morphing, extra wheels, wheels not turning, wrong colour livery, text, sponsor logos, warped track lines,
> bending barriers, flicker, jitter, slow motion, cartoon

**Motion brush:** brush the car. For A, arrow toward the bottom right corner; for B, arrow toward the vanishing point
up-left of centre.

### Slide 4: Retail (retail.jpg)

**Prompt**
> Inside a bright modern supermarket. A customer's finger enters from the right and taps the "Salad" item on the
> digital self-ordering kiosk screen. The kiosk screen responds smoothly: the salad card highlights and a small green
> "order placed" confirmation slides up. In the softly blurred background, shoppers walk past with trolleys and
> baskets. The camera dollies very slowly to the right. Photorealistic, natural motion, keep the kiosk screen layout
> exactly as in the photo.

**Negative prompt**
> garbled text, changing letters, extra fingers, deformed hand, morphing food, flicker, jitter, fast camera move,
> cartoon

**If the screen text gets scrambled** (common with on-screen text), use this simpler prompt instead:
> Inside a bright modern supermarket, shoppers walk past in the softly blurred background with trolleys and
> baskets. A soft light sweep passes over the digital kiosk screen on the right. The camera dollies very slowly to
> the right. Keep the kiosk screen exactly as in the photo. Photorealistic.

**Motion brush:** static brush over the kiosk screen (keeps its text sharp); arrows left-to-right on the shoppers.

### Slide 5: AI (ai.jpg)

**Prompt**
> View from inside a self-driving car at dusk, cruising along a highway. Through the windscreen the road and traffic
> move toward the camera naturally, lane markings stream past, and street lights glide by. The holographic display
> comes alive: the green target boxes track the vehicles ahead, the speed reading changes, the blue dashboard and
> door ambient lighting pulses softly, and the central car hologram slowly rotates. The steering wheel turns
> slightly on its own. Camera locked inside the car, steady. Photorealistic, futuristic, same colours as the photo.

**Negative prompt**
> driver, hands, people in the car, garbled text, warped dashboard, melting steering wheel, flicker, jitter, camera
> shake, cartoon

**Motion brush:** arrows from the centre of the windscreen outward (road rushing toward the camera); static brush on
the dashboard frame.

### Slide 6: Computer vision (football.jpg)

**Prompt**
> A footballer in a floodlit stadium at night completes an overhead bicycle kick. His raised right leg swings
> through and strikes the ball; the ball shoots away toward the top left of the frame and out of shot with a slight
> motion blur. Grass and turf particles spray from the impact. He falls back toward the grass in dramatic slow
> motion, arms out. Floodlights flare, the crowd stays blurred in the background. Static camera with a slight tilt
> following the ball. Photorealistic sports photography come to life.

**Negative prompt**
> extra limbs, extra legs, distorted body, face morphing, two balls, ball changing shape, text, logos, flicker,
> jitter, cartoon

**Motion brush:** brush the ball with an arrow to the top left; brush the raised leg with a short arc arrow in the
kicking direction.

## 5. What to bring back

- **Format:** MP4 (H.264), 1920 × 1080, 24 or 30 fps, no audio, 8 to 10 seconds, ideally under 8 MB each.
  If Kling's download is bigger, compress it (for example with HandBrake, preset "Web > Creator 1080p60" or
  similar, then set the frame rate to 30) or hand it to the developer to compress.
- Optional but recommended: a WebM copy of each (smaller on modern browsers), same name with `.webm`.
- **Names:** `port.mp4`, `f1.mp4`, `retail.mp4`, `ai.mp4`, `football.mp4`.
- **Where:** `public/videos/hero/`. Rebuild the site; slides with a video play it automatically. Nothing else to change.

## 6. How the website plays them

- Only the visible slide's video plays, from the start, muted, once. The slideshow moves on when it ends.
- The photo stays as the poster until the video has loaded, so nothing jumps.
- With the operating system's "reduce motion" setting, or without JavaScript, the still photo shows instead.
- Text sits over the left side with a dark gradient, so the video needs no text of its own.
