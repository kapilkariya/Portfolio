import React, { useState } from 'react';

const Myprojects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      name: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
      skills: ["React.js", "Node.js", "MongoDB", "Express.js", "Redux", "Stripe API"],
      features: ["User Authentication", "Product Filtering", "Shopping Cart", "Payment Processing", "Admin Dashboard"],
      githubUrl: "https://github.com/yourusername/ecommerce-platform",
      liveDemoUrl: "https://ecommerce-demo.com",
      youtubeVideoId: "dQw4w9WgXcQ",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration, and progress tracking.",
      skills: ["React.js", "Socket.io", "MongoDB", "Node.js", "Tailwind CSS"],
      features: ["Real-time Updates", "Team Collaboration", "Task Assignment", "Progress Tracking", "File Attachments"],
      githubUrl: "https://github.com/yourusername/task-manager",
      liveDemoUrl: "https://taskmanager-demo.com",
      youtubeVideoId: "9bZkp7q19f0",
      imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Weather Dashboard",
      description: "A responsive weather application with location-based forecasting, charts, and historical data visualization.",
      skills: ["React.js", "OpenWeather API", "Chart.js", "Tailwind CSS", "Geolocation API"],
      features: ["Real-time Weather", "5-Day Forecast", "Location Search", "Data Visualization", "Dark/Light Mode"],
      githubUrl: "https://github.com/yourusername/weather-dashboard",
      liveDemoUrl: "https://weather-demo.com",
      youtubeVideoId: "JGwWNGJdvx8",
      imageUrl: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Blog Platform",
      description: "A modern blogging platform with rich text editing, user profiles, comments, and content management.",
      skills: ["React.js", "Node.js", "PostgreSQL", "Express.js", "Quill.js"],
      features: ["Rich Text Editor", "User Profiles", "Comments System", "Content Management", "Search Functionality"],
      githubUrl: "https://github.com/yourusername/blog-platform",
      liveDemoUrl: "https://blog-demo.com",
      youtubeVideoId: "CduA0TULnow",
      imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      name: "Fitness Tracker",
      description: "A comprehensive fitness tracking application with workout plans, progress analytics, and nutrition tracking.",
      skills: ["React.js", "Node.js", "MongoDB", "Chart.js", "JWT Authentication"],
      features: ["Workout Plans", "Progress Analytics", "Nutrition Tracking", "Goal Setting", "Social Features"],
      githubUrl: "https://github.com/yourusername/fitness-tracker",
      liveDemoUrl: "https://fitness-demo.com",
      youtubeVideoId: "OPf0YbXqDm0",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const handleProjectClick = (videoId) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="min-h-screen py-20 px-4 relative">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-purple-900/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-10 w-72 h-72 bg-blue-900/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></div>
            <span className="text-gray-300 font-medium tracking-wider">PORTFOLIO</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work, highlighting technical expertise and creative problem-solving
          </p>
        </div>

        {/* Projects Grid - Changed to 2 columns for better spacing */}
        <div className="md:max-w-[70vw] m-auto grid md:grid-cols-2 gap-8  md: gap-10">
          {projects.map((project) => (
            <div  
              key={project.id}
              className="flex flex-col rounded-xl overflow-hidden bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm hover:border-purple-500/20 transition-all duration-300"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Media */}
              <div 
                className="relative h-56 overflow-hidden cursor-pointer flex-shrink-0"
                onClick={() => handleProjectClick(project.youtubeVideoId)}
              >
                {/* Static Image */}
                <img
                  src={project.imageUrl}
                  alt={project.name}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    hoveredProject === project.id ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                
                {/* YouTube Video Overlay */}
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${project.youtubeVideoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${project.youtubeVideoId}&modestbranding=1&rel=0`}
                    title={project.name}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                
                {/* Play Button Overlay */}
                <div className={`absolute inset-0 flex items-center justify-center bg-black/50 transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-0' : 'opacity-100'
                }`}>
                  <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Hover Instructions - Moved to bottom */}
                <div className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-sm text-center transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-0' : 'opacity-100'
                }`}>
                  Hover to preview • Click to view
                </div>
              </div>

              {/* Project Content - Flex grow to push buttons to bottom */}
              <div className="flex flex-col flex-grow p-6">
                {/* Project Name */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                  {project.name}
                </h3>

                {/* Project Description */}
                <p className="text-gray-400 mb-5 text-sm flex-grow">
                  {project.description}
                </p>

                {/* Skills Used */}
                <div className="mb-5">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 text-xs rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-gray-300 border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Features</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-gray-400 text-sm">
                        <svg className="w-4 h-4 mr-2 mt-0.5 text-purple-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                        <span className="flex-grow">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons - Fixed at bottom with consistent height */}
                <div className="flex space-x-3 pt-4 mt-auto border-t border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/50 text-white font-medium hover:from-gray-800/80 hover:to-gray-900/80 active:scale-95 transition-all duration-300 border border-white/10 flex items-center justify-center text-sm h-11"
                  >
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                    </svg>
                    Code
                  </a>
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:from-purple-700 hover:to-blue-700 active:scale-95 transition-all duration-300 flex items-center justify-center text-sm h-11"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <a
            href="https://github.com/kapilkariya?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 text-white font-medium hover:from-gray-800/80 hover:to-gray-900/80 active:scale-95 transition-all duration-300 border border-white/10"
          >
            <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
            </svg>
            View More on GitHub
            <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Myprojects;