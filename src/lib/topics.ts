import { GAMES_REGISTRY } from "./games";

/** Keyword pages: one per thing people search for. Every answer here must be true of the site. */
export interface Faq { q: string; a: string }
export interface Topic {
  slug: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  /** The short answer, first on the page. */
  answer: string;
  steps: string[];
  games: string[];
  faq: Faq[];
}

const inCategory = (...ids: string[]) => GAMES_REGISTRY.filter((g) => ids.includes(g.category)).map((g) => g.id);

export const TOPICS: Topic[] = [
  {
    slug: "satisfying-simulations",
    label: "Satisfying simulations",
    title: "Satisfying Simulations – Play Free & Save as Video",
    description: "Free satisfying simulations in your browser: bouncing balls, marble races, sand, liquid and a hydraulic press. Change the look, then save a clip as MP4.",
    h1: "Satisfying simulations you can play and record",
    answer: `A satisfying simulation is a small physics scene that is pleasant to watch: a ball speeding up inside a ring, sand filling a jar, or a press flattening an object. This site has ${GAMES_REGISTRY.length} of them. They run in the browser, need no account, and each one can be saved as an MP4 video without a watermark.`,
    steps: ["Open any simulation below. It starts right away.", "Change speed, gravity, size, colours and sound with the sliders.", "Press record to save an MP4, or open it in the Studio to add text and pick the shape."],
    games: ["bouncing-ball-circle", "ring-escape", "country-marble-race", "hydraulic-press", "kinetic-sand-waterfall", "pendulum-wave", "domino-chain-reaction", "color-liquid-mixer", "rotating-hexagon", "galaxy-spiral", "rainbow-sand-jar", "bubble-pop-simulation"],
    faq: [
      { q: "Where can I play satisfying simulations online for free?", a: `Satisfying Video Maker by CodeLove has ${GAMES_REGISTRY.length} free simulations that run in the browser, with nothing to install and no account.` },
      { q: "Can I save a simulation as a video?", a: "Yes. Each simulation has a record button that makes an MP4 on your own device, with the sound included." },
      { q: "Do the simulations work on a phone?", a: "Yes, they open in a phone browser. A computer is better for recording long 1080p clips." },
    ],
  },
  {
    slug: "bouncing-ball-simulation",
    label: "Bouncing ball simulation",
    title: "Bouncing Ball Simulation in a Circle – Free Online",
    description: "Run a bouncing ball simulation in a circle, hexagon or ring. Set speed, gravity and bounce, add more balls, and save it as an MP4 with sound.",
    h1: "Bouncing ball simulation in a circle",
    answer: "This is a free bouncing ball simulation that runs in the browser. A ball bounces inside a circle, hexagon, octagon or ring, and you set the gravity, bounce, speed and number of balls. In some versions the ball gets faster or doubles on every hit. You can save the result as an MP4 with the bounce sounds.",
    steps: ["Start with Bouncing Ball Circle, the classic version.", "Set the speed gained per bounce. Small values, 0.5% to 1%, build up slowly over 30 seconds.", "Record in 9:16 for Shorts, Reels and TikTok."],
    games: inCategory("physics"),
    faq: [
      { q: "How do I make a bouncing ball video?", a: "Open Bouncing Ball Circle, choose the colours and the speed, then press record. The MP4 is made in your browser with the sound of every bounce." },
      { q: "How does a ball bounce inside a circle?", a: "When the ball touches the wall, the part of its speed that points into the wall is turned around and the rest is kept. Bounce (restitution) says how much speed survives the hit. Above 1, the ball gets faster each time." },
      { q: "Can the balls multiply when they collide?", a: "Yes. Ball Collision 2x Split, Wall Bounce 2x Doubler and Hexagon Core 2x Multiply add balls on each hit." },
      { q: "Do I need to write code for this?", a: "No. Everything is set with sliders and colour buttons." },
    ],
  },
  {
    slug: "marble-race-maker",
    label: "Marble race maker",
    title: "Marble Race Maker – Free Country & Name Races",
    description: "Make a marble race video for free. Race countries, names or colours through funnels, pegs and mazes, then save the race as an MP4 with no watermark.",
    h1: "Free marble race maker",
    answer: "With this marble race maker you pick who races, such as countries, names or colours, press start, and physics decides the winner. There are tracks with spirals, pegs, funnels, bumpers and elimination rounds. Each race can be recorded as an MP4 for YouTube, TikTok or Reels.",
    steps: ["Choose a track, for example Country Marble Race or Elimination Race.", "Set the racers and the colours.", "Press start and record. Change the seed to get a different winner."],
    games: inCategory("marble-races"),
    faq: [
      { q: "How do I make a country marble race video?", a: "Open Country Marble Race, pick the countries, choose 9:16 or 16:9 in the Studio and press record. You get an MP4 with the leaderboard in it." },
      { q: "Is the winner random?", a: "The winner comes from the physics. The start seed changes the small details of the run, so a new seed can give a new winner." },
      { q: "Is the marble race maker free?", a: "Yes. It is free, without an account and without a watermark." },
    ],
  },
  {
    slug: "hydraulic-press-simulator",
    label: "Hydraulic press simulator",
    title: "Hydraulic Press Simulator – Free Online, No Download",
    description: "Crush cubes, cans, crystals, soap and foam with a free online hydraulic press simulator. Plays in the browser and saves satisfying clips as MP4.",
    h1: "Hydraulic press simulator online",
    answer: "This hydraulic press simulator runs in the browser and is free. Press cans, crystals, soft cubes, layers and floral foam, hear the crush, and save the clip as an MP4. There is nothing to download.",
    steps: ["Pick what to crush from the list below.", "Change the force, speed and colours.", "Record the crush and use it as a Short or a background clip."],
    games: inCategory("crushing"),
    faq: [
      { q: "Is there a free hydraulic press game online?", a: "Yes. Hydraulic Press on Satisfying Video Maker is free and opens in the browser." },
      { q: "Can I use the clips on YouTube?", a: "Yes, the videos you record are yours to post. YouTube looks for original work, so add your own idea, text or voice." },
    ],
  },
  {
    slug: "kinetic-sand-simulator",
    label: "Kinetic sand simulator",
    title: "Kinetic Sand & Falling Sand Simulator – Free Online",
    description: "Pour, slice and sieve virtual kinetic sand. Free falling sand simulator in the browser with colour jars, sand art and MP4 recording.",
    h1: "Kinetic sand and falling sand simulator",
    answer: "A falling sand simulator moves thousands of grains one by one, so they pile up, slide and mix like real sand. Here you can pour coloured sand into jars, cut kinetic sand blocks, dig paths and make layered sand art, for free and in the browser.",
    steps: ["Open Falling Sand to play freely, or Rainbow Sand Jar to watch the layers fill.", "Change the nozzle width, grain amount and colours.", "Record it as a calm background video."],
    games: inCategory("sand"),
    faq: [
      { q: "What is a falling sand game?", a: "It is a simulation where each grain follows simple rules: fall down, or slide to the side if blocked. Together the grains look like flowing sand." },
      { q: "Can I make a kinetic sand video without real sand?", a: "Yes. Record any sand simulation here and you get an MP4 with sound." },
    ],
  },
  {
    slug: "liquid-simulation",
    label: "Liquid simulation",
    title: "Liquid Simulation Online – Free Fluid Videos",
    description: "Mix colours, fill beakers and move ferrofluid in a free online liquid simulation. Change the flow and colours, then save the loop as MP4.",
    h1: "Liquid simulation online",
    answer: "These liquid simulations show colours mixing, liquid running through a maze, mercury drops joining and ferrofluid following a magnet. They are made to look good on video rather than for engineering. All of them are free and run in the browser.",
    steps: ["Pick a liquid scene.", "Change the colours, flow and gravity.", "Save a clip as MP4."],
    games: inCategory("liquid"),
    faq: [
      { q: "Is this an exact fluid simulation?", a: "No. It uses particles that behave like liquid on screen. It is for watching and videos, not for engineering results." },
      { q: "Can I get a liquid background video for free?", a: "Yes. Choose 16:9 or 9:16 in the Studio and export an MP4 without a watermark." },
    ],
  },
  {
    slug: "gravity-simulator",
    label: "Gravity and space simulator",
    title: "Gravity Simulator – Black Holes, Planets & Galaxies",
    description: "Free online gravity simulator: black holes, planet collisions, orbits and galaxy spirals in the browser. Change the pull and save the view as MP4.",
    h1: "Gravity and space simulator",
    answer: "This gravity simulator shows orbits, planet collisions, black holes and spinning galaxies in the browser. You change the pull, the speed and the number of bodies and watch what happens. The scenes are simplified for the eye, not exact astronomy.",
    steps: ["Start with Orbital Dance or Black Hole Simulator.", "Raise the gravity to see orbits tighten and break.", "Record the view for a space video."],
    games: inCategory("gravity"),
    faq: [
      { q: "Is there a free black hole simulator online?", a: "Yes. Black Hole Simulator here is free and runs in the browser. It is a visual scene, not a scientific model." },
      { q: "Can I use it in a classroom?", a: "Yes, to show the idea of orbits and pull. For real numbers, use a scientific tool." },
    ],
  },
  {
    slug: "shorts-background-video-maker",
    label: "Background videos for Shorts",
    title: "Background Video Maker for Shorts, TikTok & Reels – Free",
    description: "Make your own satisfying background videos for Shorts, TikTok and Reels: 9:16, 1080×1920, 60 FPS, no watermark, no account and free.",
    h1: "Make satisfying background videos for Shorts",
    answer: "To make a satisfying background video, open a simulation, choose 1080×1920 in the Studio, set a length from 5 seconds to 3 minutes and export. You get a 9:16 MP4 with no watermark that you can put under a story, quiz or voice-over. Because you choose the settings, it is your own clip and not a re-used one.",
    steps: ["Open the Studio and pick a simulation with steady movement.", "Choose 1080 × 1920 and 30 or 60 FPS.", "Turn the text off if you will add your own later, then export."],
    games: ["bouncing-ball-circle", "infinite-marble-drop", "kinetic-sand-slice-cubes", "soap-bar-asmr-carving", "plinko-race", "infinite-waterfall", "infinite-gear-rotation", "pendulum-wave", "falling-sand", "infinite-spiral", "hydraulic-press", "ring-escape"],
    faq: [
      { q: "Where can I get free satisfying background videos without copyright problems?", a: "Make them yourself. A clip recorded with Satisfying Video Maker comes from your own settings, so you are not copying another creator's footage." },
      { q: "What size should a Shorts background be?", a: "1080 × 1920 pixels, which is 9:16. The same file works for TikTok and Instagram Reels." },
      { q: "How long can the video be?", a: "From 5 seconds to 3 minutes per export." },
      { q: "Can a channel with only simulation clips earn money?", a: "YouTube does not pay for mass-produced or repeated videos. Add your own idea, story, voice or challenge to each one. We cannot promise that a channel is accepted." },
    ],
  },
  {
    slug: "asmr-video-maker",
    label: "ASMR video maker",
    title: "ASMR Video Maker – Free Satisfying Sounds & Visuals",
    description: "Free ASMR video maker in the browser: soap cutting, foam crushing, sand and chimes with matching sound. Export an MP4 without a watermark.",
    h1: "Free ASMR video maker",
    answer: "This ASMR video maker joins a satisfying scene with sound made at the same moment, such as chimes, taps and crushing. Pick a scene, choose the sound, and export an MP4. You need no camera or microphone, and it is free.",
    steps: ["Choose a scene with many small sounds, like soap cutting or foam crushing.", "Pick the sound and set its volume.", "Export with audio switched on."],
    games: ["soap-bar-asmr-carving", "crunchy-floral-foam-crush", "marble-music-xylophone-loop", "kinetic-sand-slice-cubes", "wax-seal-stamp-press", "bouncing-ball-circle", "zen-garden-rake", "glass-orb-domino-shatter", "soft-object-squeeze", "bubble-pop-simulation", "domino-chain-reaction", "squishy-cube-crush"],
    faq: [
      { q: "How can I make an ASMR video without a microphone?", a: "Use simulated scenes. Here the sounds are made by the browser when objects touch, and they are saved into the MP4." },
      { q: "Is the sound copyright free?", a: "The sounds are made by code while the scene plays. They are not taken from songs or recordings." },
    ],
  },
];

export const HOME_FAQ: Faq[] = [
  { q: "What is the best free satisfying video maker?", a: `It depends on what you need. Satisfying Video Maker by CodeLove suits simulation clips: it has ${GAMES_REGISTRY.length} physics scenes, runs in the browser, and exports MP4 with no watermark and no account. To cut real camera footage, use a video editor instead.` },
  { q: "How do I make a satisfying video?", a: "Pick a simulation, change the colours, speed and sound, choose 9:16 for Shorts, and export. The MP4 is made on your own device." },
  { q: "Is it really free and without a watermark?", a: "Yes. Every simulation and every export size is free, and no logo is put on the video." },
  { q: "Can I post the videos on YouTube and TikTok?", a: "Yes, the clips you record are yours to post. Add your own idea, text or voice, because these sites do not reward repeated content." },
  { q: "What video sizes can I export?", a: "1080 × 1920 and 720 × 1280 (9:16), 1920 × 1080 (16:9) and 1080 × 1080 (1:1), at 30 or 60 FPS, from 5 seconds to 3 minutes." },
  { q: "Are my videos uploaded to a server?", a: "No. The simulation, the sound and the MP4 are all made in your browser." },
];

export const faqJsonLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
