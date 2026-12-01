// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Sharanya Chaudhuri',
  firstName: 'Sharanya',
  photo: 'pfp.jpeg',
  tagline: 'Product manager in the making, at the intersection of engineering, design, and business.',
  bio: "Hi! My name is Sharanya, and I'm passionate about the intersection of engineering, design, and business. You can often find me vibe coding, trying out new digital products every day, whether in cloud, fintech, or entertainment. If I'm not doing that, I'm probably watching a Pixar animated film and writing a movie review on it.",
  degreeLine: ['M.S., Information Systems', 'New York University, Courant & Stern', 'Class of 2028'],
  resume: 'Sharanya_Chaudhuri_Resume.pdf',
}

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'case-studies', label: 'Case studies' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const education = {
  intro: 'Where the interest started, and what it grew into.',
  schools: [
    {
      school: 'New York University (Courant & Stern)',
      dates: '2026 – 2028',
      degree: 'Master of Science, Information Systems',
      coursework: [
        { term: 'Semester I', courses: ['Marketing', 'Fundamentals of Algorithms', 'Database Systems'] },
      ],
      reflection:
        'I chose Information Systems at NYU because it blends technology with business: the coursework here is helping me sharpen both my business thinking and technical ability, which will help me become a better product manager.',
    },
    {
      school: 'K J Somaiya College of Engineering',
      dates: '2022 – 2026',
      degree: 'Bachelor of Technology, Information Technology',
      coursework: [
        { term: 'Semester I', courses: ['Applied Mathematics-I', 'Engineering Chemistry', 'Engineering Drawing', 'Elements of Electrical and Electronics Engineering', 'Programming in C', 'Workshop-I'] },
        { term: 'Semester II', courses: ['Applied Mathematics-II', 'Engineering Physics', 'Engineering Mechanics', 'Environment and Technology', 'Python Programming', 'Communication Skills', 'Workshop-II'] },
        { term: 'Semester III', courses: ['Discrete and Applied Mathematics', 'Data Structures', 'Database Management Systems', 'Digital Systems', 'Data Communication and Networking', 'Programming (Java/Python)'] },
        { term: 'Semester IV', courses: ['Probability, Statistics and Optimization Techniques', 'Information Theory and Coding', 'Analysis of Algorithms', 'Advanced Databases', 'Competitive Programming', 'Web Programming – I'] },
        { term: 'Semester V', courses: ['Theory of Computation', 'Operating Systems', 'Information and Network Security', 'UI Programming', 'Web Programming – II (Server Side)'] },
        { term: 'Semester VI', courses: ['Object Oriented Software Engineering', 'Modeling and Simulation', 'Cloud Computing', 'Internet of Things', 'Mini Project'] },
        { term: 'Semester VII', courses: ['Software Testing and Quality Assurance', 'Digital Marketing', 'DevOps'] },
        { term: 'Semester VIII', courses: ['6-month CO-OP at Engaze as a Product Management Intern'] },
      ],
      reflection:
        'K.J. Somaiya paved the way for my interest in product management: exploring software, data, and design during my undergrad showed me how to blend creativity with technical knowledge to build user-friendly products.',
    },
  ],
  clubs: [
    {
      name: 'KJSCE Codecell',
      org: 'Official Technical Club, K.J. Somaiya',
      dates: 'Aug 2023 – Feb 2024',
      role: 'Creative Head',
      summary:
        'Led the creative team for building websites and UI for student clubs, and drove execution of multiple college-level tech events, including the flagship event Devopia.',
      points: [
        'Designed and developed websites, UI, and creative assets for student clubs',
        'Led the creative team and coordinated cross-team execution for college-level tech events with 150+ participants',
        "Spearheaded Devopia, the club's flagship event, which drew 300+ participants from across India and featured industry-level judges who went on to hire top contestants for internships at their firms",
      ],
    },
    {
      name: 'Insignia',
      org: 'Art Club, K.J. Somaiya',
      dates: 'Oct 2022 – June 2023',
      role: 'Member',
      summary:
        "Contributed as an art club member, creating decorative material for Somaiya's official fest Symphony and other college events.",
      points: [
        "Painted and designed decorative material for Symphony, Somaiya's official college fest",
        'Contributed artwork and creative material for various college events throughout the year',
      ],
    },
  ],
  hackathons: [
    {
      name: 'Myntra HackerRamp Hackathon',
      dates: 'Jul 2024',
      team: 'Team: Definitely',
      badge: 'Semi-finalist',
      problem:
        "Myntra wasn't effectively reaching or engaging Gen Z shoppers, leading to poor product visualization, disorganized wishlists, low interactivity, an authenticity gap in trends, and weak personalization, driving high bounce rates and low retention.",
      solution: [
        'Cartina: AI mascot delivering personalized nudges (discount alerts, stock updates) to boost engagement and retention',
        'Myntra StyleBoard: Shareable, Pinterest-style moodboards with direct checkout integration',
        'Style Stories: Trend history and styling tips to make discovery feel authentic, not just algorithmic',
        'AR Try-On: Selfie-based outfit fitting using Unity/ARKit/ARCore to boost purchase confidence',
        'Spotlight Week Trend: ML-driven weekly outfit recommendations based on user behavior',
      ],
      outcome:
        'Reached the semi-finals; projected impact of 10% lower bounce rate, 15% higher retention, and 12% more conversions.',
    },
    {
      name: 'Smart India Hackathon (SIH)',
      dates: 'Sep 2023',
      badge: 'Finalist',
      problem:
        'Artisans in rural and border regions of India, many affected by ongoing conflict, had no way to sell their products online, leading to a steady loss of livelihood, worsened by low connectivity and limited English proficiency.',
      solution: [
        'Low-bandwidth e-commerce platform that syncs and uploads listings automatically whenever internet access is available',
        'AI-powered text enhancement that turns simple artisan inputs into polished product descriptions',
        "Wholesale retailer dashboard to buy in bulk and track each artisan's sales, popularity, and production time",
      ],
      outcome:
        'Selected as a finalist, with AI-powered image-based descriptions and offline-first uploads as the core innovation, aimed at connecting artisans to buyers in more developed regions and restoring their livelihoods.',
    },
  ],
}

