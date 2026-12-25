export interface Project {
  title: string
  subtitle: string
  description: string
  image: string
  /** Extra screenshots shown below the main image in the project panel. */
  gallery?: { src: string; alt: string }[]
  link: string
  /** Shown in Selected work on the homepage; every project is listed on /projects. */
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'RoadWatch',
    subtitle: 'Live Traffic Dashboard for Perth',
    description:
      'RoadWatch is a live traffic dashboard for Perth and Western Australia. It brings traffic flow, road closures, incidents, and community reports together on a 3D map, with congestion history, place search, and a route planner that flags reports along the way. Built with PHP, MySQL, JavaScript, Tailwind CSS, and MapLibre GL JS, using TomTom and Main Roads WA data.',
    image: '/RoadWatch/dashboard-dark.webp',
    gallery: [
      { src: '/RoadWatch/dashboard-light.webp', alt: 'RoadWatch dashboard in the light theme' },
      { src: '/RoadWatch/satellite-3d.webp', alt: '3D buildings over satellite imagery of Perth CBD' },
      { src: '/RoadWatch/route.webp', alt: 'Route planner comparing routes from Perth Airport to Fremantle' },
      { src: '/RoadWatch/search.webp', alt: 'Search suggestions for places and live reports' },
      { src: '/RoadWatch/mobile.webp', alt: 'RoadWatch on a phone' },
    ],
    link: 'https://github.com/sharkspin06/RoadWatch',
    featured: true,
  },
  {
    title: 'Books2Go',
    subtitle: 'Book Checkout System',
    description:
      'Books2Go is a user-friendly system designed to streamline the process of borrowing and returning books. It allows users to search for available books, check them out, and manage their borrowing history, while administrators can easily track inventory and oversee user activity.',
    image: '/books2go.png',
    gallery: [
      { src: '/Books2go/home.webp', alt: 'Books2Go homepage with search and the book catalog' },
      { src: '/Books2go/category.webp', alt: 'Books2Go catalog filtered to storybooks' },
      { src: '/Books2go/borrow.webp', alt: 'Choosing how many copies of a book to add to the cart' },
      { src: '/Books2go/help.webp', alt: 'Books2Go user manual' },
      { src: '/Books2go/mobile.webp', alt: 'Books2Go on a phone' },
    ],
    link: 'https://lightgoldenrodyellow-ram-782285.hostingersite.com/',
    featured: true,
  },
  {
    title: 'Cinephile',
    subtitle: 'Film-Lover Dating & Community Platform',
    description:
      'Cinephile ka ba? is a platform for film lovers in the Philippines to connect through their favorite movies. Users build profiles around the films they love and discover nearby cinephiles who share their taste. Currently open for early access through its beta program.',
    image: '/cinephile.png',
    link: 'https://cinephileph.website',
    featured: true,
  },
  {
    title: 'Pokemon Snake',
    subtitle: 'Interactive Game Built with React & Firebase',
    description:
      'A classic Snake Game created using React and Firebase. Features smooth gameplay mechanics, score tracking, and real-time leaderboard functionality. Built to demonstrate proficiency in React state management and Firebase integration.',
    image: '/snake.png',
    link: 'https://snakegame-ni-pj.vercel.app/',
    featured: true,
  },
  {
    title: 'Citizens Charter',
    subtitle: 'Service Management System',
    description:
      'Citizens Charter is a digital service management system that helps streamline government or public service operations. It allows citizens to view available services, submit requests, and track their status. Administrators can manage service listings, handle incoming requests, and improve service delivery transparency and efficiency.',
    image: '/citizenscharter.png',
    link: 'https://white-gazelle-641091.hostingersite.com/',
  },
  {
    title: 'Weather Monitoring System',
    subtitle: 'IoT Project with Python & Raspberry Pi',
    description:
      'A commissioned weather monitoring and sensor system built using Python and Raspberry Pi. The system collects real-time environmental data including temperature, humidity, and atmospheric pressure, providing accurate weather monitoring capabilities.',
    image: '/weathering.png',
    link: '',
  },
  {
    title: 'Pet Care Tracker',
    subtitle: 'Pet Management Application',
    description:
      "Pet Care Tracker is a comprehensive application built with React.js that helps pet owners manage their pets' health and daily care routines. Track feeding schedules, vet appointments, medications, and important milestones all in one convenient place.",
    image: '/petcare.png',
    link: 'https://petcare-tracker.vercel.app/',
  },
  {
    title: 'Hand Gesture Recognition',
    subtitle: 'Fun Machine Learning Project with Python & MediaPipe',
    description:
      "A fun small project exploring machine learning using Python and MediaPipe Hands. This project demonstrates real-time hand gesture recognition capabilities. Lately, I've been exploring machine learning and I've been planning to expand my knowledge by adding custom gestures to make the system more versatile and interactive.",
    image: '/hand.png',
    link: '',
  },
]

