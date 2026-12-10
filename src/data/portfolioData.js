export const TABS = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'course', label: 'Course Subject', hash: '#course' },
  { id: 'activities', label: 'Activities', hash: '#activities' },
  { id: 'reflection', label: 'Reflection', hash: '#reflection' },
  { id: 'author', label: 'About the Author', hash: '#author' },
];

export const PROFILE = {
  name: 'Allyssa V. Mira',
  firstName: 'Allyssa V.',
  lastName: 'Mira',
  monogram: 'AVM',
  tagline: '“She Can Be Anything—And She Chose to Be an Educator Who Inspires.”',
  program: 'BTLED Major in Home Economics',
  section: '3A',
  fullProgram: 'Bachelor of Technology and Livelihood Education (BTLED), Major in Home Economics',
  campus: 'University of Camarines Norte – Abaño Campus',
  themeLabel: 'Modern Barbie Executive · Royal Glam',
  facebookUrl: 'https://www.facebook.com/aliii.shai',
  heroImage: '/images/home/profile.webp',
  song: {
    title: 'Fancy',
    artist: 'Iggy Azalea ft. Charli XCX',
    src: '/audio/fancy.mp3',
  },
  homeBio: [
    'Hello, and welcome to my portfolio! My name is Allyssa V. Mira, and I am a third-year student at the University of Camarines Norte – Abaño Campus, currently pursuing a degree in Technology and Livelihood Education (TLE), major in Home Economics.',
    'I chose this path because I am passionate about learning practical life skills and sharing knowledge that can help others in their everyday lives. As a future educator, I am motivated to continuously grow both academically and personally. I believe that education plays a vital role in shaping individuals and communities, and I aspire to become a teacher who inspires, guides, and leaves a lasting, positive impact on students. Through my studies and hands-on experiences, I am cultivating patience, creativity, and dedication—qualities that will guide me in my chosen profession.',
  ],
  specBar: [
    { label: 'COURSE', value: 'PCK2 · TTL 1' },
    { label: 'PROGRAM', value: 'BTLED – HE 3A' },
    { label: 'ARCHIVE', value: '14 Entries' },
  ],
};

export const TOC_ITEMS = [
  {
    index: '01',
    title: 'Course Subject',
    subtitle: 'PCK 2: Technology for Teaching and Learning 1',
    meta: 'Overview',
    route: 'course',
  },
  {
    index: '02',
    title: 'Learning Activities',
    subtitle: 'AI tools, instructional outputs, seminars & advocacy',
    meta: '14 Entries',
    route: 'activities',
  },
  {
    index: '03',
    title: 'Course Reflection',
    subtitle: 'Pedagogy, personal growth & mindful digital balance',
    meta: 'Essay',
    route: 'reflection',
  },
  {
    index: '04',
    title: 'About the Author',
    subtitle: 'Personal story, faith anchor & photo journal',
    meta: '10 Photos',
    route: 'author',
  },
];

export const FEATURED_ACTIVITY_IDS = [4, 3, 14];

