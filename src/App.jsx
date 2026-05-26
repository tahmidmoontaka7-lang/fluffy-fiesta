export default function Portfolio() {
  const projects = [
    {
      title: "VarsityMart",
      desc: "Full-stack campus marketplace platform for university students.",
      tech: "React • Node.js • MongoDB",
    },
    {
      title: "Realtime Chat App",
      desc: "Socket.IO based live chat application with authentication.",
      tech: "React • Express • Socket.IO",
    },
    {
      title: "Modern E-Commerce UI",
      desc: "Responsive shopping website with smooth animations.",
      tech: "React • Tailwind CSS",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Socket.IO",
    "Git & GitHub",
  "C",
  "C++",
  "Python",

  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-black/40 border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            Tahmid<span className="text-gray-400">.</span>
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black opacity-70"></div>

        <div className="relative z-10 text-center max-w-4xl">
          <p className="text-gray-400 mb-4 tracking-[4px] uppercase text-sm">
            MERN Stack Developer
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Building Modern
            <br />
            Web Experiences.
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            I create responsive full-stack websites and modern web applications
            using React, Node.js, MongoDB and clean UI design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a
              href="#projects"
              className="bg-white text-black px-8 py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-white/20 px-8 py-3 rounded-2xl hover:bg-white hover:text-black transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-gray-500 uppercase tracking-[3px] mb-3 text-sm">
              About Me
            </p>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Passionate About Building Real Web Applications.
            </h2>

            <p className="text-gray-400 leading-relaxed text-lg">
              I'm a MERN stack developer focused on creating responsive,
              user-friendly and modern web applications. I enjoy building
              full-stack projects, solving real problems and improving UI/UX.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Frontend</h3>
                <p className="text-gray-400">
                  React, JavaScript, Tailwind CSS, Responsive Design
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2">Backend</h3>
                <p className="text-gray-400">
                  Node.js, Express.js, MongoDB, REST API
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2">Currently Learning</h3>
                <p className="text-gray-400">
                  Advanced React patterns, authentication systems and scalable
                  backend architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-28 px-6 bg-white/[0.03]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 uppercase tracking-[3px] mb-3 text-sm">
            Skills
          </p>

          <h2 className="text-4xl font-bold mb-16">Technologies I Use</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl py-8 hover:scale-105 hover:bg-white/10 transition duration-300"
              >
                <p className="font-medium text-lg">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gray-500 uppercase tracking-[3px] mb-3 text-sm">
              Portfolio
            </p>

            <h2 className="text-4xl font-bold">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition duration-300"
              >
                <div className="h-52 bg-gradient-to-br from-gray-800 to-gray-900"></div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

                  <p className="text-gray-400 mb-5 leading-relaxed">
                    {project.desc}
                  </p>

                  <p className="text-sm text-gray-500 mb-6">{project.tech}</p>

                  <div className="flex gap-4">
                    <button className="bg-white text-black px-5 py-2 rounded-xl font-medium hover:scale-105 transition">
                      Live Demo
                    </button>

                    <button className="border border-white/20 px-5 py-2 rounded-xl hover:bg-white hover:text-black transition">
                      GitHub
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6 bg-white/[0.03]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 uppercase tracking-[3px] mb-3 text-sm">
            Contact
          </p>

          <h2 className="text-5xl font-bold mb-6">Let's Work Together</h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Have a project idea or want to collaborate? Feel free to contact me.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div className="bg-white/5 border border-white/10 px-8 py-5 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">Email</p>
              <p className="text-lg">tahmidmoontaka7@gmail.com</p>
            </div>

            <div className="bg-white/5 border border-white/10 px-8 py-5 rounded-2xl">
              <p className="text-gray-500 text-sm mb-1">GitHub</p>
              <p className="text-lg">https://github.com/tahmidmoontaka7-lang</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        © 2026 Tahmid. All rights reserved.
      </footer>
    </div>
  );
}
