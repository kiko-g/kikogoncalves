import Link from "next/link"
import { media } from "@/images/portfolio"
import type { Project, Skill } from "@/types"

export const projectsData: Project[] = [
  {
    pinned: true,
    relevant: true,
    feup: false,
    name: "Price Lens",
    description: (
      <section className="project-card-description">
        Price tracking for Portuguese supermarkets. Helping consumers save money by buying at the right time.
        <p>
          Consumers can save plenty of money at the supermarket by buying at the right time. Price Lens helps with that:
          a free web and mobile app that monitors daily supermarket prices across Portugal's three biggest chains:
          Continente, Auchan, and Pingo Doce.
        </p>
        . Key indicators from Price Lens as of soft launch date (early 2026): • 126,000+ products monitored daily across
        3 chains • ~29,000 automated price checks processed per day • 2,000+ price changes detected every single day
        Core functionality: • Barcode scanner (camera, photo, or manual) for instant in-store price comparison •
        Automated scraping infrastructure collecting and normalizing pricing data from 3 chains daily • Cross-store
        product matching (barcode + canonical product mapping) across 126k+ products • Price history charts (1 week, 1
        month, etc. to full historical range) with trend visualization • Daily price drop detection; hundreds of
        decreases surfaced every day • PWA with offline support and home screen install; works like a native app on
        Android, iOS, and desktop • Product favorites/watchlist with chain and discount filters
      </section>
    ),
    startDate: "2024-12-26",
    endDate: "present",
    repo: "https://github.com/kiko-g/price-lens",
    deployment: "https://price-lens.vercel.app",
    color: "highlight",
    stack: ["React.js", "Typescript", "Tailwind", "Next.js", "Supabase", "PostgreSQL"],
    media: [
      {
        type: "image",
        src: media.priceLens.screenshot1,
      },
      {
        type: "image",
        src: media.priceLens.screenshot2,
      },
      {
        type: "image",
        src: media.priceLens.screenshot3,
      },
      {
        type: "image",
        src: media.priceLens.screenshot4,
      },
      {
        type: "image",
        src: media.priceLens.screenshot5,
      },
      {
        type: "image",
        kind: "mobile",
        src: media.priceLens.screenshot6,
      },
      {
        type: "image",
        kind: "mobile",
        src: media.priceLens.screenshot7,
      },
      {
        type: "image",
        kind: "mobile",
        src: media.priceLens.screenshot8,
      },
    ],
  },
  {
    pinned: false,
    relevant: true,
    status: null,
    feup: false,
    name: "Jumpseller Developer - Themes",
    description: (
      <section className="project-card-description">
        <p>
          I have been working on the Jumpseller platform as a developer since October 2023, creating and maintaining
          themes and their infrastructure for the platform. Jumpseller is an e-commerce platform that allows users to
          create their online store without the need for technical knowledge.
        </p>
        <ul>
          <li>Contributed and developed customizable e-commerce storefront themes.</li>
          <li>
            Developed and improved both a Visual Editor and Code Editor for Jumpseller customers to deeply personalize
            their stores.
          </li>
          <li>
            Revamped the architecture of storefront themes to drive e-commerce innovation, establishing a more flexible
            system for theme development and extensive customization.
          </li>
          <li>Code for this project is private and company-owned.</li>
        </ul>
      </section>
    ),
    startDate: "2023-10-02",
    endDate: "present",
    repo: null,
    deployment: "https://jumpseller.com/sign-up/",
    attachment: "https://modern-sports.jumpseller.com/",
    color: "jumpseller",
    stack: ["Ruby", "Ruby on Rails", "React.js", "Javascript", "Redux", "SQL", "Liquid", "AWS S3"],
    media: [
      {
        type: "image",
        src: media.jumpseller.screenshot1,
      },
      {
        type: "image",
        src: media.jumpseller.screenshot2,
      },
    ],
  },
  {
    pinned: false,
    relevant: true,
    status: null,
    feup: false,
    name: "VS Code Theme: Bagger Flow",
    description: (
      <section className="project-card-description">
        Bagger Flow is a Visual Studio Code Theme with a refined color palette combining elements of other popular
        themes and with a clean and minimal touch of the chef’s touch. Contains carefully customized and exhaustive
        support for JS/TS, JSX/TSX, HTML/CSS and Ruby. It was a long time coming and now it’s finally here. Currently
        available on the{" "}
        <a className="underline" href="https://marketplace.visualstudio.com/items?itemName=kikogoncalves.bagger-flow">
          VS Code Marketplace
        </a>
        .
      </section>
    ),
    startDate: "2024-01-25",
    endDate: "present",
    repo: "https://github.com/kiko-g/bagger-flow-vscode",
    deployment: "https://bagger-flow.vercel.app",
    color: "purple",
    stack: ["Node.js", "JSON"],
    media: [
      {
        type: "image",
        src: media.baggerFlow.screenshot1,
      },
      {
        type: "image",
        src: media.baggerFlow.screenshot2,
      },
    ],
  },
  {
    pinned: true,
    relevant: true,
    status: "beta",
    feup: false,
    name: "BaggerUI",
    description: (
      <section className="project-card-description">
        <p>
          A beautiful collection of copy pasteable and reusable React (Typescript, .tsx) components and snippets.
          Created to address common UI patterns with the goal of continously expanding the library and minimizing the
          need to recode similar things. The code is yours, take it, adapt it and build the project of your dreams with
          a fitting design. Inspired by Shadcn, TailwindUI and HyperUI and Flowbite.
        </p>
      </section>
    ),
    startDate: "2023-07-17",
    endDate: "present",
    repo: "https://github.com/kiko-g/bagger-ui",
    deployment: "https://bagger-ui.vercel.app",
    color: "teal",
    stack: ["React.js", "Next.js", "Typescript", "Tailwind", "Node.js"],
    media: [
      {
        type: "image",
        src: media.baggerui.screenshot1,
      },
      {
        type: "image",
        src: media.baggerui.screenshot2,
      },
      {
        type: "image",
        src: media.baggerui.screenshot3,
      },
      {
        type: "image",
        src: media.baggerui.screenshot4,
      },
      {
        type: "image",
        src: media.baggerui.screenshot5,
      },
    ],
  },
  {
    pinned: false,
    relevant: true,
    status: null,
    feup: false,
    name: "Analytics & UX Dashboard CMF MES",
    description: (
      <section className="project-card-description">
        Dashboard with customized analyitical insights for web components inside Critical Manufacturing&apos;s MES, an
        application used for managing industrial shop floors. The dashboard presents organized data of user behavior
        patterns for developers to improve the usability of MES based on the evidence collected over time.
        <ul>
          <li> Interned at Critical Manufacturing (CMF) within the product dev team.</li>
          <li>
            Collected web analytics and usability metrics for CMF&apos;s Manufacturing Execution System (MES) to enhance
            UI/UX.
          </li>
          <li>
            Developed a custom dashboard with organized data and KPIs from CMF&apos;s MES, offering usability insights
            for its components, which democratizes the UX improvement process by attributing scores to components and
            workflows with varying heuristics.
          </li>
          <li>
            Authored a dissertation on this project to conclude my Master&apos;s Degree, accessible on my website.
          </li>
        </ul>
      </section>
    ),
    startDate: "2023-02-06",
    endDate: "2023-07-01",
    attachment: "https://kikogoncalves/dissertation.pdf",
    repo: "https://github.com/kiko-g/usability-dashboard-mes",
    deployment: "https://usability-dashboard-mes.vercel.app",
    color: "blue",
    stack: ["React.js", "Next.js", "Typescript", "Tailwind", "Angular", "Docker", "Matomo", "SQL"],
    media: [
      {
        type: "image",
        src: media.cmfUx.screenshot1,
      },
      {
        type: "image",
        src: media.cmfUx.screenshot2,
      },
      {
        type: "image",
        src: media.cmfUx.screenshot3,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/246076879-659c8170-4f10-42ec-a67f-03f66dc2e3e7.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: true,
    status: null,
    feup: false,
    name: "Finishers Hub",
    description: (
      <section className="project-card-description">
        Developed and designed a dynamic web platform for entertaining video highlights, evolving from relying on the
        Twitch API for video fetching to AWS S3 storage for better scalability and management. Platform also includes an
        admin dashboard for good content management and stat tracking.
      </section>
    ),
    startDate: "2022-05-01",
    endDate: "2023-08-01",
    repo: "https://github.com/kiko-g/finishershub",
    deployment: "https://finishershub.vercel.app",
    color: "indigo",
    stack: ["React.js", "Next.js", "Typescript", "Tailwind", "AWS S3", "Mongo DB"],
    media: [
      {
        type: "gif",
        src: media.finishersHub.gif1,
      },
      {
        type: "image",
        src: media.finishersHub.screenshot1,
      },
      {
        type: "image",
        src: media.finishersHub.screenshot2,
      },
    ],
  },
  {
    pinned: false,
    relevant: true,
    status: null,
    feup: false,
    name: "Guerner & Irmãos Website",
    startDate: "2023-01-15",
    endDate: "2023-09-28",
    description: (
      <section className="project-card-description">
        Website for Guerner & Irmãos, a textiles, technical fabrics, and building materials company, showcasing their
        products, mission, history and values.
      </section>
    ),
    color: "orange",
    stack: ["React.js", "Typescript", "Tailwind", "Gatsby.js", "MDX", "GraphQL"],
    repo: "https://github.com/kiko-g/guerner",
    deployment: "https://guerner.vercel.app",
    media: [
      {
        type: "image",
        src: media.guerner.screenshot1,
      },
    ],
  },
  {
    pinned: true,
    relevant: true,
    status: null,
    feup: false,
    name: "Time Table Selector",
    startDate: "2022-04-05",
    endDate: "2022-08-25",
    description: (
      <section className="project-card-description">
        A schedule planner for the University of Porto students. Plan your semester and course units with ease. Project
        developed under the Computer Engineering Student&apos;s branch and the data is provided by a SIGARRA web
        scraper.
      </section>
    ),
    color: "rose",
    stack: ["React.js", "Typescript", "Tailwind", "Docker", "SQL"],
    repo: "https://github.com/NIAEFEUP/tts-fe",
    deployment: "https://tts.niaefeup.pt",
    media: [
      {
        type: "gif",
        src: media.tts.gif1,
      },
      {
        type: "image",
        src: media.tts.screenshot1,
      },
      {
        type: "image",
        src: media.tts.screenshot2,
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Rushing B (2D Game)",
    startDate: "2022-02-15",
    endDate: "2022-04-10",
    description: (
      <section className="project-card-description">
        Endless scroller computer game where a student races across FEUP&apos;s main hall trying to get to class on
        time. On their way, they will face many different kinds of enemies and power-ups which will aid them in their
        journey.
      </section>
    ),
    color: "slate",
    stack: ["Unity", "C#"],
    repo: "https://github.com/kiko-g/rushing-b",
    deployment: "https://miguelams.itch.io/rushing-b",
    media: [
      {
        type: "image",
        src: media.rushingB.screenshot1,
      },
      {
        type: "image",
        src: media.rushingB.screenshot2,
      },
      {
        type: "image",
        src: media.rushingB.screenshot3,
      },
      {
        type: "image",
        src: media.rushingB.screenshot4,
      },
      {
        type: "video",
        src: "https://github.com/kiko-g/rushing-b/assets/40745490/d7493ab1-a4e7-450b-aba6-1b40eb1ef2b1",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Time Hopper (2D Game)",
    startDate: "2022-04-15",
    endDate: "2022-07-01",
    description: (
      <section className="project-card-description">
        3rd person shooter horde-like game built with Unity (3D). After a time-space anomaly that got you stuck in a
        violent loop, you must fight your way through different arenas, located in various locations and eras. Survive
        as long as you can, master all weapons and unlock all perk upgrades.Team of developers collaborated with graphic
        designers and sound engineers for a complete game experience. Team of 7 people (4 DEV, 2 SND, 1 GFX)
      </section>
    ),
    color: "slate",
    stack: ["Unity", "C#"],
    repo: "https://github.com/kiko-g/time-hopper",
    deployment: "https://supertommc.itch.io/time-hopper",
    media: [
      {
        type: "image",
        src: media.timeHopper.screenshot1,
      },
      {
        type: "image",
        src: media.timeHopper.screenshot2,
      },
      {
        type: "image",
        src: media.timeHopper.screenshot3,
      },
      {
        type: "video",
        src: "https://github.com/kiko-g/time-hopper/assets/40745490/a6b17eea-299a-4fcd-9df4-edb2335778ae",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Virtual Assistant for MES",
    startDate: "2022-03-01",
    endDate: "2022-06-15",
    description: (
      <section className="project-card-description">
        A virtual assistant to facilitate navigation and interaction with Critical Manufacturing&apos;s MES. Created
        branding around the adopted project as a small startup named Robin.
      </section>
    ),
    color: "slate",
    stack: ["Gatsby.js", "Typescript", "Angular", "Python", "SpaCy", "Docker"],
    repo: "https://github.com/kiko-g/robin-lgp",
    deployment: "https://robin-lgp.vercel.app/about#showcase",
    media: [
      {
        type: "image",
        src: media.robin.screenshot1,
      },
      {
        type: "image",
        src: media.robin.screenshot2,
      },
      {
        type: "image",
        src: media.robin.screenshot3,
      },
      {
        type: "video",
        src: "https://robin-lgp.vercel.app/static/change-resource-state-auto-0acbdbc8d8cce72094f83810c41c7a4c.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Health Checker",
    startDate: "2021-11-01",
    endDate: "2022-01-21",
    description: (
      <section className="project-card-description">
        A better way to get accurate health information. Users consult medically validated information related to health
        and diseases.,
      </section>
    ),
    color: "slate",
    stack: ["React.js", "Express", "Javascript", "Tailwind", "SPARQL"],
    repo: "https://github.com/kiko-g/health-checker",
    deployment: "",
    media: [
      {
        type: "image",
        src: media.healthChecker.screenshot1,
      },
      {
        type: "image",
        src: media.healthChecker.screenshot2,
      },
      {
        type: "image",
        src: media.healthChecker.screenshot3,
      },
      {
        type: "image",
        src: media.healthChecker.screenshot4,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/150367733-d4e5b349-cae0-487e-9a82-685a3e376bd0.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Internet of Everything",
    startDate: "2021-10-25",
    endDate: "2022-01-30",
    description: (
      <section className="project-card-description">
        IOT Factory management and maintenance platform for simulations.
      </section>
    ),
    color: "slate",
    stack: ["React.js", "Tailwind", "Javascript", "Java", "Python", "MQTT", "Docker"],
    repo: "https://github.com/kiko-g/internet-of-everything",
    deployment: null,
    media: [
      {
        type: "image",
        src: media.internetOfEverything.screenshot1,
      },
      {
        type: "image",
        src: media.internetOfEverything.screenshot2,
      },
      {
        type: "image",
        src: media.internetOfEverything.screenshot3,
      },
      {
        type: "image",
        src: media.internetOfEverything.screenshot4,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/153331805-e36c6bf9-d4c3-4521-aa1d-33d6f3f4a25d.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Mafia in Town",
    startDate: "2020-12-14",
    endDate: "2020-10-12",
    description: (
      <section className="project-card-description">
        Multi-agent system faction game resembling Mafia In Town or Among Us, that simulates a the story with a variable
        number of AI players.
      </section>
    ),
    color: "slate",
    stack: ["Java", "JADE", "SAJaS", "Repast"],
    repo: "https://github.com/kiko-g/feup-aiad",
    deployment: null,
    media: [
      {
        type: "image",
        src: media.mafiaInTown.screenshot1,
      },
      {
        type: "image",
        src: media.mafiaInTown.screenshot2,
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Tech Council",
    startDate: "2021-03-01",
    endDate: "2021-06-18",
    description: (
      <section className="project-card-description">
        Full stack collaborative Q&A app. Users to post questions and share answers for everything tech-related,
      </section>
    ),
    color: "slate",
    stack: ["Laravel", "Bootstrap", "HTML", "CSS", "Javascript", "SQL", "Docker"],
    repo: "https://github.com/kiko-g/tech-council",
    deployment: null,
    media: [
      {
        type: "image",
        src: media.techCouncil.screenshot1,
      },
      {
        type: "image",
        src: media.techCouncil.screenshot2,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/139429861-0b86db10-d1d3-46b5-814b-a8b5cc563da3.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Fuse 3D",
    startDate: "2019-09-25",
    endDate: "2020-01-10",
    description: (
      <section className="project-card-description">
        A 3D environment with a board for 2 players to play Fuse. Game logic is done via requests to a Prolog server.,
      </section>
    ),
    color: "slate",
    stack: ["Javascript", "WebGL", "Prolog"],
    repo: "https://github.com/kiko-g/feup-laig",
    deployment: "https://github.com/kiko-g/feup-laig#demo",
    media: [
      {
        type: "image",
        src: media.fuse3D.screenshot1,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/153338727-f14204bd-1ecb-488a-bc70-96896d111150.mp4",
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "Pet Nexus",
    startDate: "2020-10-21",
    endDate: "2020-12-20",
    description: (
      <section className="project-card-description">Pet adoption website built with all Vanilla technologies.,</section>
    ),
    color: "slate",
    stack: ["HTML", "CSS", "Javascript", "PHP", "SQL"],
    repo: "https://github.com/kiko-g/pet-nexus",
    deployment: "https://web.fe.up.pt/~up201704790/ltw/",
    media: [
      {
        type: "image",
        src: media.petNexus.screenshot1,
      },
    ],
  },
  {
    pinned: false,
    relevant: false,
    status: null,
    feup: true,
    name: "P2P Timeline Twitter Clone",
    startDate: "2021-11-08",
    endDate: "2022-02-05",
    repo: "https://github.com/kiko-g/feup-sdle/tree/master/p2p_timeline",
    deployment: "https://github.com/kiko-g/feup-sdle/tree/master#feup-sdle",
    media: [
      {
        type: "image",
        src: media.p2pTwitterClone.screenshot1,
      },
      {
        type: "video",
        src: "https://user-images.githubusercontent.com/40745490/153337905-d65b4866-5cb3-4f9c-b2bd-4ad312c93344.mp4",
      },
    ],
    color: "slate",
    stack: ["React.js", "Tailwind", "Python", "Flask", "Kademlia"],
    description: (
      <section className="project-card-description">Peer to peer Twitter clone using Kademlia DHT.,</section>
    ),
  },
]

export const skills: Skill[] = [
  { name: "Git", experience: "4y", color: "#f1502f", score: 100, category: "tools" },
  { name: "HTML", experience: "4y", color: "#e34c26", score: 100, category: "frontend" },
  { name: "CSS", experience: "4y", color: "#1572b6", score: 100, category: "frontend" },
  { name: "Javascript", experience: "4y", color: "#f7df1e", score: 100, category: "frontend" },
  { name: "Typescript", experience: "2.5y", color: "#007acc", score: 90, category: "frontend" },
  { name: "Node.js", experience: "3y", color: "#68a063", score: 80, category: "backend" },
  { name: "React.js", experience: "3y", color: "#61dafb", score: 90, category: "frontend" },
  { name: "Redux", experience: "1y", color: "#8348c5", score: 70, category: "frontend" },
  { name: "Python", experience: "3y", color: "#3776ab", score: 70, category: "backend" },
  { name: "Ruby on Rails", experience: "1y", color: "#a01508", score: 60, category: "backend" },
  { name: "Java", experience: "3y", color: "#007396", score: 50, category: "backend" },
  { name: "Tailwind", experience: "2y", color: "#38b2ac", score: 100, category: "frontend" },
  { name: "Next.js", experience: "2y", color: "#304050", score: 85, category: "frontend" },
  { name: "Gatsby.js", experience: "2y", color: "#663399", score: 70, category: "frontend" },
  { name: "Vue.js", experience: "1y", color: "#3fb984", score: 50, category: "frontend" },
  { name: "Angular", experience: "0.5y", color: "#dd0031", score: 50, category: "frontend" },
  { name: "PHP", experience: "2y", color: "#4f5b93", score: 40, category: "backend" },
  { name: "Laravel", experience: "0.5y", color: "#ff2d20", score: 40, category: "backend" },
  { name: "SQL", experience: "2y", color: "#2255ff", score: 50, category: "backend" },
  { name: "Docker", experience: "2y", color: "#2496ed", score: 60, category: "tools" },
  { name: "GraphQL", experience: "1y", color: "#e535ab", score: 20, category: "backend" },
  { name: "Rust", experience: "0.5y", color: "#a0522e", score: 40, category: "tools" },
  { name: "React Native", experience: "0.5y", color: "#61dafb", score: 60, category: "mobile" },
  { name: "Flutter", experience: "0.5y", color: "#31b9f6", score: 25, category: "mobile" },
  { name: "C/C++", experience: "3y", color: "#00559c", score: 30, category: "tools" },
  { name: "C#", experience: "0.5y", color: "#813084", score: 40, category: "tools" },
  { name: "Unity", experience: "0.5y", color: "#445566", score: 40, category: "tools" },
]
