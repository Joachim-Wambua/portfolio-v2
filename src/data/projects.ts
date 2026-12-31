import type { Project } from "@/types/project";
const archive = {
  label: "Original project gallery",
  href: "https://joachimmwengi.vercel.app/portfolio",
};
export const thirds = [
  { name: "Defensive", value: 700 },
  { name: "Middle", value: 1052 },
  { name: "Final", value: 591 },
];

export const projects: Project[] = [
  {
    slug: "possession",
    title: "Who has the ball?",
    cover: "tracking",
    featured: true,
    status: "Case study",
    categories: ["Computer vision", "Football analytics", "Machine learning"],
    tags: ["YOLO", "Hackulers", "Tracking"],
    summary:
      "I worked on ball detection and tracking for More Than a Hack. Our pipeline recovered 8,263 missing ball positions.",
  },
  {
    slug: "argentina",
    title: "Argentina in the final",
    cover: "thirds",
    featured: true,
    status: "Study",
    categories: ["Football analytics"],
    tags: ["StatsBomb", "pandas", "FDAM", "Python"],
    summary:
      "Where did Argentina’s actions take place against France in the 2022 World Cup final?",
    notes: [
      {
        heading: "A busy middle third",
        text: "The middle third accounted for about 45% of the 2,343 events in my breakdown. Enzo Fernández led my player count with 328 events. Lionel Messi and Rodrigo De Paul each had 242.",
      },
      {
        heading: "What counts can miss",
        text: "A recovery and a shot each count as one event here. To understand attacking threat, I’d separate event types and compare the expected goals of the chances Argentina created.",
      },
    ],
  },
  {
    slug: "custom-tee",
    title: "Design a shirt in 3D",
    cover: "shirt",
    featured: true,
    status: "Archive",
    categories: ["Software engineering"],
    tags: ["3D", "Web app"],
    summary:
      "A web app for customizing T-shirts. Try a simplified color preview inspired by the original project.",
    link: archive,
    notes: [
      {
        heading: "From a choice to a preview",
        text: "The original app used a 3D garment. This portfolio example uses a flat illustration to isolate one interaction. Select a color to see how it changes the shirt and the contrast of the mark.",
      },
    ],
  },
  {
    slug: "soccernet",
    title: "Keeping track of players",
    cover: "identity",
    status: "In progress",
    categories: ["Research", "Computer vision", "Football analytics"],
    tags: ["SoccerNet", "Game state reconstruction"],
    summary:
      "Can a tracker recover a player’s identity after they disappear behind another player?",
    notes: [
      {
        heading: "Proposed experiment",
        text: "I plan to reproduce a tracking baseline, identify occlusions and inspect the first few frames after each player reappears.",
      },
      {
        heading: "Evaluation",
        text: "I’ll separate missed detections from identity swaps. A tracker can locate a player accurately and still assign the wrong identity.",
      },
    ],
  },
  {
    slug: "komezart",
    title: "KomezArt storefront",
    cover: "art",
    status: "Archive",
    categories: ["Software engineering"],
    tags: ["E-commerce", "Web"],
    summary: "An online storefront for browsing and buying art.",
    link: archive,
    notes: [
      {
        heading: "Two sides of the platform",
        text: "The storefront is the customer-facing part of my KomezArt work. I also worked on a dashboard for managing data behind the scenes.",
      },
    ],
  },
  {
    slug: "komezart-dashboard",
    title: "KomezArt dashboard",
    cover: "dashboard",
    status: "Archive",
    categories: ["Software engineering"],
    tags: ["Dashboard", "Data management"],
    summary: "An internal web application for managing KomezArt data.",
    link: archive,
    notes: [
      {
        heading: "An operational view",
        text: "The dashboard complements the storefront. Its focus is the team managing information, while the public website focuses on shoppers exploring artwork.",
      },
    ],
  },
  {
    slug: "rbf",
    title: "Radial basis networks",
    cover: "network",
    status: "Study",
    categories: ["Machine learning"],
    tags: ["Python", "RBF", "Neural networks"],
    summary:
      "A 4–64–2 network learns a two-output function from synthetic data.",
    notes: [
      {
        heading: "Experimental setup",
        text: "I used 500 training examples and 150 test examples, with 64 radial basis units and a learning rate of 0.05.",
      },
      {
        heading: "Learning curve",
        text: "By epoch 1,000, training loss had fallen from 2.6437 to 0.0321 and test loss from 2.6355 to 0.0456. These are intermediate results from a 5,000-epoch run.",
      },
    ],
  },
  {
    slug: "medichat",
    title: "MediChat",
    cover: "chat",
    status: "Archive",
    categories: ["Software engineering"],
    tags: ["Chatbot", "Hackathon"],
    summary:
      "A conversational web application from a health hackathon in 2022.",
    link: archive,
  },
  {
    slug: "quiztime",
    title: "QuizTime",
    cover: "quiz",
    status: "Archive",
    categories: ["Software engineering"],
    tags: ["Mobile", "Quiz"],
    summary: "A mobile application for short pop quizzes.",
    link: archive,
  },
];
