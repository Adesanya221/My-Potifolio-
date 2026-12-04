// Certifications page — rebuilt Dec 2026 from the live site's own data
// (my-potifolio-95cf0.web.app/certifications), so the GitHub repo now
// matches what visitors already see live.
//
// Note: the live site shows each certificate with an image, but every one
// of those images is broken on the live site (the files were never
// deployed). These cards are text-only on purpose, with the credential
// link instead — no broken images.
// Two entries look like duplicates on the live site (IBM Front-End
// Developer twice, Developing Front-End Apps with React twice); both
// are kept here exactly as live, so nothing is silently dropped.
// Tell Fisayo if one should be removed.

type Certification = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialID: string;
  credentialURL: string;
  skills: string[];
};

const certifications: Certification[] = [
  {
    id: 1,
    title: "AI Workplace Proficiency Certification",
    issuer: "Supervised AI Certification",
    date: "Issued Mar 2023",
    credentialID: "ID 23dfe2d4c02d",
    credentialURL: "https://education.superhuman.ai/certificates/2uhvh2uhsf",
    skills: ["AI in Business Processes", "Artificial Intelligence (AI)", "Machine Learning", "Data Analysis"],
  },
  {
    id: 2,
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "IBM",
    credentialURL: "https://www.credly.com/badges/a4f777c8-5913-44e1-b2b4-78625e6543ac/linked_in_profile",
    skills: ["AI", "Machine Learning", "Data Analysis"],
  },
  {
    id: 3,
    title: "Developing Front-End Apps with React",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "ID JSMK1ZJCWXDGL",
    credentialURL: "https://www.coursera.org/account/accomplishments/verify/6A61LDHXHOKL",
    skills: ["React.js"],
  },
  {
    id: 4,
    title: "Get Started with Cloud Native, DevOps, Agile, and NoSQL",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "ID 6Q9LQJ1YEEEHA",
    credentialURL: "https://coursera.org/share/af13748df59e6a4cc419320f66fe8fd9",
    skills: ["Cloud Native Applications", "Cloud Native Architecture", "DevOps", "Agile"],
  },
  {
    id: 5,
    title: "IBM Front-End Developer",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "ID JI2QKS1ZJCWXDQ",
    credentialURL: "https://coursera.org/share/75fc8e92c69e88550c59fe3282a12258",
    skills: ["Node.js", "JavaScript", "React.js", "GitHub", "CI/CD", "Front-End Development", "Software Development", "NoSQL", "DevOps", "Oracle Agile"],
  },
  {
    id: 6,
    title: "IBM Front-End Developer",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "ID SFZSN1HQT9DFTS",
    credentialURL: "https://coursera.org/share/75fc8e92c69e88550c59fe3282a12258",
    skills: ["Front-End Development"],
  },
  {
    id: 7,
    title: "Developing front-end apps with React",
    issuer: "IBM",
    date: "Issued Mar 2023",
    credentialID: "IBM",
    credentialURL: "https://www.coursera.org/account/accomplishments/verify/6A61LDHXHOKL",
    skills: ["Web Development"],
  },
];

const Certifications = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-white pt-16 md:pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <a href="/" className="text-blue-400 hover:underline text-sm md:text-base">← Back to Home</a>
        <h1 className="text-2xl md:text-4xl font-bold mt-4 mb-2">Certifications</h1>
        <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base">
          Certificates earned along the way — each one links to its credential.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <article key={cert.id} className="bg-[#1a1a1a] p-5 md:p-6 rounded-xl">
              <h2 className="text-lg md:text-xl font-bold mb-1">{cert.title}</h2>
              <p className="text-gray-400 text-sm md:text-base mb-1">{cert.issuer} · {cert.date}</p>
              <p className="text-gray-400 text-sm mb-3">Credential ID: {cert.credentialID}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {cert.skills.map((skill) => (
                  <span key={skill} className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs md:text-sm">{skill}</span>
                ))}
              </div>
              <a
                href={cert.credentialURL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline text-sm md:text-base"
              >
                Show credential →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;
