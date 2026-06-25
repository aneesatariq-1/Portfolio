import React, { useState } from 'react'

// ============================================================
// DATA
// ============================================================

const projectsData = [
  {
    id: 1,
    title: "Tech Store",
    category: "Web Development",
    tech: ["React", "HTML", "CSS", "Node.js", "Express"],
    description: "Full-stack e-commerce store for tech products with authentication and shopping cart functionality.",
    image: "https://picdb-api.arkynox.com/v/ZjZcQDQpa6GNBdp",
    githubLink: "https://github.com/aneesatariq-1/techstore-pro",
    liveLink: "https://techstore-pro-rho.vercel.app/",
    isDeployed: true,
  },
  {
    id: 2,
    title: "Quiz Management System",
    category: "C++ / OOP",
    tech: ["C++", "OOP", "Data Structures"],
    description: "Console-based quiz system with question banks, scoring, and user management using object-oriented principles.",
    image: "https://picdb-api.arkynox.com/v/Ax2HZMjJ7D6pckK",
    githubLink: "https://github.com/aneesatariq-1/quiz-management-system",
    liveLink: null,
    isDeployed: false,
  },
  {
    id: 3,
    title: "Number Base Converter",
    category: "Assembly Language",
    tech: ["Assembly Language"],
    description: "Assembly program to convert numbers between binary, decimal, octal, and hexadecimal bases.",
    image: "https://picdb-api.arkynox.com/v/iEHkNpyyszKPznC",
    githubLink: "https://github.com/aneesatariq-1/Computer-organization-and-assembly-language ",
    liveLink: null,
    isDeployed: false,
  },
  {
    id: 4,
    title: "Secure Chat Application",
    category: "Information Security",
    tech: ["Python", "Information Security"],
    description: "A secure 2-user chat application with GUI. Messages are encrypted using Fernet symmetric encryption, with automatic key exchange between server and client.",
    image: "https://picdb-api.arkynox.com/v/Ak2w8pKir7HHpNJ",
    githubLink: "https://github.com/aneesatariq-1/Information-security ",
    liveLink: null,
    isDeployed: false,
  },
  {
    id: 5,
    title: "CoreBite Enterprises Network Design",
    category: "Computer Network",
    tech: ["Cisco Packet Tracer"],
    description: "Complete network design and report for CoreBite Enterprises using Cisco Packet Tracer with topology and IP planning.",
    image: "https://picdb-api.arkynox.com/v/biwJxnzi7ASS8GH",
    githubLink: "https://github.com/aneesatariq-1/Computer-network",
    liveLink: null,
    isDeployed: false,
  },
  {
    id: 6,
    title: "Learning Management System",
    category: "Software Engineering",
    tech: ["Jira", "HTML", "CSS", "JavaScript"],
    description: "LMS with admin (delete/update assignments & quizzes), teacher (upload content), student (view & submit solutions). Jira used for project management.",
    image: "https://picdb-api.arkynox.com/v/PsE6sp6kiXmXJfP",
    githubLink: "https://github.com/aneesatariq-1/Software-Engeenring",
    liveLink: "https://learning-management-system-ashy-xi.vercel.app/",
    isDeployed: true,
  },
  {
    id: 7,
    title: "Book Recommendation System",
    category: "Artificial Intelligence",
    tech: ["Python", "CSV", "TF-IDF"],
    description: "AI-powered system that recommends 5 books based on user keywords using TF-IDF algorithm on CSV data.",
    image: "https://picdb-api.arkynox.com/v/G8wG5AcrpsJWCF7",
    githubLink: "https://github.com/aneesatariq-1/Artificial-intelligence",
    liveLink: "https://bookrecommendationsystem-pi.vercel.app/",
    isDeployed: true,
  },
  {
    id: 8,
    title: "Bidding Management System",
    category: "Database",
    tech: ["MySQL", "ER Diagram"],
    description: "Database system for managing bids with complete ER diagram, schema design, and MySQL implementation.",
    image: "https://picdb-api.arkynox.com/v/QkiBD4QXMHyRdGW",
    githubLink: "https://github.com/aneesatariq-1/Databases ",
    liveLink: null,
    isDeployed: false,
  },
  {
    id: 9,
    title: "House Price Prediction",
    category: "Machine Learning",
    tech: ["Python", "Multiple Linear Regression"],
    description: "ML model that predicts house prices based on number of bedrooms and square footage using multiple linear regression.",
    image: "https://picdb-api.arkynox.com/v/zWDwGhceDFaTZZc",
    githubLink: "https://github.com/aneesatariq-1/Machine-Learning- ",
    liveLink: null,
    isDeployed: false,
  },
]

