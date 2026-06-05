import './App.css'
import foto from './assets/thay-foto.jpg'


const skills = [
  'React','TypeScript','JavaScript','HTML5','CSS3 / SASS',
  'Tailwind CSS','Git & GitHub','Figma','Vite'
]

const projects = [
  {
    num: '01', title: 'Boutique E-commerce',
    desc: 'Online store with shopping cart, category filters and fully customizable theme. Responsive design focused on UX.',
    tags: ['React','TS','Context']
  },
  {
    num: '02', title: 'Finance Dashboard',
    desc: 'Interactive financial control panel with charts, monthly goals and PDF report export.',
    tags: ['React','Recharts','API']
  },
  {
    num: '03', title: 'Recipe App',
    desc: 'Recipe search app with favorites, ingredient filters and offline mode using service workers.',
    tags: ['JS','CSS','PWA']
  },
]

function App() {
  return (
    <>
      <nav>
        <div className="logo"><em>Thaina</em>Cavalcanti</div>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            Available for work
          </div>
         <h1 data-text="Hi, I'm Thaina Front-End Dev">Hi, I'm<br /><em>Thaina</em><br />Front-End Dev</h1>
          <p className="hero-sub">
           I’m a Front-End Developer focused on creating modern, responsive and functional interfaces. I work with HTML, CSS, JavaScript, React, Next.js and Git/GitHub, and I’m always trying to learn more and improve my skills.
           I completed courses in Git & GitHub and Programming Logic Essentials in 2022, and JavaScript Introduction and .NET Introduction in 2023. I enjoy building clean and organized projects and turning ideas into simple and intuitive experiences.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-outline" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="photo-col">
          <div className="photo-frame">
            <div className="photo-border"></div>
            {/* TROQUE pelo caminho da sua foto: import foto from './assets/foto.jpg' */}
             <img className="photo-img" src={foto} alt="Profile photo" />
            <div className="photo-tag">
              <div className="pulse"></div> Open to work
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="skills">
        <div className="section-eyebrow">Technologies</div>
        <h2>My <em>stack</em></h2>
        <div className="skills-wrap">
          {skills.map(s => (
            <div className="skill" key={s}>
              <span className="skill-dot"></span>{s}
            </div>
          ))}
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="projects">
        <div className="section-eyebrow">Portfolio</div>
        <h2>Recent <em>projects</em></h2>
        <div className="proj-grid">
          {projects.map(p => (
            <div className="proj-card" key={p.num}>
              <div className="proj-num">{p.num}</div>
              <div className="proj-title">{p.title}</div>
              <p className="proj-desc">{p.desc}</p>
              <div className="proj-foot">
                <div className="tags">
                  {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
                <div className="proj-links">
                  <a className="proj-link" href="#">demo</a>
                  <a className="proj-link" href="#">code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="contact">
        <div className="contact-wrap">
          <div className="section-eyebrow" style={{justifyContent:'center'}}>Contact</div>
          <h2>Let's <em>talk?</em></h2>
          <p>
            I'm looking for my first opportunity as a front-end developer.
            Feel free to reach out — I'd love to connect!
          </p>
          <div className="contact-grid">
            <a className="contact-btn" href="mailto:scthayprogrammer@outlook.com">✉️ scthayprogrammer@outlook.com</a>
            <a className="contact-btn" href="https://www.linkedin.com/in/thainacavalcantii/?skipRedirect=true">💼 LinkedIn</a>
            <a className="contact-btn" href="https://github.com/scthayr">🐙 GitHub</a>
          </div>
        </div>
      </section>
    

      <footer>made with <em>♥</em> by Thaina Cavalcanti · 2026</footer>
    </>
  
  )
}

export default App