export const experience = {
  intro: 'See how the experiences below sparked my passion for product management.',
  jobs: [
    {
      company: 'Engaze',
      role: 'Product Management Intern',
      dates: 'Jan 2026 – June 2026',
      responsibility:
        "I owned two workstreams simultaneously: a client project delivering an AI-powered debtor collection and dispute-flagging system, and Engaze's flagship product end-to-end. My role spanned translating stakeholder needs into feature-level PRDs, running user research and competitor analysis to shape the roadmap, and coordinating design, engineering, and AI/ML through to launch.",
      team: [
        'Client project: 2 designers, 2 developers, 1 AI/ML engineer',
        'Flagship product: 2 designers, 3 developers, 2 AI/ML engineers',
      ],
      workingStyle:
        'I start by collecting requirements directly from stakeholders, then bring that back to the design and engineering team to pressure-test technical and design feasibility. Once the direction is clear, I prototype a rough version of the idea myself in Claude Code, hand it to designers to refine, and only then pass it to developers to build. I intentionally sequence the work so design stays ahead of everything else, with backend and frontend following, while AI/ML development runs in parallel with frontend and backend rather than blocking either. Throughout, I set reasonable deadlines for all developers and designers in Plane, maintaining and planning weekly sprints to keep everyone aligned and on track.',
      shipped: [
        "Shipped both the client's AI-powered debtor collection/dispute-flagging system and Engaze's flagship product, an AI-powered team collaboration platform, within a 3-month deadline",
        'Ran 50+ user surveys and 30+ competitor analyses to inform the product direction',
        'Executed 100+ tests across both products before launch',
      ],
      metrics: [
        { value: '2', label: 'Products shipped' },
        { value: '50+', label: 'User surveys' },
        { value: '30+', label: 'Competitor analyses' },
        { value: '100+', label: 'Tests executed' },
        { value: '3 mo', label: 'Delivery timeline' },
      ],
    },
    {
      company: 'PwC',
      role: 'AI/ML Intern',
      dates: 'June 2025 – July 2025',
      responsibility:
        'My responsibility was to ideate and build AI/ML solutions for client problem statements, working directly with clients to understand their needs, and with my team to design and deliver solutions that fit each problem.',
      workingStyle:
        "I started by deeply understanding the client's problem through open communication, keeping them in the loop throughout the process rather than only delivering on the deadline day without knowing if they were satisfied with progress. Since I didn't always know the pain points upfront, I conducted market research to identify where AI could reduce manual effort. Whenever a technical constraint came up, I communicated it directly with the client for clarification instead of making assumptions. I collaborated with my team to first build a working prototype, delivered it to the client for feedback, and only built out the full-scale model once I had client approval. I believe every problem calls for a different AI approach, so I'd research how others were solving similar problems and design the solution to genuinely fit the specific problem statement, rather than applying a one-size-fits-all method.",
      shipped: [
        "Built an LLM-powered automation system using n8n for D'Décor, enabling NLP-based search across enterprise product catalogs; reduced search time by 18% and improved retrieval accuracy by 10%",
        'Designed AI-powered onboarding and KYC validation pipelines using Python, applying data architecture decisions for Reserve Bank of India workflows to improve accuracy and reduce manual effort',
      ],
      learned:
        'This internship taught me how to integrate AI and machine learning to solve complex, manual problems and make the user experience for a product much better.',
      metrics: [
        { value: '18%', label: 'Search time reduced' },
        { value: '10%', label: 'Retrieval accuracy gain' },
        { value: '2', label: 'AI systems shipped' },
      ],
    },
    {
      company: 'EY',
      role: 'Digital Transformation Intern',
      dates: 'June 2024 – Aug 2024',
      responsibility:
        'Conducted customer research for Legrand to uncover user needs, translating insights into product specs and data architecture for an AI-powered knowledge retrieval system, and engineered an Angular 14 helpdesk platform to boost customer success, combining user research and analytical tracking while managing multiple cross-functional workstreams.',
      workingStyle:
        "I started by gathering information about the client's existing product, extracting data from their database using SQL to understand where it was falling short. From there, I proposed ideas to the client on how to improve their platform. I also ran market analysis to understand what competitors were doing and who the target market for the product actually was, and used both to shape whatever solution was most suitable for the client's specific situation.",
      shipped: [
        'Delivered product specs and data architecture for an AI-powered knowledge retrieval system for Legrand',
        'Engineered an Angular 14 helpdesk platform that improved customer success through combined user research and analytical tracking',
      ],
      metrics: [{ value: '2', label: 'Products digitally transformed' }],
    },
  ],
}