export const COURSE_DATA = {
  code: 'PCK2',
  title: 'PCK 2: Technology for Teaching and Learning 1',
  instructor: 'Aldrin Jake Asis, MAEd',
  semester: '1st Semester / 2026',
  institution: 'University of Camarines Norte – Abaño Campus',
  program: 'BTLED Major in Home Economics — 3A',
  logo: '/images/ucn-logo.jpg',
  description:
    'This course introduces pre-service teachers to the effective integration of educational technology in teaching and learning. Grounded in Pedagogical Content Knowledge (PCK), it focuses on how digital tools, resources, and platforms can be used to design engaging, learner-centered, and outcomes-based instruction. Students explore how technology supports lesson planning, content delivery, assessment, collaboration, and inclusive education, while developing core digital competence, practicing ethical and responsible use, and aligning tools with curriculum standards to strengthen teaching effectiveness and student learning.',
  stats: [
    { value: '14', label: 'Documented Entries' },
    { value: '06', label: 'Media Formats' },
    { value: '02', label: 'Certificates' },
  ],
  pillars: [
    {
      id: 'planning',
      num: '01',
      title: 'Lesson Planning',
      detail: 'Designing structured, outcomes-based instructional plans aligned with K to 12 & MATATAG curriculum standards.',
    },
    {
      id: 'delivery',
      num: '02',
      title: 'Content Delivery',
      detail: 'Transforming written concepts into engaging visual decks, AI-assisted media, and interactive learning experiences.',
    },
    {
      id: 'assessment',
      num: '03',
      title: 'Digital Assessment',
      detail: 'Crafting authentic rubrics and blended online/offline evaluation strategies that measure real student mastery.',
    },
    {
      id: 'collaboration',
      num: '04',
      title: 'Collaborative Learning',
      detail: 'Facilitating peer exchange through World Café sessions, online learning communities, and group research.',
    },
    {
      id: 'inclusion',
      num: '05',
      title: 'Inclusive Education',
      detail: 'Adapting educational technology so diverse learners participate equitably across digital and physical classrooms.',
    },
    {
      id: 'ethics',
      num: '06',
      title: 'Ethical & Digital Competence',
      detail: 'Practicing mindful digital citizenship, academic integrity, privacy awareness, and balanced technology habits.',
    },
  ],
};

export const ACTIVITY_CATEGORIES = [
  { id: 'all', label: 'All (14)' },
  { id: 'ai-edtech', label: 'AI & EdTech Tools (5)' },
  { id: 'seminars-modules', label: 'Seminars & Modules (5)' },
  { id: 'speaking-advocacy', label: 'Speaking & Advocacy (4)' },
];

