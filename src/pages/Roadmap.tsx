import { useState } from "react";

// Roadmap page — rebuilt Dec 2026 from the live site's own data
// (my-potifolio-95cf0.web.app/roadmap), so the GitHub repo now matches
// what visitors already see live. Content is Fisayo's own record.

type JourneyItem = {
  id: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string[];
};

const journey: JourneyItem[] = [
  {
    id: "foodie",
    year: "2024",
    title: "Front-end Engineer",
    subtitle: "Foodie, Remote (Feb 2024 - Present)",
    description: [
      "Developed modern and responsive user interfaces using React and JavaScript",
      "Implemented real-time features such as order tracking and notifications",
      "Collaborated with backend developers to integrate APIs and ensure seamless data flow",
      "Optimized application performance focusing on Core Web Vitals",
      "Implemented automated testing to ensure application reliability",
    ],
  },
  {
    id: "techhub",
    year: "2023-2024",
    title: "Software Engineering Intern",
    subtitle: "Tech Hub, Nigeria (Oct 2023 - Apr 2024)",
    description: [
      "Worked with senior developers to design and maintain user-friendly web interfaces",
      "Contributed to the development and optimization of web applications using React",
      "Collaborated with the technical team to troubleshoot issues and improve application responsiveness",
      "Implemented features focusing on cross-browser compatibility and responsive design",
    ],
  },
  {
    id: "alx",
    year: "2024",
    title: "Software Developer Intern",
    subtitle: "ALX Africa (Jan 2024 - Sep 2024)",
    description: [
      "Developed landing pages and interactive web forms to develop dynamic user interfaces",
      "Worked with team members on web app projects, ensuring cross-browser compatibility",
      "Mastered version control systems for code repositories and collaboration",
      "Participated in weekly peer learning sessions, sharing knowledge and collaborating during code reviews",
    ],
  },
  {
    id: "oou",
    year: "2021-2024",
    title: "Computer Science (BSc)",
    subtitle: "Olabisi Onabanjo University",
    description: [
      "Graduated with a focus on software engineering and systems design",
      "Completed coursework in algorithms, data structures, and computer networks",
      "Participated in programming competitions and hackathons",
      "Completed Capstone Project: Maize Leaf Disease Detection Model using AI",
    ],
  },
  {
    id: "sacred-heart",
    year: "2014-2020",
    title: "Senior School Certificate",
    subtitle: "Sacred Heart Catholic College",
    description: ["Completed secondary education with a focus on science and technology subjects"],
  },
];

const technical: JourneyItem[] = [
  {
    id: "frontend-advanced",
    year: "2023-2024",
    title: "Advanced Front-End Development",
    description: [
      "Mastered React.js hooks, context API, and advanced state management",
      "Implemented complex UI animations using Framer Motion",
      "Deepened knowledge of TypeScript for type-safe development",
      "Explored Next.js for server-side rendering and static site generation",
      "Adopted modern CSS techniques including Tailwind CSS and CSS modules",
    ],
  },
  {
    id: "python-ai",
    year: "2022-2023",
    title: "Python & AI Development",
    description: [
      "Developed proficiency in Python for data analysis and machine learning",
      "Implemented neural networks using TensorFlow and Keras",
      "Created computer vision systems for image classification tasks",
      "Explored natural language processing for text analysis",
      "Applied machine learning algorithms to solve real-world problems",
    ],
  },
  {
    id: "web-foundation",
    year: "2021-2022",
    title: "Web Development Foundations",
    description: [
      "Built strong foundation in HTML5, CSS3, and JavaScript ES6+",
      "Learned responsive design principles and mobile-first approach",
      "Gained experience with Git for version control",
      "Explored backend basics with Node.js and Express",
      "Implemented RESTful APIs and understood HTTP protocols",
    ],
  },
  {
    id: "programming-basics",
    year: "2020-2021",
    title: "Programming Fundamentals",
    description: [
      "Learned core programming concepts and algorithm design",
      "Studied data structures including arrays, linked lists, and trees",
      "Developed problem-solving skills through coding challenges",
      "Explored object-oriented programming principles",
      "Built console applications to understand programming logic",
    ],
  },
];

const Roadmap = () => {
  const [tab, setTab] = useState<"journey" | "technical">("journey");
  const items = tab === "journey" ? journey : technical;

  return (
    <div className="min-h-screen bg-[#121212] text-white pt-16 md:pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <a href="/" className="text-blue-400 hover:underline text-sm md:text-base">← Back to Home</a>
        <h1 className="text-2xl md:text-4xl font-bold mt-4 mb-2">My Professional Roadmap</h1>
        <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base">
          The path so far — work, education, and the skills built along the way.
        </p>

        <div className="flex mb-8 gap-2 md:gap-4 border-b border-gray-800 pb-3 md:pb-4">
          <button
            onClick={() => setTab("journey")}
            className={`px-3 md:px-5 py-1.5 md:py-2 rounded-lg transition-colors font-medium text-sm md:text-base ${tab === "journey" ? "bg-blue-600 text-white" : "bg-[#1a1a1a] text-gray-300 hover:bg-[#252525]"}`}
          >
            Professional Journey
          </button>
          <button
            onClick={() => setTab("technical")}
            className={`px-3 md:px-5 py-1.5 md:py-2 rounded-lg transition-colors font-medium text-sm md:text-base ${tab === "technical" ? "bg-orange-600 text-white" : "bg-[#1a1a1a] text-gray-300 hover:bg-[#252525]"}`}
          >
            Technical Expertise
          </button>
        </div>

        <div className="space-y-6">
          {items.map((item) => (
            <article key={item.id} className="bg-[#1a1a1a] p-5 md:p-6 rounded-xl">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h2 className="text-lg md:text-xl font-bold">{item.title}</h2>
                <span className="text-blue-400 text-sm font-mono">{item.year}</span>
              </div>
              {item.subtitle && <p className="text-gray-400 text-sm md:text-base mb-3">{item.subtitle}</p>}
              <ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-300">
                {item.description.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
