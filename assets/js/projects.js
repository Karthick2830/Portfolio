/* Project detail data for the portfolio modal.
 *
 * Only facts that are verifiable from the project itself (title, screenshots, tools,
 * and skills listed on the resume) are filled in. Any section left out is simply not
 * shown. To enrich a project, add any of these optional fields:
 *   overview     : "text"
 *   contribution : ["bullet", "bullet"]
 *   workflow     : ["step", "step"]
 *   challenges   : "text"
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
