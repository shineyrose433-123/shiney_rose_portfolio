import { useEffect } from 'react'
import './App.css'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el)
    })

    const moveCursor = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`)
    }

    window.addEventListener('mousemove', moveCursor)

    return () => {
      observer.disconnect()
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  const skillGroups = [
    {
      icon: '01',
      title: 'Programming',
      subtitle: 'Building the logic behind applications',
      skills: ['Python', 'Java', 'C', 'SQL', 'Verilog HDL']
    },
    {
      icon: '02',
      title: 'AI & Machine Learning',
      subtitle: 'Creating models that learn from data',
      skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'Random Forest', 'Machine Learning']
    },
    {
      icon: '03',
      title: 'Generative AI & NLP',
      subtitle: 'Working with language and intelligent systems',
      skills: ['LLMs', 'NLP', 'Sentence Transformers', 'all-MiniLM-L6-v2', 'Cosine Similarity']
    },
    {
      icon: '04',
      title: 'Data Science',
      subtitle: 'Finding patterns and insights in data',
      skills: ['Pandas', 'NumPy', 'PySpark', 'Power BI', 'Data Preprocessing', 'Data Analysis']
    },
    {
      icon: '05',
      title: 'Development Tools',
      subtitle: 'Turning concepts into working products',
      skills: ['Streamlit', 'Flask', 'OpenCV', 'NLTK', 'Git', 'GitHub', 'VS Code']
    },
    {
      icon: '06',
      title: 'Databases',
      subtitle: 'Organising and managing information',
      skills: ['MySQL', 'SQLite', 'Database Management']
    }
  ]

  const projects = [
    {
      number: '01',
      type: 'GENERATIVE AI / NLP',
      title: 'AI Resume Analyser',
      description:
        'An intelligent resume evaluation platform that compares candidate profiles with job descriptions using semantic similarity. It extracts skills, identifies missing competencies and generates an ATS-style evaluation to make resume screening more structured.',
      details: [
        'Semantic matching using all-MiniLM-L6-v2 embeddings',
        'Cosine similarity for job-description comparison',
        'Automated skill extraction and gap identification',
        'PDF processing and downloadable CSV reports'
      ],
      technologies: ['Python', 'Streamlit', 'NLP', 'Sentence Transformers', 'PDFPlumber'],
      metric: '91%',
      metricText: 'Reported skill extraction accuracy',
      live: 'https://ai-resume-analyser-rose.streamlit.app/',
      github: '',
      visual: 'resume-visual',
      symbol: 'CV'
    },
    {
      number: '02',
      type: 'LLM / AI APPLICATION',
      title: 'AI Interview Coach',
      description:
        'An AI-powered interview preparation platform that generates role-specific questions and evaluates candidate responses. It helps users practise interviews across different roles, companies and difficulty levels with structured feedback.',
      details: [
        'Role-specific and company-oriented interview preparation',
        'Three difficulty levels',
        'LLM-powered question generation and evaluation',
        'SQLite-based interview data management'
      ],
      technologies: ['Python', 'Streamlit', 'Claude API', 'LLM', 'SQLite'],
      metric: '08+',
      metricText: 'Company preparation tracks',
      live: 'https://adaptive-interview-coach.streamlit.app/',
      github: '',
      visual: 'interview-visual',
      symbol: 'AI'
    },
    {
      number: '03',
      type: 'MACHINE LEARNING / PREDICTIVE ANALYTICS',
      title: 'Stress Level Prediction',
      description:
        'A predictive machine learning system that analyses responses to a structured questionnaire to estimate stress levels. The project explores how classification models can support data-driven insights.',
      details: [
        'Structured 21-question input form',
        'Random Forest classification model',
        'Reported model accuracy of 87%',
        'Fast prediction workflow'
      ],
      technologies: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas'],
      metric: '87%',
      metricText: 'Reported model accuracy',
      live: '',
      github: '',
      visual: 'https://github.com/shineyrose433-123/AI-ML-Based-Stress-Level-Prediction-System',
      symbol: 'ML'
    },
    {
      number: '04',
      type: 'BIG DATA / DATA ANALYTICS',
      title: 'Flight Delay Analysis',
      description:
        'A data analysis project exploring flight delay patterns using airline operational data. It focuses on processing larger datasets and identifying trends that can help explain flight delays.',
      details: [
        'Flight and airline operational data analysis',
        'Large-scale processing with PySpark',
        'Data transformation and exploration',
        'Pattern identification and analytical insights'
      ],
      technologies: ['Python', 'PySpark', 'Pandas', 'Data Analytics'],
      metric: 'BIG',
      metricText: 'Data processing focus',
      live: '',
      github: '',
      visual: 'flight-visual',
      symbol: 'DATA'
    },
    {
      number: '05',
      type: 'COMPUTER VISION / DEEP LEARNING',
      title: 'Indian Sign Language Recognition',
      description:
        'A team capstone project focused on real-time Indian Sign Language detection and recognition using computer vision and deep learning. My contribution included dataset research, INCLUDE subset work and landmark quality assessment.',
      details: [
        'Dataset literature survey and comparison',
        'INCLUDE dataset subset contribution',
        'Landmark quality assessment: 11 videos flagged',
        'Team-reported accuracy of 94.4% and macro F1 of 0.934'
      ],
      technologies: ['Python', 'OpenCV', 'Computer Vision', 'Deep Learning', 'MediaPipe'],
      metric: '94.4%',
      metricText: 'Team-reported accuracy',
      live: '',
      github: 'https://github.com/sahilahmed543/ISL',
      visual: 'isl-visual',
      symbol: 'VISION'
    }
  ]

  return (
    <main>

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="brand-name">Shiney Rose<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
        </div>

        <a href="#contact" className="nav-button">Let's Connect ↗</a>
      </nav>


      {/* HERO */}

      <section className="hero" id="home">

        <div className="hero-background"></div>

        <div className="hero-content">
          <div className="availability">
            <span></span> OPEN TO INTERNSHIPS & OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Shiney
            <br />
            <span>Rose<span className="full-stop">.</span></span>
          </h1>

          <div className="hero-role">
            <span className="role-line"></span>
            AI & DATA SCIENCE ENGINEER
          </div>

          <p className="hero-description">
            Exploring the intersection of Artificial Intelligence,
            Machine Learning and Software Development.
            I build practical applications that turn data and
            intelligent systems into meaningful experiences.
          </p>

          <div className="hero-buttons">
           <a href="#projects" className="button-primary">
             Explore My Projects ↗
           </a>

           <a href="/resume.pdf"
             download="Shiney_rose_resume_.pdf"
             className="button-secondary">
             Download Resume ↓
           </a>

           <a href="#contact" className="button-secondary">
             Get In Touch
           </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/shineyrose433-123" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="https://linkedin.com/in/shiney-rose-675857299" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          </div>
        </div>


        {/* RIGHT SIDE TECH VISUAL */}

        <div className="hero-art">

          <div className="art-glow"></div>

          <div className="art-grid"></div>

          <div className="orbit orbit-1"></div>
          <div className="orbit orbit-2"></div>
          <div className="orbit orbit-3"></div>

          <div className="central-node">
            <span className="node-caption">ARTIFICIAL INTELLIGENCE</span>
            <strong>AI</strong>
            <span className="node-bottom">BUILD · LEARN · INNOVATE</span>
          </div>

          <div className="tech-float float-1">
            <span>⌘</span> Python
          </div>

          <div className="tech-float float-2">
            <span>✦</span> Machine Learning
          </div>

          <div className="tech-float float-3">
            <span>◈</span> Data Science
          </div>

          <div className="tech-float float-4">
            <span>✧</span> NLP & LLMs
          </div>

          <div className="code-window">
            <div className="window-top">
              <i></i><i></i><i></i>
              <span>intelligence.py</span>
            </div>
            <p><span>01</span> model = AI()</p>
            <p><span>02</span> model.learn(data)</p>
            <p><span>03</span> result = model.predict()</p>
            <p className="code-result"><span>04</span> Building what's next_</p>
          </div>

        </div>

        <div className="hero-bottom">
          <span>BASED IN BENGALURU, INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>


      {/* QUICK STATS */}

      <section className="stats-section reveal">
        <div className="stat-item">
          <strong>05<span>+</span></strong>
          <p>PROJECTS & APPLICATIONS</p>
        </div>
        <div className="stat-item">
          <strong>02</strong>
          <p>LIVE DEPLOYED APPLICATIONS</p>
        </div>
        <div className="stat-item">
          <strong>91<span>%</span></strong>
          <p>RESUME SKILL EXTRACTION ACCURACY</p>
        </div>
        <div className="stat-item">
          <strong>87<span>%</span></strong>
          <p>STRESS MODEL ACCURACY</p>
        </div>
      </section>


      {/* ABOUT */}

      <section className="section about-section" id="about">

        <div className="section-top reveal">
          <span className="section-label">01 / ABOUT ME</span>
          <span className="section-line"></span>
          <span className="section-side-text">THE PERSON BEHIND THE CODE</span>
        </div>

        <div className="about-layout">

          <div className="about-heading reveal">
            <h2>
              Curious mind.
              <br />
              <span>Technical vision.</span>
              <br />
              Real-world impact.
            </h2>
          </div>

          <div className="about-copy reveal">
            <p className="large-copy">
              I'm Shiney, an AI & Data Science undergraduate at
              REVA University, Bengaluru.
            </p>

            <p>
              My engineering journey began with Electronics and
              Communication, giving me a foundation in hardware,
              automation and engineering systems. I am now focused
              on building my expertise in artificial intelligence,
              machine learning and software development.
            </p>

            <p>
              I enjoy developing end-to-end applications — working
              with data, experimenting with models, integrating
              intelligent systems and building interfaces that
              people can actually use.
            </p>

            <p>
              My interests include Generative AI, semantic search,
              NLP, predictive analytics and computer vision.
              I'm motivated by learning through building and
              solving practical problems.
            </p>

            <a href="#projects" className="text-link">DISCOVER MY WORK ↗</a>
          </div>

        </div>

        <div className="about-facts reveal">
          <div>
            <span>01</span>
            <h3>AI & DATA SCIENCE</h3>
            <p>Current academic focus</p>
          </div>
          <div>
            <span>02</span>
            <h3>SOFTWARE DEVELOPMENT</h3>
            <p>Building practical applications</p>
          </div>
          <div>
            <span>03</span>
            <h3>CONTINUOUS LEARNING</h3>
            <p>Experimenting with new technologies</p>
          </div>
        </div>

      </section>


      {/* SKILLS */}

      <section className="section skills-section" id="skills">

        <div className="section-top reveal">
          <span className="section-label">02 / TECH STACK</span>
          <span className="section-line"></span>
          <span className="section-side-text">TOOLS OF MY TRADE</span>
        </div>

        <div className="section-intro reveal">
          <h2>My technical <span>universe.</span></h2>
          <p>
            A growing toolkit across programming, intelligent systems,
            data and application development.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card reveal" key={group.title}>
              <div className="skill-card-top">
                <span>{group.icon}</span>
                <span className="skill-arrow">↗</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.subtitle}</p>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </section>


      {/* PROJECTS */}

      <section className="section projects-section" id="projects">

        <div className="section-top reveal">
          <span className="section-label">03 / FEATURED PROJECTS</span>
          <span className="section-line"></span>
          <span className="section-side-text">IDEAS MADE REAL</span>
        </div>

        <div className="section-intro reveal">
          <h2>Selected <span>work.</span></h2>
          <p>
            Projects that reflect my exploration of intelligent
            systems, predictive models and real-world applications.
          </p>
        </div>

        <div className="projects-list">

          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>

              <div className={`project-art ${project.visual}`}>
                <div className="project-art-orbit"></div>
                <div className="project-art-core">{project.symbol}</div>
                <span className="project-art-caption">{project.type}</span>
                <span className="project-art-number">{project.number}</span>
                <div className="project-art-decoration">✳</div>
              </div>

              <div className="project-content">
                <div className="project-category">{project.type}</div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-details">
                  {project.details.map((detail) => (
                    <div key={detail}>
                      <span>✦</span>
                      {detail}
                    </div>
                  ))}
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="project-metric">
                    <strong>{project.metric}</strong>
                    <span>{project.metricText}</span>
                  </div>

                  <div className="project-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">GITHUB ↗</a>
                    )}
                  </div>
                </div>
              </div>

            </article>
          ))}

        </div>
      </section>


      {/* EXPERIENCE */}

      <section className="section experience-section" id="experience">

        <div className="section-top reveal">
          <span className="section-label">04 / EXPERIENCE</span>
          <span className="section-line"></span>
          <span className="section-side-text">LEARNING BY DOING</span>
        </div>

        <div className="section-intro reveal">
          <h2>Experience & <span>exposure.</span></h2>
          <p>Learning, contributing and building beyond the classroom.</p>
        </div>

        <div className="experience-timeline">

          <article className="experience-card reveal">
            <div className="experience-date">APR — AUG 2026</div>
            <div className="experience-marker"></div>
            <div className="experience-info">
              <span>PROFESSIONAL EXPERIENCE</span>
              <h3>Virtual Assistant</h3>
              <h4>WoodBows · Chennai</h4>
              <p>
                Supported US-based clients with administrative,
                operational and coordination tasks, gaining
                practical experience in remote workflows and
                business operations.
              </p>
              <div className="experience-tags">
                <span>ADP</span>
                <span>OwnerRez</span>
                <span>Data Management</span>
                <span>Scheduling</span>
                <span>Client Support</span>
              </div>
            </div>
          </article>

          <article className="experience-card reveal">
            <div className="experience-date">TECHNICAL TRAINING</div>
            <div className="experience-marker"></div>
            <div className="experience-info">
              <span>INDUSTRIAL TECHNOLOGY</span>
              <h3>Technical Trainee</h3>
              <h4>GTTC · Rajajinagar</h4>
              <p>
                Gained exposure to industrial automation and
                engineering technologies, connecting my electronics
                background with practical applications.
              </p>
              <div className="experience-tags">
                <span>PLC</span>
                <span>Robotics</span>
                <span>IoT</span>
                <span>Mechatronics</span>
                <span>SCADA</span>
              </div>
            </div>
          </article>

        </div>
      </section>


      {/* EDUCATION */}

      <section className="section education-section" id="education">

        <div className="section-top reveal">
          <span className="section-label">05 / EDUCATION</span>
          <span className="section-line"></span>
          <span className="section-side-text">MY FOUNDATION</span>
        </div>

        <div className="section-intro reveal">
          <h2>Where it <span>began.</span></h2>
          <p>Two engineering disciplines. One evolving journey.</p>
        </div>

        <div className="education-grid">

          <article className="education-card reveal">
            <span className="education-index">01</span>
            <span className="education-type">UNDERGRADUATE</span>
            <h3>Bachelor of Technology</h3>
            <h4>Artificial Intelligence & Data Science</h4>
            <p>REVA University · Bengaluru</p>
            <span className="education-status">FINAL YEAR</span>
          </article>

          <article className="education-card reveal">
            <span className="education-index">02</span>
            <span className="education-type">DIPLOMA</span>
            <h3>Diploma in Engineering</h3>
            <h4>Electronics & Communication Engineering</h4>
            <p>Ramaiah Polytechnic</p>
            <span className="education-status">COMPLETED</span>
          </article>

        </div>
      </section>


      {/* CONTACT */}

      <section className="contact-section" id="contact">

        <div className="contact-glow"></div>

        <div className="contact-inner reveal">
          <span className="section-label">06 / LET'S CONNECT</span>

          <h2>
            Let's create
            <br />
            something <span>intelligent.</span>
          </h2>

          <p>
            Have an opportunity, an interesting idea or a project
            in mind? I'd love to connect and explore what we can build.
          </p>

          <a href="mailto:shineyrose433@gmail.com" className="button-primary">
            Start a Conversation ↗
          </a>
        </div>

        <div className="contact-details reveal">

          <a href="mailto:shineyrose433@gmail.com">
            <span>EMAIL</span>
            <strong>shineyrose433@gmail.com ↗</strong>
          </a>

          <a href="tel:+919108861182">
            <span>PHONE</span>
            <strong>+91 9108861182 ↗</strong>
          </a>

          <a href="https://wa.me/919108861182" target="_blank" rel="noreferrer">
            <span>WHATSAPP</span>
            <strong>Let's connect ↗</strong>
          </a>

          <a href="https://linkedin.com/in/shiney-rose-675857299" target="_blank" rel="noreferrer">
            <span>LINKEDIN</span>
            <strong>Professional profile ↗</strong>
          </a>

          <a href="https://github.com/shineyrose433-123" target="_blank" rel="noreferrer">
            <span>GITHUB</span>
            <strong>Explore my code ↗</strong>
          </a>

        </div>
      </section>


      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="footer-name">Shiney Rose<span>.</span></a>
        <p>Designed & built with curiosity. © 2026</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </main>
  )
}

export default App