// Everything shown in the room lives here: edit this file, not index.html.
// Paths are relative to the main folder. Leave src empty to keep a placeholder.
window.ROOM_CONTENT = {
  intro: "I'm a robotics researcher and designer. I study dexterous manipulation, tactile sensing, and humanoid loco-manipulation. I build interfaces at the intersection of technology and art that enable wellness and self-expression.\n\nEmail 📧: kaliefaith (at) gmail.com",

  // Your hand-drawn skyline goes here (a wide PNG/JPG, ~4000×1800, sky at the top).
  // Empty → the generated neon city.
  city: '',

  links: [
    { label: 'GitHub', href: 'https://github.com/kalieching', logo: 'assets/logos/github.png', tile: '#ffffff', zoom: .86 },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kalie-ching/', logo: 'assets/logos/linkedin.png', tile: 'none' },
    { label: 'Instagram', href: 'https://www.instagram.com/keggs_o7/', logo: 'assets/logos/instagram.svg.webp', tile: 'none' },
  ],

  // East wall. Drop photos in assets/art/ and fill these in; w/h are the frame's size in meters.
  art: [
    { src: 'assets/art/jellyfish.webp', title: 'Jellyfish Girl', meta: 'Procreate · 2026', w: 1.3, h: 1.732 },
    { src: 'assets/art/charcoal-portrait.webp', title: 'Fang', meta: 'Charcoal on paper · 2019', w: .87, h: 1.05 },
    { src: 'assets/art/pencil-portrait.webp', title: 'In stone', meta: 'Pencil on paper · 2025', w: .828, h: 1.05 },
    { src: 'assets/art/lucy.webp', title: 'Lucy', meta: 'Procreate · 2025', w: 1.5, h: 1.042 },
    { src: 'assets/art/betta.webp', title: 'Betta', meta: 'Oil on canvas · 2025', w: .798, h: 1.06 },
    { src: 'assets/art/piano.webp', title: 'Con Brio', meta: 'Procreate · 2026', w: 1.3, h: 1.655 },
  ],

  // South wall. src: the picture (the simple page shows it). video: an .mp4 that plays on the wall in the room, muted and looped.
  // film: the full video (a YouTube link or an .mp4), with sound and controls; it plays on the screen when someone clicks it.
  // An animated .webp or .gif only shows its first frame in the room, so use video for anything that moves.
  robotics: [
    {
      src: 'assets/egox-preview.webp', video: 'assets/egox-preview.mp4',
      film: 'https://www.youtube.com/watch?v=DRBQOCBXF8E', title: 'EgoX', subtitle: 'Egocentric Cross-Embodiment Manipulation with Embodiment Dreaming',
      meta: 'Coauthor · Preprint 2026 · Oral, CoRL 2026 Scaling H2R Workshop',
      text: 'EgoX learns shared manipulation skills from egocentric human and robot demonstrations, then adapts them to different robot bodies.',
      links: [['arXiv', 'https://arxiv.org/abs/2611.16728'], ['Project page', 'https://egox-dream.github.io/'], ['Code', 'https://github.com/egox-dream/egox'], ['Video', 'https://www.youtube.com/watch?v=DRBQOCBXF8E']],
    },
    {
      src: 'assets/show-dont-tell.webp', title: "Show, Don't Tell", subtitle: 'Detecting Novel Objects by Watching Human Videos',
      meta: 'Coauthor · Preprint 2026 · Robotics and AI Institute',
      text: 'A robot detects new objects from a single human demonstration, building its own labeled dataset and training a task-specific detector without language prompts.',
      links: [['Paper', 'https://arxiv.org/pdf/2603.12751'], ['Video', 'https://rai-inst.com/wp-content/uploads/2026/06/Execution_all_sb_NoLight.mp4'], ['Blog post', 'https://rai-inst.com/resources/blog/show-dont-tell-detecting-novel-objects-by-watching-human-demonstrations/']],
    },
  ],

  // West wall: books, films, music, poems (same picks as media.html).
  // Blog posts live on the bookshelf (2nd shelf from the top). Click a spine → the book opens and you read it.
  // { title: 'create more than i consume', date: 'Jan 19, 2026', text: 'First paragraph.\n\nSecond paragraph.' }
  // While this is empty, the shelf shows blank journals and a "coming soon" card.
  blog: [],

  // Music: url is a YouTube link; it plays on the CRT when you drag the tape into it.
  media: [
    { title: 'Cyberpunk: Edgerunners', by: 'Studio Trigger · 2022', kind: 'Series', src: 'assets/media/edgerunners.webp' },
    { title: 'Arrival', by: 'Denis Villeneuve · 2016', kind: 'Film', src: 'assets/media/arrival.webp' },
    { title: 'Nausicaä', by: 'Hayao Miyazaki · 1984', kind: 'Film', src: 'assets/media/nausicaa.webp' },
    { title: 'The Prestige', by: 'Christopher Nolan · 2006', kind: 'Film', src: 'assets/media/prestige.webp' },
    { title: 'The Complete Persepolis', by: 'Marjane Satrapi', kind: 'Book', src: 'assets/media/persepolis.webp' },
    { title: 'Tuesdays with Morrie', by: 'Mitch Albom', kind: 'Book', src: 'assets/media/morrie.webp' },
    { title: 'A Man Called Ove', by: 'Fredrik Backman', kind: 'Book', src: 'assets/media/ove.webp' },
    { title: 'Merry Christmas Mr. Lawrence', by: 'Ryuichi Sakamoto', kind: 'Music', url: 'https://youtu.be/1OZDaRhHHyM' },
    { title: 'Shelter', by: 'Porter Robinson & Madeon', kind: 'Music', url: 'https://www.youtube.com/watch?v=fzQ6gRAEoy0' },
    { title: 'White Teeth', by: 'Ryan Beatty', kind: 'Music', url: 'https://www.youtube.com/watch?v=0tWMWkrZrTI' },
    { title: 'In Your Atmosphere', by: 'John Mayer', kind: 'Music', url: 'https://www.youtube.com/watch?v=ZZ4defaop8k' },
    { title: 'Oceans & Engines', by: 'NIKI', kind: 'Music', url: 'https://www.youtube.com/watch?v=DropwjmHtoo' },
    // text: what the typewriter types out (blank line = new paragraph)
    { title: 'The Summer Day', by: 'Mary Oliver', kind: 'Poem',
      text: 'Tell me, what else should I have done?\nDoesn’t everything die at last, and too soon?\nTell me, what is it you plan to do\nwith your one wild and precious life?' },
    { title: 'Birthdays', by: 'Lang Leav', kind: 'Poem',
      text: 'Then there was that year you fell in love. The one where there weren’t any candles—just you walking late at night through the city streets with your heart in pieces, wanting to give yourself to the first stranger who called you beautiful.\n\nSince then it’s been the same every year. As soon as the first match is struck, the smell of burning takes you backwards through your memory. It stops you right at that moment on that warm, September night, as you watched the first trickle of melting wax hit the icing, and you couldn’t think of a single damn thing you wanted—because he was standing there, in the flickering light, asking you to make a wish.' },
  ],

  // The computer on the desk by the window (Ubuntu, dark mode).
  computer: {
    user: 'kalie', host: 'studio', fullName: 'Kalie Ching', // fullName shows as the logged-in user
    // Files on the desktop. The first one is already open in the text editor.
    // text: '' for intro.txt means "use intro above". Add more files (e.g. resume sections) here.
    files: [
      { name: 'intro.txt', text: '' },
      // Required by the models' licenses: keep this while the room uses them. A line that is only a web address becomes a clickable link.
      { name: 'credits.txt', size: 14, h: 467, text: [
        'This website was designed and created from scratch by Kalie using Three.js, GLSL shaders, Canvas 2D and Claude.',
        'Three models in the studio are by other artists, shared under CC BY 4.0, modified.',
        '"Mannequin (1900s): M size" by alekseimoskvin1\nhttps://sketchfab.com/3d-models/edce03ca9ee8410b8e0485504597389b',
        '"Sewing Machine" by bloodmeat08\nhttps://sketchfab.com/3d-models/1e46878101394d4598dac171399686a5',
        '"Easel" by Alexander.Treiner\nhttps://sketchfab.com/3d-models/7ce5df04efa94b27b6bfe90c4609483a',
        'License\nhttps://creativecommons.org/licenses/by/4.0/',
      ].join('\n\n') },
    ],
    // One desktop "app" per company. Hover shows name, role and dates; click opens a window.
    // logo: path to a square image. Empty = a drawn stand-in.
    // zoom: scale the image inside its tile (1 = fill the tile). tile: background color, or 'none' for a bare logo.
    // text: optional longer description shown in the app window.
    apps: [
      { name: 'Bosch Center for AI', role: 'Researcher', when: 'Aug 2026 – present', logo: 'assets/logos/bosch.png', zoom: 1.5, tile: '#ffffff', mark: 'bosch',
        text: 'Humanoid loco-manipulation, in collaboration with Carnegie Mellon University.' },
      { name: 'Robotics and AI Institute', role: 'Research Engineer II', when: 'Jul 2024 – Aug 2026', logo: 'assets/logos/rai.jpeg', mark: 'rai',
        text: 'Trained imitation learning (VLA) and reinforcement learning policies for robot manipulation. Also interned here in fall 2023 (then the Boston Dynamics AI Institute).' },
      { name: 'Cruise', role: 'Autonomy Systems Engineer Intern', when: 'May – Aug 2023', logo: 'assets/logos/cruise.jpeg', mark: 'cruise' },
      { name: 'Microsoft', role: 'Software Engineer Intern · Azure SQL Hyperscale', when: 'May – Aug 2022', logo: 'assets/logos/microsoft.svg.webp', zoom: .84, tile: 'none', mark: 'microsoft' },
      { name: 'NASA Ames Research Center', role: 'Software Engineering Intern · Astrobee', when: 'May – Aug 2021', logo: 'assets/logos/nasa.png', zoom: 1.04, tile: 'none', mark: 'nasa' },
    ],
    // Schools: same fields, shown in their own column on the desktop.
    schools: [
      { name: 'Carnegie Mellon University', role: 'M.S. Robotics', when: 'Aug 2026 – May 2028', logo: 'assets/logos/cmu.jpg' },
      { name: 'UC Berkeley', role: 'B.A. Computer Science · Minor in Data Science', when: 'Aug 2020 – May 2024', logo: 'assets/logos/berkeley.svg', tile: 'none' },
    ],
  },
};