export const EMAIL = 'pjv0607@gmail.com'

export const socials = [
  { label: 'GitHub', href: 'https://github.com/sharkspin06' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pj-valencia-3b3801407' },
  { label: 'Instagram', href: 'https://www.instagram.com/trumanburgundy/' },
  { label: 'Facebook', href: 'https://www.facebook.com/trumanity06/' },
]

export const experience = [
  {
    role: 'Project Technical Specialist II',
    org: 'DOST-PHIVOLCS',
    points: [
      'Develop new features and maintain existing modules for early-warning web applications, ensuring performance and reliability',
      'Maintain frontend and backend scripts that process monitoring data and drive alerts',
      'Monitor systems around the clock (24/7 support) to keep services online and catch issues early',
      'Manage databases and servers across local, web, and virtual-machine (on-premises) and cloud environments, including backups',
      'Handle software updates, dependency management, and system upgrades to keep systems secure',
      'Work with scientists and end users: run user trainings and support early-warning protocols',
    ],
  },
  {
    role: 'Freelance Programmer',
    org: '2023 – Present',
    points: [
      'Develop and maintain web applications and custom software for clients, from bug fixes and feature work to full builds, with a focus on performance and reliability',
      'Build responsive frontends in React, TypeScript, JavaScript, HTML, and CSS across desktop, tablet, and phone',
      'Integrate RESTful APIs and real-time data feeds (e.g. live leaderboards with Firebase, sensor data from Raspberry Pi edge devices) to power alerts and dashboards',
      'Develop backend services and scripts in Python, Node.js, and PHP, backed by SQL databases',
      'Implement secure user authentication and session management for client systems',
      'Write and maintain tests, use Git-based workflows, and deploy to cloud (AWS, Vercel) and on-premises environments',
      'Set up data logging and monitoring to track system performance and catch issues early',
      'Translate client requirements and Figma designs into working, user-friendly interfaces',
    ],
  },
  {
    role: 'Intern',
    org: 'DepEd SDO San Jose City',
    points: [
      'Assisted in developing and maintaining official websites for the SDO',
      'Worked with a team to troubleshoot and improve site functionality',
      'Gained practical experience in HTML, CSS, JavaScript, and PHP',
    ],
  },
]

export const certifications = [
  { name: 'AWS Cloud Practitioner Essentials', meta: 'AWS Training & Certification · 2026' },
  { name: 'AI Engineer Bootcamp', meta: 'Udemy · 2026' },
  { name: 'AWS Cloud Skills', meta: 'AWS Cloud Academy · 2023' },
  { name: 'Computer Systems Servicing NC II', meta: 'TESDA · 2019' },
]

export const leadership = [
  { name: 'Whitecloak LaunchPad Program', meta: 'Participant · Whitecloak Technologies · 2025' },
  { name: 'Layout / Graphic Artist, Mass Media Committee', meta: 'University Supreme Student Council · 2023' },
]