const skillsData = [
  { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#E44D26' },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
  { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#F7DF1E' },
  { name: 'React', icon: 'fa-brands fa-react', color: '#61DAFB' },
  { name: 'Node.js', icon: 'fa-brands fa-node', color: '#68A063' },
  { name: 'Python', icon: 'fa-brands fa-python', color: '#3776AB' },
  { name: 'MySQL', icon: 'fa-solid fa-database', color: '#00758F' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
  { name: 'GitHub', icon: 'fa-brands fa-github', color: '#ffffff' },
  { name: 'Figma', icon: 'fa-brands fa-figma', color: '#F24E1E' },
  { name: 'Assembly', icon: 'fa-solid fa-microchip', color: '#6E4C41' },
  { name: 'C++', icon: 'fa-solid fa-code', color: '#00599C' },
]

const experiences = [
  {
    title: 'Full-Stack Web Developer',
    company: 'Freelance / Personal Projects',
    duration: '2024 – Present',
    description: 'Built full-stack web applications using React, Node.js, Express, and MySQL. Designed responsive UIs with HTML, CSS, and JavaScript.',
  },
  {
    title: 'Author & Researcher',
    company: 'Self-Published',
    duration: '2025 – Present',
    description: 'Published first book "Reality of World" exploring psychology and human behavior. Wrote articles on diverse topics blending research with analytical thinking.',
  },
  {
    title: 'Public Speaker & Presenter',
    company: 'Various Events',
    duration: '2023 – Present',
    description: 'Delivered talks on technology, psychology, and personal development. Participated in workshops and seminars.',
  },
  {
    title: 'Computer Science Student',
    company: 'Arid Agriculture University',
    duration: '2023 – 2027 (Expected)',
    description: 'Student with coursework in Data Structures, Algorithms, OOP, Database Systems, and Assembly Language, with a focus on AI and Machine Learning.',
  },
]

// ============================================================
// COMPONENTS
// ============================================================

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const links = ['Home', 'About', 'Skills', 'Projects', 'Book', 'Experience', 'Contact']

  return (
    <nav className="navbar fixed top-0 left-0 w-full z-50 py-4">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold">
          Aneesa<span className="gradient-text">.</span>
        </a>

        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-[#FF6B00] transition text-sm font-medium">
              {link}
            </a>
          ))}
        </div>

        <button className="md:hidden text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0a0a0a] py-4 px-6 flex flex-col gap-4 border-b border-orange-500/10">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-[#FF6B00] transition" onClick={() => setIsOpen(false)}>
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[#FFA500] text-lg font-medium">Hello, I'm</p>
          <h1 className="text-5xl md:text-6xl font-extrabold gradient-text mt-2">Aneesa Tariq</h1>
          <p className="text-gray-300 text-lg mt-4 leading-relaxed">
            Computer Science Student | AI Enthusiast | Full-Stack Web Developer | Author of "Reality of World"
          </p>
          <p className="text-gray-400 mt-4 leading-relaxed">
            Building tech that understands people — blending full-stack development with AI, research, and human-centered innovation.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <a href="#projects" className="gradient-bg text-black font-bold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition transform hover:-translate-y-1">
              Explore My Work
            </a>
            <a href="#contact" className="border-2 border-[#FF6B00] text-white font-bold px-8 py-3 rounded-full hover:bg-[#FF6B00] hover:text-black transition transform hover:-translate-y-1">
              Hire Me
            </a>
          </div>
          <div className="flex gap-5 mt-8 text-2xl">
            <a href="https://github.com/aneesatariq-1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FF6B00] transition">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/aneesa-tariq-799155387" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FF6B00] transition">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:aneesawork1@gmail.com" className="text-gray-400 hover:text-[#FF6B00] transition">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="https://drive.google.com/file/d/1Qctu_QkPzDGA08UpJUZhzNFXWqEYorSL/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FF6B00] transition">
              <i className="fas fa-file-pdf"></i>
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full bg-orange-500/10 glow-pulse"></div>
            <img
              src="https://picdb-api.arkynox.com/v/2pGbCDeHmDjBh4s"
              alt="Aneesa Tariq"
              className="w-full h-full rounded-full object-cover border-4 border-[#FF6B00] relative z-10"
              onError={(e) => e.target.src = 'https://ui-avatars.com/api/?name=Aneesa+Tariq&background=FF6B00&color=fff&size=400'}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">About Me</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="md:col-span-2 space-y-4 text-gray-300 leading-relaxed">
            <p>
              I'm a <span className="text-[#FFA500] font-semibold">Computer Science student</span> at Arid Agriculture University,
              passionate about building full-stack web applications and exploring the intersection
              of technology, psychology, and human behavior.
            </p>
            <p>
              With a strong foundation in <span className="text-[#FFA500] font-semibold">HTML, CSS, JavaScript, Python, React, Node.js, Express, and MySQL</span>,
              I enjoy creating meaningful digital experiences. I also work with Assembly language and C++,
              which keeps me grounded in how computers actually work.
            </p>
            <p>
              Beyond coding, I'm an <span className="text-[#FFA500] font-semibold">author</span> and <span className="text-[#FFA500] font-semibold">researcher</span>.
              My first book, <span className="italic text-[#FF6B00]">"Reality of World"</span>, explores psychology and human behavior
              in the modern generation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#141414] p-6 rounded-xl text-center border border-orange-500/10 hover:border-orange-500 transition">
              <h3 className="text-3xl font-bold gradient-text">9+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>
            <div className="bg-[#141414] p-6 rounded-xl text-center border border-orange-500/10 hover:border-orange-500 transition">
              <h3 className="text-3xl font-bold gradient-text">1</h3>
              <p className="text-gray-400 text-sm">Book Published</p>
            </div>
            <div className="bg-[#141414] p-6 rounded-xl text-center border border-orange-500/10 hover:border-orange-500 transition">
              <h3 className="text-3xl font-bold gradient-text">AI</h3>
              <p className="text-gray-400 text-sm">Enthusiast</p>
            </div>
            <div className="bg-[#141414] p-6 rounded-xl text-center border border-orange-500/10 hover:border-orange-500 transition">
              <h3 className="text-3xl font-bold gradient-text">ML</h3>
              <p className="text-gray-400 text-sm">Learner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">My Skills</h2>
        <p className="text-gray-400 text-center mt-3 max-w-2xl mx-auto">
          Technologies and tools I work with to build meaningful solutions
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mt-10">
          {skillsData.map((skill) => (
            <div key={skill.name} className="skill-card p-5 rounded-xl text-center">
              <i className={`${skill.icon} text-4xl`} style={{ color: skill.color }}></i>
              <p className="text-gray-300 text-sm mt-2 font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(projectsData.map(p => p.category))]
  const filtered = filter === 'All' ? projectsData : projectsData.filter(p => p.category === filter)

  return (
    <section id="projects" className="bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">My Projects</h2>
        <p className="text-gray-400 text-center mt-3 max-w-2xl mx-auto">
          A collection of my work across web development, AI, machine learning, and more
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn px-5 py-2 rounded-full text-sm font-medium ${filter === cat ? 'active' : 'text-gray-300'}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filtered.map((project) => (
            <div key={project.id} className="project-card rounded-xl overflow-hidden">
              <div className="relative h-56 w-full overflow-hidden bg-[#0a0a0a]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain bg-[#0a0a0a]"
                  onError={(e) => e.target.src = `https://via.placeholder.com/400x250/1a1a1a/FF6B00?text=${project.title}`}
                />
                <div className="project-overlay absolute inset-0 flex items-center justify-center gap-3">
                  {project.isDeployed && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="gradient-bg text-black font-bold px-4 py-2 rounded-full text-sm flex items-center gap-2">
                      <i className="fas fa-external-link-alt"></i> Live
                    </a>
                  )}
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="gradient-bg text-black font-bold px-4 py-2 rounded-full text-sm flex items-center gap-2">
                    <i className="fab fa-github"></i> Code
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-[#FFA500] text-sm font-medium">{project.category}</p>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag px-3 py-1 rounded-full text-xs font-medium">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FF6B00] transition text-sm flex items-center gap-1">
                    <i className="fab fa-github"></i> Code
                  </a>
                  {project.isDeployed && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FF6B00] transition text-sm flex items-center gap-1">
                      <i className="fas fa-external-link-alt"></i> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Book() {
  return (
    <section id="book">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">My Book</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center mt-10">
          <div className="flex justify-center">
            <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl border-2 border-[#FF6B00] shadow-2xl shadow-orange-500/20 overflow-hidden bg-[#1a1a1a]">
              <img 
                src="https://picdb-api.arkynox.com/v/x64KXFafSFHxJ6R" 
                alt="Reality of World Book Cover"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="w-full h-full gradient-bg flex flex-col items-center justify-center">
                      <i class="fas fa-book-open text-6xl text-white"></i>
                      <span class="text-white font-bold text-xl text-center px-4">Reality of World</span>
                    </div>
                  `;
                }}
              />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold gradient-text">Reality of World</h3>
            <p className="text-gray-300 text-lg mt-1">Exploring Psychology & Human Behavior in the Modern Generation</p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              In this book, I dive deep into the complexities of human psychology,
              behavioral patterns, and how the modern generation navigates identity,
              relationships, and purpose. A blend of research, observation, and
              personal insight.
            </p>
            <a href="https://realityofworld.netlify.app/" target="_blank" rel="noopener noreferrer" className="gradient-bg text-black font-bold px-8 py-3 rounded-full inline-flex items-center gap-2 mt-6 hover:shadow-lg hover:shadow-orange-500/30 transition">
              <i className="fas fa-external-link-alt"></i> Read More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="bg-[#0f0f0f]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">Experience</h2>
        <p className="text-gray-400 text-center mt-3 max-w-2xl mx-auto">
          My journey through development, research, and academia
        </p>
        <div className="mt-10 space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white">{exp.title}</h3>
              <p className="text-[#FFA500] font-medium">{exp.company}</p>
              <span className="text-gray-500 text-sm">{exp.duration}</span>
              <p className="text-gray-400 mt-2 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// ADMIN PANEL COMPONENT
// ============================================================

function AdminPanel({ onClose, onUpdateAbout, onUpdateBookImage, onUpdateProjectLink }) {
  const [aboutText, setAboutText] = useState('')
  const [bookImage, setBookImage] = useState('')
  const [projectId, setProjectId] = useState('')
  const [newLink, setNewLink] = useState('')

  const handleSave = () => {
    if (aboutText) onUpdateAbout(aboutText)
    if (bookImage) onUpdateBookImage(bookImage)
    if (projectId && newLink) onUpdateProjectLink(projectId, newLink)
    alert('✅ Changes saved successfully!')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-[999] flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-orange-500/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold gradient-text">Admin Panel</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-white font-bold mb-2">Update About Section</h3>
            <p className="text-gray-500 text-sm mb-2">Each paragraph on a new line</p>
            <textarea
              className="w-full p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none resize-none"
              rows="6"
              placeholder="Enter new about text..."
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
            />
          </div>

          <div>
            <h3 className="text-white font-bold mb-2">Update Book Image</h3>
            <p className="text-gray-500 text-sm mb-2">Enter direct image URL</p>
            <input
              type="text"
              className="w-full p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none"
              placeholder="Enter image URL"
              value={bookImage}
              onChange={(e) => setBookImage(e.target.value)}
            />
          </div>

          <div>
            <h3 className="text-white font-bold mb-2">Update Project Live Link</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                className="flex-1 p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="">Select Project</option>
                {projectsData.map((p) => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
              <input
                type="text"
                className="flex-1 p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none"
                placeholder="Enter live link (https://...)"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
              />
            </div>
            {projectId && (
              <p className="text-gray-500 text-sm mt-2">
                Current link: {projectsData.find(p => p.id === parseInt(projectId))?.liveLink || 'No link set'}
              </p>
            )}
          </div>

          <button
            onClick={handleSave}
            className="w-full gradient-bg text-black font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition"
          >
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [showAdmin, setShowAdmin] = useState(false)
  const [isAdminLogin, setIsAdminLogin] = useState(false)
  const [adminUsername, setAdminUsername] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  // State for editable content
  const [aboutTexts, setAboutTexts] = useState([
    "I'm a Computer Science student at Arid Agriculture University, passionate about building full-stack web applications and exploring the intersection of technology, psychology, and human behavior.",
    "With a strong foundation in HTML, CSS, JavaScript, Python, React, Node.js, Express, and MySQL, I enjoy creating meaningful digital experiences. I also work with Assembly language and C++, which keeps me grounded in how computers actually work.",
    "Beyond coding, I'm an author and researcher. My first book, \"Reality of World\", explores psychology and human behavior in the modern generation."
  ])
  const [bookImage, setBookImage] = useState('https://picdb-api.arkynox.com/v/x64KXFafSFHxJ6R')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    setForm({ name: '', email: '', message: '' })
  }

  const handleAdminLogin = (e) => {
    e.preventDefault()
    if (adminUsername === 'aneesa tariq' && adminPassword === 'aneesa12') {
      setIsAdminLogin(true)
      setShowAdmin(true)
      setAdminUsername('')
      setAdminPassword('')
    } else {
      alert('❌ Invalid username or password!')
    }
  }

  const updateAbout = (newText) => {
    const paragraphs = newText.split('\n').filter(p => p.trim())
    setAboutTexts(paragraphs)
  }

  const updateBookImage = (newImage) => {
    setBookImage(newImage)
  }

  const updateProjectLink = (id, link) => {
    const project = projectsData.find(p => p.id === parseInt(id))
    if (project) {
      project.liveLink = link
      project.isDeployed = true
    }
  }

  return (
    <>
      <section id="contact">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold gradient-text text-center">Let's Connect</h2>
          <p className="text-gray-400 text-center mt-3 max-w-2xl mx-auto">
            Have a project, idea, or just want to say hi? Reach out!
          </p>
          <div className="grid md:grid-cols-2 gap-10 mt-10">
            <div>
              <h3 className="text-2xl font-bold gradient-text">Get in Touch</h3>
              <p className="text-gray-400 mt-3 leading-relaxed">
                I'm always open to new opportunities, collaborations, or interesting conversations.
                Feel free to reach out through any of the platforms below.
              </p>
              <div className="flex flex-col gap-3 mt-6">
                <a href="https://www.linkedin.com/in/aneesa-tariq-799155387" target="_blank" rel="noopener noreferrer" className="social-link bg-[#141414] p-4 rounded-xl flex items-center gap-3 text-gray-300 border border-orange-500/10">
                  <i className="fab fa-linkedin text-2xl text-[#0A66C2]"></i> LinkedIn
                </a>
                <a href="https://github.com/aneesatariq-1" target="_blank" rel="noopener noreferrer" className="social-link bg-[#141414] p-4 rounded-xl flex items-center gap-3 text-gray-300 border border-orange-500/10">
                  <i className="fab fa-github text-2xl"></i> GitHub
                </a>
                <a href="mailto:aneesawork1@gmail.com" className="social-link bg-[#141414] p-4 rounded-xl flex items-center gap-3 text-gray-300 border border-orange-500/10">
                  <i className="fas fa-envelope text-2xl text-[#EA4335]"></i> Email
                </a>
                <a href="https://www.instagram.com/aneesacreates_" target="_blank" rel="noopener noreferrer" className="social-link bg-[#141414] p-4 rounded-xl flex items-center gap-3 text-gray-300 border border-orange-500/10">
                  <i className="fab fa-instagram text-2xl text-[#E4405F]"></i> Instagram
                </a>
              </div>

              <button
                onClick={() => setShowAdmin(true)}
                className="mt-6 text-gray-500 hover:text-[#FF6B00] transition text-sm flex items-center gap-2"
              >
                <i className="fas fa-lock"></i> Admin Panel
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="contact-input p-4 rounded-xl text-white placeholder-gray-500"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="contact-input p-4 rounded-xl text-white placeholder-gray-500"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="contact-input p-4 rounded-xl text-white placeholder-gray-500 resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
              <button type="submit" className="gradient-bg text-black font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition">
                <i className="fas fa-paper-plane mr-2"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Admin Login Modal */}
      {showAdmin && !isAdminLogin && (
        <div className="fixed inset-0 bg-black/80 z-[999] flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] rounded-2xl p-8 max-w-md w-full border border-orange-500/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold gradient-text">Admin Login</h2>
              <button onClick={() => { setShowAdmin(false); setIsAdminLogin(false) }} className="text-gray-400 hover:text-white text-2xl">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <input
                type="text"
                placeholder="Username"
                className="w-full p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 rounded-xl bg-[#0a0a0a] text-white border border-orange-500/20 focus:border-[#FF6B00] outline-none"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
              />
              <button type="submit" className="w-full gradient-bg text-black font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition">
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Admin Panel */}
      {showAdmin && isAdminLogin && (
        <AdminPanel
          onClose={() => { setShowAdmin(false); setIsAdminLogin(false) }}
          onUpdateAbout={updateAbout}
          onUpdateBookImage={updateBookImage}
          onUpdateProjectLink={updateProjectLink}
        />
      )}
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0f0f0f] border-t border-orange-500/10 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <span className="text-2xl font-bold">Aneesa<span className="gradient-text">.</span></span>
            <p className="text-gray-500 text-sm">Building tech that understands people</p>
          </div>
          <div className="flex gap-5 text-2xl">
            <a href="https://github.com/aneesatariq-1" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#FF6B00] transition">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/aneesa-tariq-799155387" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#FF6B00] transition">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:aneesawork1@gmail.com" className="text-gray-500 hover:text-[#FF6B00] transition">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="https://www.instagram.com/aneesacreates_" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#FF6B00] transition">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
        <div className="text-center text-gray-600 text-sm mt-6 pt-4 border-t border-gray-800">
          © 2026 Aneesa Tariq. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

// ============================================================
// APP
// ============================================================

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Book />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}

export default App