export const ACTIVITIES = [
  {
    id: 1,
    number: '01',
    title: 'Experiential Learning Survey',
    category: 'seminars-modules',
    formatLabel: 'Survey · PDF + Photo',
    badge: 'Field Survey · 15 Teachers',
    thumbnail: '/images/activities/act1-mira.webp',
    description:
      'This survey examines how educators’ years of teaching experience relate to their hands-on use of educational technology in the classroom. It also explores teachers’ perspectives on approving and integrating student-led technology use during instruction. Insights gathered from this form will help identify practical trends, benefits, and challenges in modern digital learning environments.',
    images: [
      { src: '/images/activities/act1-mira.webp', alt: 'Allyssa V. Mira and groupmates presenting Use of AI in Teaching and Learning' },
    ],
    doc: {
      title: 'Experiential Learning Survey Presentation (PDF)',
      url: '/docs/act1-survey.pdf',
      type: 'pdf',
      downloadName: 'Experiential-Learning-Survey-Mira.pdf',
    },
  },
  {
    id: 2,
    number: '02',
    title: 'Teachable Machine',
    category: 'ai-edtech',
    formatLabel: 'AI Vision · Video + Gallery',
    badge: 'Machine Learning · Vision AI',
    thumbnail: '/images/activities/act2-1.webp',
    description:
      'This activity introduces Google’s Teachable Machine as a hands-on Artificial Intelligence (AI) learning tool. Using a camera, everyday physical items—such as a small teddy bear—are scanned to train a custom model to recognize and label each object by name in real time.',
    images: [
      { src: '/images/activities/act2-1.webp', alt: 'Teachable Machine model training capture 1' },
      { src: '/images/activities/act2-2.webp', alt: 'Teachable Machine object recognition capture 2' },
      { src: '/images/activities/act2-3.webp', alt: 'Teachable Machine real-time classification capture 3' },
    ],
    embed: {
      title: 'Teachable Machine Demo Video',
      previewUrl: 'https://drive.google.com/file/d/1ruHbgdNdqben48ICWObs88A051kHBxad/preview',
      externalUrl: 'https://drive.google.com/file/d/1ruHbgdNdqben48ICWObs88A051kHBxad/view?usp=sharing',
      label: 'Watch Demo Video',
    },
  },
  {
    id: 3,
    number: '03',
    title: 'AI Generated Lesson Plan',
    category: 'ai-edtech',
    formatLabel: 'Lesson Plan · PDF + Gallery',
    badge: 'Iterative Prompting · Grade 8 TLE',
    thumbnail: '/images/activities/act3-lp-preview.webp',
    description:
      'This activity demonstrates an iterative prompting workflow for instructional planning using generative Artificial Intelligence (AI). Starting with an initial prompt for a chosen lesson topic, the prompt itself is refined and enhanced to generate a more detailed, structured output before the final AI-generated lesson plan is carefully reviewed and verified for accuracy and classroom readiness.',
    images: [
      { src: '/images/activities/act3-1.webp', alt: 'AI Generated Lesson Plan drafting process 1' },
      { src: '/images/activities/act3-2.webp', alt: 'AI Generated Lesson Plan prompt refinement 2' },
      { src: '/images/activities/act3-3.webp', alt: 'AI Generated Lesson Plan verification 3' },
    ],
    docPreviewImage: '/images/activities/act3-lp-preview.webp',
    doc: {
      title: 'Grade 8 TLE Detailed Lesson Plan — Poultry Breeds (PDF)',
      url: '/docs/act3-lesson-plan.pdf',
      type: 'pdf',
      downloadName: 'Grade8_TLE_Poultry_LP.pdf',
    },
  },
  {
    id: 4,
    number: '04',
    title: 'AI Generated Image',
    category: 'ai-edtech',
    formatLabel: 'Before/After · AI Image',
    badge: 'Image-to-Image · Interactive Compare',
    thumbnail: '/images/activities/act4-ghibli.webp',
    description:
      'This activity explores creative image-to-image transformation using generative Artificial Intelligence (AI). Using a raw personal photo of myself and my girlfriend, a descriptive text prompt was applied to restyle the image into a Studio Ghibli-inspired illustration, highlighting how AI can reinterpret real-life photography into distinct artistic aesthetics.',
    beforeAfter: {
      beforeSrc: '/images/activities/act4-raw.webp',
      afterSrc: '/images/activities/act4-ghibli.webp',
      beforeLabel: 'Original Photo',
      afterLabel: 'Studio Ghibli AI',
    },
    images: [
      { src: '/images/activities/act4-1.webp', alt: 'AI Generated Image workflow capture 1' },
      { src: '/images/activities/act4-2.webp', alt: 'AI Generated Image workflow capture 2' },
    ],
  },
  {
    id: 5,
    number: '05',
    title: 'AI Generated PowerPoint Presentation',
    category: 'ai-edtech',
    formatLabel: 'Gamma Slides · PPTX + Embed',
    badge: 'Gamma AI · Slide Deck',
    thumbnail: '/images/activities/act5-1.webp',
    description:
      'This activity demonstrates how Artificial Intelligence (AI) can transform written instructional materials into visual learning aids. Using Gamma, the AI-generated lesson plan from Activity 3 was converted into a structured, visually engaging slide deck, illustrating how educators can streamline presentation design to support student engagement during instruction.',
    images: [
      { src: '/images/activities/act5-1.webp', alt: 'AI PowerPoint generation with Gamma 1' },
      { src: '/images/activities/act5-2.webp', alt: 'AI PowerPoint Poultry Breeds deck 2' },
      { src: '/images/activities/act5-3.webp', alt: 'AI PowerPoint slide preview 3' },
    ],
    embed: {
      title: 'Poultry Breeds and Classification — Google Slides',
      previewUrl: 'https://docs.google.com/presentation/d/1P5rZDZITpNz9KQQhRFzTgwmc7bDPfBaF/embed?start=false&loop=false&delayms=3000',
      externalUrl: 'https://docs.google.com/presentation/d/1P5rZDZITpNz9KQQhRFzTgwmc7bDPfBaF/edit?slide=id.p1#slide=id.p1',
      label: 'Preview Slides',
    },
    downloadFile: {
      url: '/docs/act5-poultry-breeds.pptx',
      label: 'Download .PPTX',
      filename: 'Poultry-Breeds-and-Classification.pptx',
    },
  },
  {
    id: 6,
    number: '06',
    title: 'AI Generated Application',
    category: 'ai-edtech',
    formatLabel: 'AI Web App · Video + Gallery',
    badge: 'Interactive Learning App',
    thumbnail: '/images/activities/act6-1.webp',
    description:
      'This activity builds upon the lesson topic established in Activities 3 and 4 by using Artificial Intelligence (AI) to create an interactive learning application. Designed with dynamic, moving visual elements, the application turns static lesson concepts into a hands-on digital experience to boost student participation and reinforce understanding.',
    images: [
      { src: '/images/activities/act6-1.webp', alt: 'AI Generated Application interface 1' },
      { src: '/images/activities/act6-2.webp', alt: 'AI Generated Application interactive element 2' },
      { src: '/images/activities/act6-3.webp', alt: 'AI Generated Application showcase 3' },
    ],
    embed: {
      title: 'AI Generated Learning Application Demo',
      previewUrl: 'https://drive.google.com/file/d/1KpKaFsEJnPidmNyj8U_9NT_s6skyl_zp/preview',
      externalUrl: 'https://drive.google.com/file/d/1KpKaFsEJnPidmNyj8U_9NT_s6skyl_zp/view?usp=sharing',
      label: 'Watch App Demo',
    },
  },
  {
    id: 7,
    number: '07',
    title: 'Oral Recitation',
    category: 'speaking-advocacy',
    formatLabel: 'Oral Recitation · Gallery',
    badge: 'Midterm Review · Active Recall',
    thumbnail: '/images/activities/act7-1.webp',
    description:
      'This activity reflects preparation and active recall through a comprehensive review of all midterm topics prior to the oral recitation. During the session, responses were delivered with confidence by drawing directly on retained knowledge and core understanding of the subject matter.',
    images: [
      { src: '/images/activities/act7-1.webp', alt: 'Oral Recitation midterm session 1' },
      { src: '/images/activities/act7-2.webp', alt: 'Oral Recitation participation 2' },
    ],
  },
  {
    id: 8,
    number: '08',
    title: 'Seminar-Workshop “Navigating The Digital Age”',
    category: 'seminars-modules',
    formatLabel: 'Seminar · Certificate',
    badge: 'Sorsogon State University · Certificate',
    thumbnail: '/images/activities/act8-cert.webp',
    description:
      'This activity highlights participation in the seminar-workshop titled “Navigating the Digital Age,” which featured Sir Jake Asis as one of the resource speakers. Being one of only two students from UCN to attend the seminar at Sorsogon State University served as a valuable privilege that offered deeper exposure to academic discussions and practical insights on adapting to today’s digital landscape.',
    images: [
      { src: '/images/activities/act8-cert.webp', alt: 'Certificate of Participation — Navigating the Digital Age (Oct 17, 2026)' },
    ],
    metaTags: ['October 17, 2026', 'Sorsogon State University', '1 of 2 UCN Representatives'],
  },
  {
    id: 9,
    number: '09',
    title: 'Online Community of Learning Through FutureLearn',
    category: 'seminars-modules',
    formatLabel: 'FutureLearn · Verified PDF',
    badge: 'Arden University · Verified Certificate',
    thumbnail: '/images/activities/act9-cert-preview.webp',
    description:
      'This activity highlights independent professional development through enrolling in and completing an online course on FutureLearn within a single day. Engaging with the platform’s online learning community provided a wealth of practical advice, shared experiences, and diverse perspectives from fellow learners and educators.',
    images: [
      { src: '/images/activities/act9-cert-preview.webp', alt: 'FutureLearn Certificate of Achievement — Arden University' },
    ],
    doc: {
      title: 'FutureLearn Certificate — Mindset for Success (PDF)',
      url: '/docs/act9-futurelearn-cert.pdf',
      type: 'pdf',
      downloadName: 'FutureLearn-Certificate-Allyssa-Mira.pdf',
    },
    externalLink: {
      url: 'https://www.futurelearn.com/certificates/gmusq0s',
      label: 'Verify Certificate',
    },
    metaTags: ['Arden University', 'Issued Sept 25, 2026', 'Completed in 1 Day'],
  },
  {
    id: 10,
    number: '10',
    title: 'World Café',
    category: 'speaking-advocacy',
    formatLabel: 'World Café · Gallery',
    badge: 'Table Host · Bloom’s Digital Taxonomy',
    thumbnail: '/images/activities/act10-1.webp',
    description:
      'This activity highlights collaborative peer learning through a World Café session, where I served as one of the table hosts responsible for explaining Bloom’s Digital Taxonomy. Presenting the framework to each rotating group fostered confidence and pride in clearly sharing my knowledge and understanding of how cognitive skills align with modern digital tools.',
    images: [
      { src: '/images/activities/act10-1.webp', alt: 'World Café table discussion on Bloom’s Digital Taxonomy 1' },
      { src: '/images/activities/act10-2.webp', alt: 'World Café collaborative group rotation 2' },
    ],
  },
  {
    id: 11,
    number: '11',
    title: 'Innovative Technologies for Teaching, Learning, and Assessment',
    category: 'seminars-modules',
    formatLabel: 'Unit 6 · Score 6/6 PDF',
    badge: 'Unit 6 · 5/5 Tasks · 6/6 Score',
    thumbnail: '/images/activities/act11-preview.webp',
    description:
      'This activity highlights the completion of the module “Innovative Technologies for Teaching, Learning, and Assessment,” achieving 5 out of 5 required tasks and earning a 6/6 score on the knowledge check. Following this milestone, a personal reflection was written at the end to synthesize key takeaways on integrating innovative tools into instruction and student assessment.',
    images: [
      { src: '/images/activities/act11-preview.webp', alt: 'Unit 6 Innovative Technologies submission checklist and score' },
    ],
    callout: {
      label: 'Unit 6 Reflection Plan',
      text: 'In my class on Food and Beverage Services, I will pilot performance-based assessment with a digital rubric—grading online video demonstrations with an online rubric and live classroom demonstrations using the exact same printed rubric.',
    },
    doc: {
      title: 'Unit 6: Innovative Technologies Submission (PDF)',
      url: '/docs/act11-innovative-tech.pdf',
      type: 'pdf',
      downloadName: 'Unit6-Innovative-Technologies.pdf',
    },
    metaTags: ['5/5 Done', 'Knowledge Check: 6/6'],
  },
  {
    id: 12,
    number: '12',
    title: 'Social, Ethical, and Legal Responsibilities in Technologies Use',
    category: 'seminars-modules',
    formatLabel: 'Unit 7 · Score 7/7 PDF',
    badge: 'Unit 7 · 6/6 Tasks · 7/7 Score',
    thumbnail: '/images/activities/act12-preview.webp',
    description:
      'This activity highlights the completion of the module “Social, Ethical, and Legal Responsibilities in Technology Use,” achieving 6 out of 6 required tasks and earning a 7/7 score on the knowledge check. Following this accomplishment, a personal reflection was written at the end to synthesize key insights on responsible digital citizenship, ethical standards, and legal compliance in educational technology.',
    images: [
      { src: '/images/activities/act12-preview.webp', alt: 'Unit 7 Social, Ethical, and Legal Responsibilities submission' },
    ],
    callout: {
      label: 'Unit 7 Digital Wellness Pledge',
      text: 'Practicing Digital Wellness and Mindfulness by consciously setting aside at least 30 minutes each evening to disconnect entirely from screens—recharging focus and staying fully present.',
    },
    doc: {
      title: 'Unit 7: Social, Ethical, and Legal Responsibilities (PDF)',
      url: '/docs/act12-social-ethical.pdf',
      type: 'pdf',
      downloadName: 'Unit7-Social-Ethical-Legal.pdf',
    },
    metaTags: ['6/6 Done', 'Knowledge Check: 7/7'],
  },
  {
    id: 13,
    number: '13',
    title: 'Week Talk “Deal or No Deal”',
    category: 'speaking-advocacy',
    formatLabel: 'Deal or No Deal · Gallery',
    badge: 'Briefcase #17 · Public Speaking Milestone',
    thumbnail: '/images/activities/act13-1.webp',
    description:
      'This activity highlights overcoming a major personal fear during the semester through an interactive “Deal or No Deal” speaking challenge. By selecting briefcase number 17 and answering the question behind it with confidence—drawing directly on retained knowledge and course learnings—this experience stands out as a proud personal milestone and achievement in public speaking.',
    images: [
      { src: '/images/activities/act13-1.webp', alt: 'Week Talk Deal or No Deal Briefcase 17 speaking challenge 1' },
      { src: '/images/activities/act13-2.webp', alt: 'Week Talk Deal or No Deal classroom milestone 2' },
    ],
  },
  {
    id: 14,
    number: '14',
    title: 'Advocacy Campaign — “Unplug to Reconnect”',
    category: 'speaking-advocacy',
    formatLabel: 'Advocacy Film · Drive Video',
    badge: 'Digital Citizenship Film · 4 Production Roles',
    thumbnail: '/images/activities/act14-1.webp',
    description:
      'This activity highlights the creation of a Digital Citizenship advocacy campaign titled “Unplug to Reconnect,” in which I served as the scriptwriter, videographer, director, and editor. The campaign emphasizes the importance of being genuinely present with loved ones during every occasion—not just during the Christmas season—promoting mindful, balanced, and responsible technology use in everyday life.',
    images: [
      { src: '/images/activities/act14-1.webp', alt: 'Unplug to Reconnect advocacy production frame 1' },
      { src: '/images/activities/act14-2.webp', alt: 'Unplug to Reconnect advocacy production frame 2' },
      { src: '/images/activities/act14-3.webp', alt: 'Unplug to Reconnect advocacy production frame 3' },
    ],
    metaTags: ['Scriptwriter', 'Videographer', 'Director', 'Editor'],
    embed: {
      title: '“Unplug to Reconnect” — Digital Citizenship Advocacy Video',
      previewUrl: 'https://drive.google.com/file/d/1YPworJtvePinekw-0ibPjM8bR8cjXIam/preview',
      externalUrl: 'https://drive.google.com/file/d/1YPworJtvePinekw-0ibPjM8bR8cjXIam/view?usp=sharing',
      label: 'Watch Advocacy Video',
    },
  },
];

