export const pathways = [
  {
    id: 'sensory-motor',
    title: 'Sensory-Motor Integration Lab',
    subtitle: 'Occupational & Physical Therapy Framework',
    description:
      'A purpose-built environment where vestibular, proprioceptive, and tactile systems are gently challenged and re-integrated. Our specialists use suspended equipment, rhythmic movement protocols, and deep-pressure therapy to help children build a calm, confident relationship with their own bodies.',
    equipment: [
      'Suspended rotational swings with calibrated resistance',
      'Tactile discrimination panels (18 texture gradients)',
      'Proprioceptive weighted-compression vests',
      'Gait-analysis smart flooring with real-time feedback',
    ],
    ratio: '1:2 customized setting',
    specialist: 'Dr. Priya Ramanathan, OTR/L',
    quote:
      'We do not ask the child to meet the equipment. We shape the equipment around the child’s nervous system, one breath at a time.',
  },
  {
    id: 'neuro-linguistic',
    title: 'Neuro-Linguistic Bridges',
    subtitle: 'Speech, AAC & Non-Verbal Communication Systems',
    description:
      'Communication is a human right, not a milestone. This pathway pairs augmentative and alternative communication devices with co-regulated, interest-led dialogue so every child — verbal, semi-verbal, or non-speaking — can author their own narrative and be understood on their own terms.',
    equipment: [
      'Eye-gaze AAC tablets with personalized symbol libraries',
      'PECS (Picture Exchange Communication System) boards',
      'Voice-output switches with auditory scanning',
      'Bilingual speech-generating software (English / ASL)',
    ],
    ratio: '1:2 customized setting',
    specialist: 'Marcus Halloran, M.S. CCC-SLP',
    quote:
      'A child who points at a star and is understood has just written their first poem. Our job is to hold the pen steady.',
  },
  {
    id: 'executive-function',
    title: 'Executive Functioning Habitats',
    subtitle: 'Life Skills, Structural Logic & Routine Building',
    description:
      'Working memory, flexible thinking, and self-monitoring are taught as tangible, visible architecture. Children practice sequencing through cooking labs, money handling in our micro-economy store, and transition planning with visual timers that make time itself something you can hold.',
    equipment: [
      'Visual countdown timers with color-phase cues',
      'Task-sequencing magnetic workflow boards',
      'Micro-economy cash register and budgeting binders',
      'Transition-bridge floor decals for spatial mapping',
    ],
    ratio: '1:3 customized setting',
    specialist: 'Yara El-Sayed, M.Ed. Educational Therapist',
    quote:
      'Independence is not a switch you flip at eighteen. It is a thousand small rehearsals, scaffolded with dignity, starting at age four.',
  },
  {
    id: 'socio-emotional',
    title: 'Socio-Emotional Symphonies',
    subtitle: 'Art Therapy, Music Expression & Peer-Connection Groups',
    description:
      'Emotional regulation and social reciprocity are cultivated through ensemble music-making, collaborative murals, and script-free dramatic play. We never force eye contact or mask stimming — instead we build shared rhythm, where connection arises from genuine mutual interest.',
    equipment: [
      'Adaptive percussion ensemble (resonator bells, frame drums)',
      'Process-art studio with sensory-safe tempera and clay',
      'Co-regulation sensory dens with dimmable biophilic lighting',
      'Peer-mirroring video reflection stations',
    ],
    ratio: '1:4 collaborative setting',
    specialist: 'Tomás Vidal, MT-BC Music Therapist',
    quote:
      'Before a child speaks in sentences, they speak in tempo. We listen for the tempo and answer in kind.',
  },
];

