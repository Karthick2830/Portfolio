/* Project detail data for the portfolio modal.
 *
 * Only facts that are verifiable from the project itself (title, screenshots, tools,
 * and skills listed on the resume) are filled in. Any section left out is simply not
 * shown. To enrich a project, add any of these optional fields:
 *   overview     : "text"
 *   contribution : ["bullet", "bullet"]
 *   workflow     : ["step", "step"]
 *   challenges   : "text"
 *   video        : "path.mp4"  (shown first in the gallery; poster: "image" for its thumb)
 */
window.PROJECTS = {
  'medieval-market': {
    title: 'Medieval Market',
    kind: 'Environment Art · Level Design',
    overview: 'A medieval market environment built in Unreal Engine 5.',
    tools: ['Unreal Engine 5'],
    skillsLabel: 'Unreal Engine 5 skills',
    skills: [
      'Medieval Environment and Level Design',
      'PCG (Procedural Content Generation)',
      'Material Creation and Setup',
      'Lighting and Scene Composition',
      'Asset Placement and Environment Optimization',
      'Real-Time Rendering'
    ],
    screenshots: [
      'assets/img/portfolio/medieval-market-unreal.png',
      'assets/img/portfolio/Cinematic Medieval Market Environment Design.png'
    ]
  },
  'bottle-boat-racers': {
    title: 'Bottle Boat Racers',
    kind: 'Unity · Racing Game',
    overview: 'A 3D arcade racer built in Unity where toy boats race inside giant glass bottles, jars and a spiral glass coil. Players pick up power-ups, dodge hurricanes, whirlpools, sharks and T-Rexes, and race rival boats to the finish gate in the bottle neck. Plays in the browser on desktop and mobile.',
    contribution: [
      '20-level campaign in 4 chapters, with 3 stars per level and a boss race at the end of each chapter',
      '8 race maps, including the Coil Tube: a track that spirals downward inside a glass coil',
      'Power-ups (Turbo, Shield, Mines, homing Torpedoes) and a boost meter earned by perfect starts, close calls, slipstreaming and smooth landings',
      'Hit slow motion, ghost racing against your best run, and a rival for each map',
      '5 boats with colours, patterns and upgrades, plus daily missions, challenges and rewards',
      'Keyboard and touch controls for desktop and phones'
    ],
    tools: ['Unity', 'C#', 'WebGL'],
    video: 'assets/video/bottle-boat-racers.mp4',
    poster: 'assets/img/portfolio/bottle-boat-racers-poster.jpg',
    screenshots: [
      'assets/img/portfolio/bottle-boat-racers-cover.jpg',
      'assets/img/portfolio/bottle-boat-racers-spiral-race.jpg',
      'assets/img/portfolio/bottle-boat-racers-slow-motion.jpg',
      'assets/img/portfolio/bottle-boat-racers-dino-jar.jpg',
      'assets/img/portfolio/bottle-boat-racers-campaign.jpg',
      'assets/img/portfolio/bottle-boat-racers-customize.jpg',
      'assets/img/portfolio/bottle-boat-racers-home.jpg'
    ]
  },
  'campfire-adventure': {
    title: 'Campfire adventure',
    kind: 'Unity',
    overview: 'An isometric adventure built in Unity. The player works through objectives: collect bundles of wood, break stones, return to the campsite, prepare the campfire and light it.',
    tools: ['Unity'],
    screenshots: ['assets/img/portfolio/campfire-adventure.png']
  },
  'area-circular-cone': {
    title: 'Area of a Circular Cone',
    kind: 'Unity',
    overview: 'A Unity app that visualises the area of a circular cone, A = πr(r + l).',
    tools: ['Unity'],
    screenshots: ['assets/img/portfolio/Area of circular cone.png']
  },
  'pingpong': {
    title: 'Pingpong',
    kind: 'Unity',
    overview: 'A Pingpong game built in Unity.',
    tools: ['Unity'],
    screenshots: ['assets/img/portfolio/pingpong.png']
  },
  'space-shooter': {
    title: 'Space shooter 2d using eye tracking',
    kind: 'Unity · Eye tracking',
    overview: 'A 2D space shooter built in Unity that is controlled with eye tracking. The on-screen counters track left and right moves.',
    tools: ['Unity'],
    screenshots: ['assets/img/portfolio/space-shooter-eye-tracking.png']
  },
  'iciclequest': {
    title: 'IcicleQuest',
    kind: 'Unity',
    overview: 'A word-search style puzzle game built in Unity.',
    tools: ['Unity'],
    screenshots: ['assets/img/portfolio/icicleQuest.png']
  },
  'crime-scene-vr': {
    title: 'Crime Scene VR',
    kind: 'XR / VR · Unity',
    overview: 'A VR crime scene investigation experience built in Unity, set in a diner.',
    tools: ['Unity', 'VR'],
    screenshots: ['assets/img/portfolio/crime-scene-vr.png']
  },
  'breast-feeding-vr': {
    title: 'Breast Feeding VR',
    kind: 'XR / VR · Unity',
    overview: 'A VR experience built in Unity featuring an infant and newborn feeding cues.',
    tools: ['Unity', 'VR'],
    screenshots: ['assets/img/portfolio/breast-feeding-vr.png']
  },
  'radio-kit-vr': {
    title: 'Radio kit Assembling training VR',
    kind: 'XR / VR · Unity',
    overview: 'A VR training experience built in Unity where the user assembles an FM radio kit step by step, guided by on-screen prompts.',
    tools: ['Unity', 'VR'],
    screenshots: ['assets/img/portfolio/radio-kit-assembling-vr.png']
  },
  'sledgehammer': {
    title: 'Sledgehammer',
    kind: '3D Art · Blender',
    overview: 'A sledgehammer modelled and textured in Blender, with a rusted steel head, a wooden handle and a wedge, rendered in a stone-walled workshop scene.',
    tools: ['Blender'],
    screenshots: [
      'assets/img/portfolio/sledgehammer-1.jpg',
      'assets/img/portfolio/sledgehammer-2.jpg',
      'assets/img/portfolio/sledgehammer-3.jpg',
      'assets/img/portfolio/sledgehammer-wireframe.jpg'
    ]
  },
  'spanner': {
    title: 'Spanner',
    kind: '3D Art · Blender',
    overview: 'A combination spanner modelled in Blender, with a 12-point ring end and an open end, shown with two materials (chipped rust and bare textured steel) on a wooden plank floor.',
    tools: ['Blender'],
    screenshots: [
      'assets/img/portfolio/spanner-1.jpg',
      'assets/img/portfolio/spanner-2.jpg',
      'assets/img/portfolio/spanner-wireframe.jpg'
    ]
  },
  'mk203': {
    title: 'MK 203 Grenade',
    kind: '3D Art · Blender',
    overview: 'A 3D grenade model created in Blender.',
    tools: ['Blender'],
    screenshots: [
      'assets/img/portfolio/MK203.png',
      'assets/img/portfolio/MK202.png',
      'assets/img/portfolio/MK204.png'
    ]
  },
  'knife': {
    title: 'Knife',
    kind: '3D Art · Blender',
    overview: 'A 3D knife model created in Blender.',
    tools: ['Blender'],
    screenshots: [
      'assets/img/portfolio/Knife.png',
      'assets/img/portfolio/Knife 2png.png'
    ]
  },
  'm84': {
    title: 'M84 Stun Grenade',
    kind: '3D Art · Blender',
    overview: 'A 3D stun grenade model created in Blender.',
    tools: ['Blender'],
    screenshots: ['assets/img/M84 Stun Granede.png']
  }
};
