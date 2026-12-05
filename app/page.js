const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js"];

const projects = [
  { title: "Project One", description: "Describe what it does.", tags: ["Next.js", "CSS"], href: "#" },
  { title: "Project Two", description: "Describe what it does.", tags: ["React", "JavaScript"], href: "#" },
  { title: "Project Three", description: "Describe what it does.", tags: ["HTML", "CSS"], href: "#" },
];

export default function Home() {
  return (
    <main>
      <section id="home" className="hero">
        <h1>Rasul Lapay</h1>
        <p className="hero-role">Aspiring web developer</p>
        <p className="hero-lead">
          I build clean, responsive websites with React and Next.js.
        </p>
        <div className="actions">
          <a href="#projects" className="button">View my work</a>
          <a href="#contact" className="button secondary">Contact me</a>
        </div>
      </section>

      <section id="about" className="split">
        <h2>About me</h2>
        <p className="about-text">
  I'm Rasul Lapay, an aspiring web developer from Mindanao, Philippines. I build responsive websites with HTML, CSS, JavaScript, React and Next.js, and I'm always learning something new. My goal is to grow into a professional developer who builds fast, clean and useful web apps.
</p>
      </section>

      <section id="skills" className="split">
        <h2>Skills</h2>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section id="projects" className="split">
        <h2>Projects</h2>
        <ul className="projects">
          {projects.map((project) => (
            <li key={project.title}>
              <a href={project.href} className="project">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </a>
            </li>
          ))}
        </ul>
      </section>

            <section id="contact" className="split">
        <h2>Contact</h2>
        <div>
          <p className="contact-text">Want to work together? Send me a message.</p>
          <ul className="contact-list">
            <li>
              <a href="mailto:rasul.lapay@hcdc.edu.ph">
                <span className="contact-label">Email</span>
                <span>rasul.lapay@hcdc.edu.ph</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/Rasullapay" target="_blank" rel="noopener noreferrer">
                <span className="contact-label">GitHub</span>
                <span>github.com/Rasullapay</span>
              </a>
            </li>
            <li>
              <a href="tel:+639000000000">
                <span className="contact-label">Phone</span>
                <span>+63 900 000 0000</span>
              </a>
            </li>
          </ul>
          <a href="mailto:rasul.lapay@hcdc.edu.ph" className="button">Email me</a>
        </div>
      </section>
    </main>
  );
}