export const studentProfiles = [
  {
    id: 'sensory-sensitivity',
    name: 'High Sensory Sensitivity',
    focus: 'Autism Spectrum Focus',
    description:
      'A profile shaped around a child who experiences the world with exquisite intensity. Lighting, sound, and texture are carefully modulated throughout the day, with predictable low-arousal transitions and deep-pressure grounding built into every change of activity.',
    schedule: [
      {
        time: '08:30 AM',
        title: 'Low-Stimulus Morning Transition & Deep Pressure Grounding',
        detail:
          'Soft amber lighting at 30% luminance. Child is met at the sensory-decompression vestibule with a weighted lap pad and a 4-minute co-regulated breathing sequence before entering the classroom.',
        tag: 'Regulation',
      },
      {
        time: '10:00 AM',
        title: 'Gamified Literacy via Kinesthetic Learning Units',
        detail:
          'Letter-sound correspondence practiced on textured sandpaper letters while seated on a motion-slow wobble board. No fluorescent lighting; natural window light filtered through linen sheers.',
        tag: 'Academic',
      },
      {
        time: '12:30 PM',
        title: 'Sensory-Integrated Dining & Autonomy Development',
        detail:
          'Lunch in a two-person alcove with noise-dampening panels. Child self-selects from a visually segmented bento tray. A visual timer marks the 25-minute window with gentle color shifts, not alarms.',
        tag: 'Life Skills',
      },
      {
        time: '02:00 PM',
        title: 'Collaborative Social Scripting & Creative Expression Lab',
        detail:
          'A 3-child interest-led studio around a shared topic (today: deep-sea creatures). Communication is supported with AAC cards; no forced eye contact. A quiet exit pod is always available.',
        tag: 'Social',
      },
    ],
  },
  {
    id: 'kinetic-attentional',
    name: 'Kinetic & Attentional Divergence',
    focus: 'ADHD & Motor Focus',
    description:
      'A profile designed for a child whose attention is dynamic and whose body needs to move to think. The day is structured around short, high-engagement bursts with built-in movement resets, fidget-accessible learning, and externally scaffolded time awareness.',
    schedule: [
      {
        time: '08:30 AM',
        title: 'Low-Stimulus Morning Transition & Deep Pressure Grounding',
        detail:
          'Day opens with a 6-minute proprioceptive circuit — wall pushes, animal-walk lane, and a heavy-work box carry — to organize the nervous system before seated work begins.',
        tag: 'Regulation',
      },
      {
        time: '10:00 AM',
        title: 'Gamified Literacy via Kinesthetic Learning Units',
        detail:
          '15-minute learning sprints with a visible countdown ring. Child stands at a raised tilt-desk; a resistance-band foot fidget keeps the body engaged while the mind focuses on phonics.',
        tag: 'Academic',
      },
      {
        time: '12:30 PM',
        title: 'Sensory-Integrated Dining & Autonomy Development',
        detail:
          'Lunch paired with a self-monitoring checklist the child ticks off: “I chose my food. I ate at my pace. I cleared my tray.” Movement break is permitted at any point, no questions asked.',
        tag: 'Life Skills',
      },
      {
        time: '02:00 PM',
        title: 'Collaborative Social Scripting & Creative Expression Lab',
        detail:
          'A build-and-tell studio using modular construction blocks. The child narrates their creation into a voice recorder, practicing narrative sequencing while the body stays in motion.',
        tag: 'Social',
      },
    ],
  },
  {
    id: 'communication-language',
    name: 'Communication & Language Enrichment',
    focus: 'AAC Focus',
    description:
      'A profile centered on a child who is building or expanding communication through augmentative and alternative means. Every transition is narrated, every choice is symbol-supported, and the child’s voice — in whatever form it takes — is treated as primary.',
    schedule: [
      {
        time: '08:30 AM',
        title: 'Low-Stimulus Morning Transition & Deep Pressure Grounding',
        detail:
          'Child is greeted by name and by their AAC “good morning” button. A visual choice board offers three morning activities; the child selects one and the choice is verbally affirmed and repeated.',
        tag: 'Regulation',
      },
      {
        time: '10:00 AM',
        title: 'Gamified Literacy via Kinesthetic Learning Units',
        detail:
          'Core-word instruction (“want”, “more”, “help”, “go”) practiced on the child’s personal AAC device alongside peer modeling. A communication partner sits at eye level, never above.',
        tag: 'Academic',
      },
      {
        time: '12:30 PM',
        title: 'Sensory-Integrated Dining & Autonomy Development',
        detail:
          'A symbol-supported menu lets the child independently order lunch. Staff use a 10-second wait-time protocol after every prompt, honoring the child’s processing rhythm without rushing.',
        tag: 'Life Skills',
      },
      {
        time: '02:00 PM',
        title: 'Collaborative Social Scripting & Creative Expression Lab',
        detail:
          'A shared-story studio where children co-author a short book using voice-output switches and symbol stickers. The child’s contributions are scribed verbatim — their words, their grammar, their voice.',
        tag: 'Social',
      },
    ],
  },
];

export const testimonials = [
  {
    id: 'echeverria',
    name: 'Dr. Amara Echeverria',
    role: 'Parent of Liam, Class of ’24',
    quote:
      'Liam went from non-verbal frustration to confidently directing his own digital art portfolio. The sensory-first architecture changed our lives. He walks into a room now and knows exactly how to ask for what he needs — and, more importantly, that he deserves to receive it.',
    accent: 'terracotta',
  },
  {
    id: 'kincaid',
    name: 'Soren Kincaid',
    role: 'Alumnus, Class of ’21',
    quote:
      'They didn’t try to fix my neurodivergence; they gave me the tools to navigate a world built for neurotypicals. I’m now studying software architecture at a university I once was told I’d never attend. Horizon didn’t change who I am. They taught me to stop apologizing for it.',
    accent: 'sage',
  },
  {
    id: 'okonkwo',
    name: 'Bisola Okonkwo-Grant',
    role: 'Parent of twins Ade & Folake, Class of ’25',
    quote:
      'My twins arrived with two completely different support needs and the Collective built two completely different days. Ade uses an AAC device; Folake runs on a wobble stool. Both come home tired in the best way — the tiredness of being fully understood.',
    accent: 'terracotta',
  },
  {
    id: 'mehta',
    name: 'Rohan Mehta',
    role: 'Alumnus, Class of ’22',
    quote:
      'I learned to read at eleven. At Horizon that was not a crisis; it was a schedule. Today I write technical documentation for an accessibility software firm. The patience I was shown is the patience I now build into every product I ship.',
    accent: 'sage',
  },
];

export const learningStyles = [
  { id: 'visual', label: 'Visual', description: 'Learns through seeing — diagrams, color-coding, spatial layout' },
  { id: 'tactile', label: 'Tactile', description: 'Learns through touch — textured materials, hands-on manipulation' },
  { id: 'auditory', label: 'Auditory', description: 'Learns through sound — spoken instruction, rhythm, music' },
];

export const sensoryTriggers = [
  { id: 'fluorescent', label: 'Fluorescent Lighting', description: 'Flicker and cool-spectrum overheads' },
  { id: 'noise', label: 'Abrupt Loud Noises', description: 'Unpredicted sharp or sustained sounds' },
  { id: 'crowds', label: 'Crowded Spaces', description: 'Dense, unpredictable group proximity' },
];

export const calmingTools = [
  { id: 'weighted-blanket', label: 'Weighted Blankets', description: 'Deep-pressure calming input' },
  { id: 'wobble-stool', label: 'Wobble Stools', description: 'Regulating micro-movement while seated' },
  { id: 'noise-pods', label: 'Noise-Dampening Pods', description: 'Acoustic reduction for overstimulation' },
];
