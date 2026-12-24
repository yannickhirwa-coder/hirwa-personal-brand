
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  BrainCircuit,
  Network,
  Database,
  ExternalLink,
  Lightbulb,
} from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Learning to design and build useful digital solutions through programming.",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring AI and emerging technologies that can solve practical problems.",
  },
  {
    icon: Network,
    title: "Networking and IT",
    description:
      "Developing knowledge of computer networks, infrastructure and digital systems.",
  },
];

const skills = [
  { name: "HTML and CSS", category: "Web development" },
  { name: "JavaScript", category: "Programming" },
  { name: "TypeScript", category: "Programming" },
  { name: "React and Next.js", category: "Web development" },
  { name: "Python", category: "Programming" },
  { name: "Git and GitHub", category: "Development tools" },
  { name: "Supabase", category: "Backend and databases" },
  { name: "Computer Networking", category: "Information technology" },
];

const projects = [
  {
    title: "Yankee AI LMS",
    status: "In development",
    description:
      "An AI-assisted learning platform designed to support studying, revision, quizzes, flashcards and other learning activities.",
    technologies: ["Next.js", "TypeScript", "React", "Supabase"],
    github: "https://github.com/yannickhirwa-coder/yankee-ai-lms",
  },
  {
    title: "Personal Branding Website",
    status: "In development",
    description:
      "A personal website documenting my technology journey, skills, projects and professional interests.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/yannickhirwa-coder/hirwa-personal-brand",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="container-width grid min-h-[75vh] items-center gap-12 py-20 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            IT Student · Technology Enthusiast · Lifelong Learner
          </p>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Exploring Technology.
            <span className="text-[var(--accent)]">
              {" "}Building Solutions.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            I&apos;m Hirwa Mpore Michel Yannick, an IT student and aspiring
            software developer passionate about programming, artificial
            intelligence, networking and innovation.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 font-medium text-[var(--primary-foreground)] transition hover:opacity-90"
            >
              Explore My Projects <ArrowRight size={18} />
            </Link>

            <Link
              href="#about"
              className="rounded-full border border-[var(--border)] px-7 py-4 font-medium transition hover:bg-[var(--surface-secondary)]"
            >
              Discover My Journey
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-[3rem] border border-[var(--border)] bg-[var(--surface)] p-10">
            <div className="absolute inset-5 rounded-[2.5rem] border border-[var(--border)]" />

            <div className="relative text-center">
              <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-[var(--surface-secondary)]">
                <Code2 size={55} strokeWidth={1.3} />
              </div>

              <p className="text-2xl font-bold">Hirwa Mpore</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Learn. Build. Innovate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="section-padding border-t border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="container-width">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            About me
          </p>

          <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            Building knowledge today to create solutions tomorrow.
          </h2>

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <p className="text-lg leading-8 text-[var(--muted)]">
              I am a Year One Information Technology student at RP Ngoma
              College. My learning journey is centered on understanding
              technology, developing practical skills and creating digital
              solutions.
            </p>

            <p className="text-lg leading-8 text-[var(--muted)]">
              I believe in continuous learning, experimentation and
              knowledge sharing. My long-term ambition is to grow into a
              capable technology professional who uses innovation to
              address real-world challenges.
            </p>
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-2xl border border-[var(--border)] p-6">
            <Lightbulb
              size={28}
              className="mt-1 shrink-0 text-[var(--accent)]"
            />
            <div>
              <h3 className="font-bold">My learning philosophy</h3>
              <p className="mt-2 leading-7 text-[var(--muted)]">
                Learn the fundamentals, practise consistently, build
                projects and keep improving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section id="focus" className="section-padding">
        <div className="container-width">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            Areas of exploration
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            What I&apos;m Interested In
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <article
                  key={interest.title}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 transition hover:-translate-y-1"
                >
                  <Icon size={34} className="text-[var(--accent)]" />

                  <h3 className="mt-6 text-xl font-bold">
                    {interest.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[var(--muted)]">
                    {interest.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="section-padding border-y border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="container-width">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            My technical toolkit
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Technologies I&apos;m Learning
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
            These are technologies and technical areas I have been
            exploring through coursework and personal projects. My
            knowledge is continuously developing.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-[var(--border)] p-5"
              >
                <Database
                  size={23}
                  className="mb-4 text-[var(--accent)]"
                />
                <h3 className="font-bold">{skill.name}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {skill.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-padding">
        <div className="container-width">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            What I&apos;m building
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
            I use personal projects to turn theoretical knowledge into
            practical experience.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <Code2 size={32} className="text-[var(--accent)]" />
                  <span className="rounded-full bg-[var(--surface-secondary)] px-3 py-1 text-xs font-medium">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  View on GitHub <ExternalLink size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="section-padding border-t border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="container-width text-center">
          <h2 className="text-3xl font-bold md:text-5xl">
            Let&apos;s connect and create.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">
            I&apos;m interested in connecting with learners, developers
            and technology enthusiasts to exchange knowledge and ideas.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="mailto:yannickhirwa53@gmail.com"
              className="rounded-full bg-[var(--primary)] px-6 py-3 font-medium text-[var(--primary-foreground)] transition hover:opacity-90"
            >
              Send me an email
            </Link>

            <Link
              href="https://github.com/yannickhirwa-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border)] px-6 py-3 font-medium transition hover:bg-[var(--surface-secondary)]"
            >
              GitHub ↗
            </Link>

            <Link
              href="https://www.linkedin.com/in/hirwa-mpore-michel-yannick-762850360"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border)] px-6 py-3 font-medium transition hover:bg-[var(--surface-secondary)]"
            >
              LinkedIn ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container-width border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} Hirwa Mpore Michel Yannick. All rights reserved.
      </footer>
    </main>
  );
}