export const REFLECTION_DATA = {
  title: 'Overall Reflection',
  subtitle: 'PCK 2: Technology for Teaching and Learning 1',
  pullQuote:
    '“Technology is only as meaningful as the intention, creativity, and ethics behind the person using it—and teaching with technology is really about connecting content, pedagogy, and learners.”',
  paragraphs: [
    'When I started PCK 2: Technology for Teaching and Learning 1, I honestly thought the subject would mostly be about learning how to operate apps, platforms, and digital tools. Over time, my perspective shifted. Through this course, I realized that technology is only as meaningful as the intention, creativity, and ethics behind the person using it—and that teaching with technology is really about connecting content, pedagogy, and learners. Tools can speed up planning, bring ideas to life visually, and make learning more interactive, yet they never replace human judgment, empathy, and genuine care for the students on the other side of the screen.',
    'On a personal level, this subject challenged me in ways I did not expect. There were moments when I felt nervous, uncertain, and hesitant to step forward—especially when speaking in front of others or stepping into spaces that felt bigger than my comfort zone. Still, pushing through that fear taught me that growth rarely feels comfortable at the beginning. Every time I chose to trust my preparation, share what I knew, and speak up despite my nerves, I felt my confidence quietly build. I became proud not just of completing requirements, but of proving to myself that I am capable of leading, adapting, and rising to the moment.',
    'Most of all, PCK 2: Technology for Teaching and Learning 1 taught me that balanced and responsible technology use begins with self-awareness. In a world where screens easily capture our attention, being mindful of our digital habits—and knowing when to step back so we can truly be present with the people around us—matters deeply. Leaving this course, I feel grateful, empowered, and grounded: ready to use technology thoughtfully as a future educator, while never losing sight of real human connection.',
  ],
  takeaways: [
    {
      num: '01',
      title: 'Pedagogy Over Tools',
      text: 'Apps accelerate prep and bring concepts alive, but empathy, human judgment, and clear instructional purpose remain irreplaceable.',
    },
    {
      num: '02',
      title: 'Confidence Beyond Comfort',
      text: 'Stepping up in oral recitations, World Café hosting, and Deal or No Deal proved that preparation turns fear into leadership.',
    },
    {
      num: '03',
      title: 'Mindful Digital Balance',
      text: 'Responsible technology use starts with self-awareness—knowing when to unplug so real human connection always comes first.',
    },
  ],
};