export const caseStudies = {
  intro: 'Product thinking, worked through in writing.',
  items: [
    {
      tag: 'Product strategy',
      title: 'Same Feature, Different Feel',
      subtitle: 'What Messaging Design Says About an App',
      link: 'https://medium.com/@sharanyachaudhuri/same-feature-different-feel-62abea11ce0b?sharedUserId=sharanyachaudhuri',
      about:
        'A look at how messaging, usually the most overlooked feature in an app, is actually shaped by each product\'s core strategy. Using WhatsApp, Instagram, Hinge, and Discord, the study shows how the same basic feature (sending a message) is designed completely differently depending on what each app is trying to achieve.',
      inspired:
        "This came from a real project with a batchmate during undergrad. We were building a social gathering app that helped people going to the same event, like a concert or comedy show, find each other and meet up. He wanted the chat to feel like Discord, since he used it daily. But studying Discord's system, I realized it was the wrong model: Discord keeps people engaged inside the app, while our app's whole goal was to get people to meet in person. That mismatch is what pushed me to dig deeper into messaging design and how it shapes user behavior, leading to this case study.",
      emphasizes:
        "That messaging isn't just a utility: it's a direct reflection of product strategy. Hinge restricts chat to push users off the app; Discord makes messaging the core experience to keep users on it. Small design choices like these quietly drive retention, engagement, and growth.",
      impression:
        "Shows I can look past a feature's surface and understand the business thinking behind it, a key product management skill.",
      methodology: [
        'Compared messaging design across 4 platforms using 250+ observations',
        "Analyzed UI/UX choices against each platform's product vision",
        'Backed the analysis with real engagement and growth data',
        'Applied the framework to a real app to test if the insight held up',
      ],
    },
    {
      tag: 'Micro-detailing',
      title: 'How a Tiny Missing Button Breaks the Flow',
      subtitle: 'A Micro-Detail That Impacts Product Experience',
      link: 'https://medium.com/@sharanyachaudhuri/how-a-tiny-missing-button-breaks-the-flow-a-micro-detail-that-impacts-product-experience-4f3218e92dd2?sharedUserId=sharanyachaudhuri',
      about:
        "A close look at LinkedIn's Easy Apply feature, specifically the missing delete button for resumes, and how one small missing detail creates real friction in a high-stakes moment like a job application. The study breaks down why this gap exists, what it costs users, and how to fix it.",
      inspired:
        'This came directly from my own experience using LinkedIn. While applying to roles, I kept running into friction with the Easy Apply flow: outdated or misnamed resumes cluttering the upload dropdown, with no way to delete them without exiting the application and digging through Settings. That everyday frustration made me want to break down why this gap existed and what it would take to fix it.',
      emphasizes:
        "That small UI details, like a missing delete button, aren't just cosmetic gaps. They directly affect completion rates, user confidence, and trust, especially in high-pressure flows like job applications where users have little patience for friction.",
      impression:
        'Shows I can spot friction most users overlook, back it up with real user complaints and data, and reason through both the product trade-offs and technical feasibility of a fix, not just flag a problem.',
      methodology: [
        'Identified the friction point through direct product usage and real user complaints (Reddit, Quora threads)',
        'Quantified impact using existing UX research and benchmark statistics',
        'Designed a hypothetical A/B test to validate the proposed fix, including hypothesis, sample size, and guardrails',
        'Evaluated technical feasibility and backend architecture to confirm the fix was implementable, not just desirable',
      ],
    },
  ],
}

