const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js"];

const projects = [
  { title: "Project One", description: "Describe what it does." },
  { title: "Project Two", description: "Describe what it does." },
  { title: "Project Three", description: "Describe what it does." },
];

export default function Home() {
  return (
    <main>
      <section id="home" className="hero">
        <h1>Hi, Rasul Lapay.</h1>
        <p>Aspiring web developer.</p>
        <a href="#projects" className="button">View my work</a>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>Write a few sentences about yourself, what you study or do, and your goals.</p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => (
            <article key={project.title} className="card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Want to work together? Send me a message.</p>
        <a href="mailto:youremail@example.com" className="button">Email me</a>
      </section>
    </main>
  );
}