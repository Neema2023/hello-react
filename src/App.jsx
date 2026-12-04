import Navbar from "./components/Navbar.jsx";
import ProfileHeader from "./components/ProfileHeader.jsx";
import SkillList from "./components/SkillList.jsx";
import ProjectCard from "./components/ProjectCard.jsx";

const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];

const projects = [
  {
    id: 1,
    title: "Student Dashboard",
    description: "A vanilla JavaScript dashboard using the state → render pattern.",
    link: "https://github.com/your-username/student-dashboard",
  },
  {
    id: 2,
    title: "Portfolio Site",
    description: "A responsive personal site built with HTML and CSS.",
    link: "https://github.com/your-username/portfolio",
  },
];

export default function App() {
  return (
    <>
      <Navbar brand="Aline.dev" links={navLinks} />
      <main className="mx-auto max-w-3xl space-y-10 p-6">
        <ProfileHeader
          name="Aline Uwase"
          role="Frontend Learner"
          city="Kigali, Rwanda"
          bio="I am learning to build fast, accessible interfaces with React."
          photo="https://i.pravatar.cc/200"
        />

        <section id="skills">
          <h2 className="mb-3 text-xl font-semibold">Skills</h2>
          <SkillList skills={skills} />
        </section>

        <section id="projects">
          <h2 className="mb-3 text-xl font-semibold">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                link={project.link}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}