export const AUTHOR_DATA = {
  title: 'About the Author',
  introParagraphs: [
    'Hello! A little bit about me—my name is Allyssa V. Mira. I am 24 years old, a proud Sagittarius, and the second of four siblings. True to my Sagittarius spirit, I have a natural love for adventure, curiosity, and exploring new experiences that help me grow both personally and creatively.',
    'Outside of academics, I truly enjoy recreational activities and simple moments that bring me peace of mind—whether it is taking a quiet walk on my own, enjoying some well-deserved “me time,” or sharing meaningful bonding moments with the small, trusted circle of people closest to my heart. At home, I love expressing my creativity by cooking or doing my makeup on a random day just for fun. Looking ahead, one of my personal dreams is to go on a real hiking adventure and take in the view from the top.',
  ],
  traits: [
    '24 Years Old',
    'Sagittarius',
    '2nd of 4 Siblings',
    'Cooking & Makeup Creative',
    'Future Mountain Hiker',
  ],
  faithLead: 'Above all, my faith keeps me grounded through every challenge, milestone, and new chapter I step into:',
  scriptureVerse: '“I can do all things through Christ who strengthens me.”',
  scriptureRef: 'Philippians 4:13',
  photos: [
    {
      src: '/images/author/01-childhood.webp',
      alt: 'Allyssa V. Mira childhood graduation portrait',
      caption: 'Where the Dream Began',
    },
    {
      src: '/images/author/02.webp',
      alt: 'Allyssa V. Mira fun run along the bridge',
      caption: 'Fun Run for a Cause – Camarines Norte',
    },
    {
      src: '/images/author/03.webp',
      alt: 'Allyssa V. Mira personal moment 2',
      caption: 'Simple Joy',
    },
    {
      src: '/images/author/04.webp',
      alt: 'Allyssa V. Mira personal moment 3',
      caption: 'Wizarding World · Acquaintance Party',
    },
    {
      src: '/images/author/05.webp',
      alt: 'Allyssa V. Mira personal moment 4',
      caption: 'Creative & Free',
    },
    {
      src: '/images/author/06.webp',
      alt: 'Allyssa V. Mira personal moment 5',
      caption: 'Everyday Glow',
    },
    {
      src: '/images/author/07.webp',
      alt: 'Allyssa V. Mira personal moment 6',
      caption: 'LakaRun for Christ',
    },
    {
      src: '/images/author/08.webp',
      alt: 'Allyssa V. Mira personal moment 7',
      caption: 'Where the Wind Feels Lighter',
    },
    {
      src: '/images/author/09.webp',
      alt: 'Allyssa V. Mira personal moment 8',
      caption: 'Peace of Mind',
    },
    {
      src: '/images/author/10-mountain.webp',
      alt: 'Allyssa V. Mira overlooking a scenic mountain ridge',
      caption: 'Chasing Mountain Views',
    },
  ],
  endOfPictureTitle: 'At the End of Picture',
  endOfPictureText:
    'When I’m taking a break from projects, you can usually find me catching up on PBB: Collab 3.0 or unwinding with a playlist of OPM songs whenever I’m lost in my own thoughts. My ideal comfort combo is a plate of chicken wings paired with an ice-cold soda—though I’m always craving something spicy, sour, or salty. Whenever I need to recharge, my favorite place to be is up in the mountains taking in a wide, scenic view. Outside of that, I’m all about the colors amethyst and Barbie pink.',
  favorites: [
    'PBB: Collab 3.0',
    'OPM Playlist',
    'Chicken Wings & Ice-Cold Soda',
    'Spicy · Sour · Salty',
    'Scenic Mountain Views',
    'Amethyst & Barbie Pink',
  ],
};
