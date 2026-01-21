import React, { useEffect } from 'react';

const Myskills = () => {


  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML", icon: "html5", color: "text-orange-500" },
        { name: "CSS", icon: "css3", color: "text-blue-500" },
        { name: "JavaScript", icon: "javascript", color: "text-yellow-500" },
        { name: "React.js", icon: "react", color: "text-cyan-400" },
        { name: "Redux", icon: "redux", color: "text-purple-500" },
        { name: "Tailwind CSS", icon: "tailwind", color: "text-teal-400" },
        { name: "Bootstrap", icon: "bootstrap", color: "text-purple-600" }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", icon: "nodejs", color: "text-green-500" },
        { name: "Express.js", icon: "express", color: "text-gray-300" },
        { name: "FastAPI", icon: "fastapi", color: "text-green-400" }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", icon: "mongodb", color: "text-green-600" },
        { name: "MySQL", icon: "mysql", color: "text-blue-400" }
      ]
    },
    {
      title: "Developer Tools",
      skills: [
        { name: "Git", icon: "git", color: "text-orange-600" },
        { name: "GitHub", icon: "github", color: "text-gray-800" },
        { name: "Postman", icon: "postman", color: "text-orange-500" },
        { name: "VS Code", icon: "vscode", color: "text-blue-500" },
        { name: "Thunder Client", icon: "thunder", color: "text-blue-400" }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", icon: "python", color: "text-blue-400" },
        { name: "C++", icon: "cpp", color: "text-blue-700" },
        { name: "JavaScript", icon: "javascript", color: "text-yellow-500" }
      ]
    }
  ];

  const getIcon = (iconName) => {
    const icons = {
      html5: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
        </svg>
      ),
      css3: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>
        </svg>
      ),
      javascript: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
        </svg>
      ),
      react: (
        <img className='h-9' src="/icons/react.svg" alt="" />
      ),
      redux: (
        <img className='h-9' src="/icons/redux.svg" alt="" />
      ),
      tailwind: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 6.036c-2.667 0-4.333 1.325-5 3.976 1-1.325 2.167-1.822 3.5-1.491.761.189 1.305.738 1.906 1.345C13.387 10.855 14.522 12 17 12c2.667 0 4.333-1.325 5-3.976-1 1.325-2.166 1.822-3.5 1.491-.761-.189-1.305-.738-1.907-1.345-.98-.99-2.114-2.134-4.593-2.134zM7 12c-2.667 0-4.333 1.325-5 3.976 1-1.326 2.167-1.822 3.5-1.491.761.189 1.305.738 1.907 1.345.98.989 2.115 2.134 4.594 2.134 2.667 0 4.333-1.325 5-3.976-1 1.325-2.167 1.822-3.5 1.491-.761-.189-1.305-.738-1.906-1.345C10.613 13.145 9.478 12 7 12z"/>
        </svg>
      ),
      bootstrap: (
        <img className='h-8' src="/icons/bootstrap.svg" alt="" />
      ),
      nodejs: (
        <img className='h-9' src="/icons/nodejs.svg" alt="" />
      ),
      express: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-6.025 9.094-4.27 1.895.97 3.103 3.037 3.103 5.249 0 3.589-2.983 6.512-6.64 6.512-2.18 0-4.153-1.067-5.337-2.714l2.547-1.386c.72 1.066 1.992 1.777 3.395 1.777 1.996 0 3.623-1.627 3.623-3.629 0-1.997-1.627-3.624-3.623-3.624-1.402 0-2.676.711-3.395 1.777L5.75 8.691c1.184-1.647 3.157-2.714 5.337-2.714 3.656 0 6.64 2.923 6.64 6.512 0 3.589-2.984 6.512-6.64 6.512-3.236 0-7.94-2.169-9.094-4.27l-.42-2.075z"/>
        </svg>
      ),
      fastapi: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2 16.5l-5-5 1.5-1.5 3.5 3.5 7.5-7.5 1.5 1.5-9 9z"/>
        </svg>
      ),
      mongodb: (
        <img className='h-9' src="/icons/mongo.svg" alt="" />
      ),
      mysql: (
        <img className='h-8' src="/icons/sql.svg" alt="" />
      ),
      git: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.081 1.9.432.721.72.721 1.884 0 2.604-.719.719-1.884.719-2.604 0-.539-.541-.674-1.337-.404-2.003L12.86 8.955v6.525c.176.086.342.203.488.348.713.713.713 1.869 0 2.582-.719.719-1.884.719-2.604 0-.719-.719-.719-1.884 0-2.604.177-.177.383-.318.602-.422V8.835c-.219-.104-.425-.245-.602-.422-.346-.346-.538-.812-.538-1.301 0-.489.192-.955.538-1.301.143-.143.304-.261.488-.348L8.727 2.916 1.545 10.1c-.603.604-.603 1.582 0 2.188l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187z"/>
        </svg>
      ),
      github: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
        </svg>
      ),
      postman: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2 16.5l-5-5 1.5-1.5 3.5 3.5 7.5-7.5 1.5 1.5-9 9z"/>
        </svg>
      ),
      vscode: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 00-1.276.057L.327 7.261A1 1 0 00.326 8.74L3.899 12 .326 15.26a1 1 0 00.001 1.479L1.65 17.94a.999.999 0 001.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 001.704.29l4.942-2.377A1.5 1.5 0 0024 20.06V3.94a1.5 1.5 0 00-.85-1.353zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
        </svg>
      ),
      thunder: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2 16.5l-5-5 1.5-1.5 3.5 3.5 7.5-7.5 1.5 1.5-9 9z"/>
        </svg>
      ),
      python: (
        <img className='h-8' src="/icons/python.svg" alt="" />
      ),
      cpp: (
        <img className='h-10' src="/icons/cpp.svg" alt="" />
      )
    };

    return icons[iconName] || (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10"/>
      </svg>
    );
  };

  return (
    <section id="skills" className="min-h-screen py-20 px-4 mx-10 relative">
      {/* Background decorative elements */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-purple-900/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-10 w-72 h-72 bg-blue-900/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></div>
            <span className="text-gray-300 font-medium tracking-wider">TECHNICAL STACK</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Tools and technologies I use to build modern web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-15">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="p-6 rounded-xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm hover:border-purple-500/20 transition-colors duration-300"
            >
              {/* Category Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                <div className="h-px w-16 bg-gradient-to-r from-purple-500 to-blue-500"></div>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200"
                  >
                    <div className={`${skill.color} opacity-90`}>
                      {getIcon(skill.icon)}
                    </div>
                    <div>
                      <div className="text-lg font-medium text-white">{skill.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
          
      </div>
    </section>
  );
};

export default Myskills;