export const projects = {
  intro: "Things I've built, end to end.",
  items: [
    {
      name: 'MosqDetect',
      subtitle: 'Smart Drone Surveillance for Mosquito Vector Analysis',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch/TensorFlow', 'Semantic Segmentation', 'DBSCAN (Scikit-learn)', 'Folium / QGIS / GeoPandas', 'Roboflow / LabelImg'],
      problem:
        'Mosquito-borne diseases like dengue, malaria, and chikungunya remain a major public health risk, especially in dense urban regions. Traditional vector surveillance relies on manual field inspection (checking tires, drains, tanks, and containers by hand), which is slow, labor-intensive, limited in coverage, and offers no geospatial intelligence to help authorities prioritize which areas to act on first.',
      solution:
        "MosqDetect is an AI-driven surveillance system that replaces manual inspection with drone-based imaging and computer vision. It automatically detects mosquitoes, mosquito swarms, and breeding-site containers in aerial and ground-level photos, flags stagnant water even when it's not sitting in an obvious container, and plots every detection on a geotagged map so health authorities can see exactly where the risk is concentrated.",
      tech: [
        'Trained a YOLOv8 object detection model to identify mosquitoes, mosquito swarms, and five breeding-container subclasses (tires, bottles, drainage inlets, coconut shells, vases) from drone and ground-level images, using LabelImg and Roboflow for annotation and dataset management.',
        'Built a semantic segmentation module to detect stagnant water surfaces directly, so the system still flags risk even when no container is visible in frame.',
        'Fused detection and segmentation outputs into a single risk representation, then used OpenCV for image preprocessing (resizing, normalization, noise reduction) to standardize input quality across devices.',
        'Parsed EXIF metadata from each image to extract GPS coordinates, altitude, and timestamp, binding every detection to a precise real-world location.',
        'Applied DBSCAN clustering (Scikit-learn) to group nearby detections into hotspots, then rendered them as interactive heatmaps using Folium, QGIS, and GeoPandas for municipal-style geospatial reporting.',
      ],
      outcome:
        'Delivered a working end-to-end pipeline, from raw drone image to geotagged hotspot heatmap. The YOLOv8 model reached its strongest performance on breeding-site containers (mAP@0.5 of 0.385, precision climbing to 0.85-1.00 at higher confidence thresholds), with stable loss convergence and no overfitting across training and validation. Detection held up across cluttered outdoor scenes, varied lighting, and partial occlusion, though the smallest class, individual mosquitoes, remained the hardest to detect reliably given their size.',
      impact:
        'A system like this cuts down the manual labor municipal vector-control teams spend walking door to door, while extending coverage to rooftops, construction sites, and other spots inspectors rarely reach. Instead of reacting after an outbreak is reported, authorities get a live, prioritized map of where breeding risk is concentrated, turning surveillance into something proactive. The modular pipeline is also a natural foundation for future work: IoT sensor integration, predictive outbreak modeling, and real-time drone deployment as part of broader smart-city public health infrastructure.',
    },
  ],
}

export const contact = {
  intro: 'The fastest way to reach me: pick whichever feels natural.',
  channels: [
    {
      kind: 'Email',
      handle: 'sharanyachaudhuri@gmail.com',
      href: 'mailto:sharanyachaudhuri@gmail.com',
      note: 'Best for anything detailed: a role, a project, a question.',
      cta: 'Send an email',
      copy: true,
    },
    {
      kind: 'LinkedIn',
      handle: '@sharanya-chaudhuri',
      href: 'https://www.linkedin.com/in/sharanya-chaudhuri-322079253/',
      note: 'Where I post about product, internships, and what I’m building.',
      cta: 'Visit profile',
    },
    {
      kind: 'Instagram',
      handle: '@sharanyaaachaudhuri',
      href: 'https://www.instagram.com/sharanyaaachaudhuri/',
      note: "More personal: if you're looking for a good curly hair routine, you can check out my page.",
      cta: 'Visit profile',
    },
  ],
}
