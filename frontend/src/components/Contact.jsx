import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "kapilkariya1105@example.com",
      link: "mailto:kapilkariya@example.com"
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+91 9325301605"
    },
    {
      icon: "📍",
      title: "Location",
      value: "Pune, India"
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <img className='h-11' src="/icons/linkedin.svg" alt="" />,
      url: "https://www.linkedin.com/in/kapilkariyaa/",
      color: "from-blue-600 to-blue-700"
    },
    {
      name: "GitHub",
      icon: <img className='h-10' src="/icons/github.svg" alt="" />,
      url: "https://github.com/kapilkariya",
      color: "from-gray-800 to-gray-900"
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="min-h-screen py-20 px-4 relative">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-purple-900/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-10 w-72 h-72 bg-blue-900/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></div>
            <span className="text-gray-300 font-medium tracking-wider">CONTACT</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Let's discuss your project or just say hello. I'm always open to new opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Column - Contact Info & Social */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                      <span className="text-xl">{item.icon}</span>
                    </div>
                    
                    <div>
                      <div className="text-sm font-semibold text-gray-300">{item.title}</div>
                      <div className="text-gray-400">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl bg-gradient-to-r ${social.color} border border-white/10 hover:scale-105 active:scale-95 transition-all duration-300`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{social.icon}</span>
                      <div>
                        <div className="text-white font-semibold">{social.name}</div>
                        <div className="text-white/70 text-xs">Visit Profile</div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-gray-400 mb-8">I'll get back to you as soon as possible.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none transition-all duration-300"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none transition-all duration-300"
                  placeholder="Enter your email"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-700 hover:to-blue-700 active:scale-95 transition-all duration-300"
              >
                Send Message
              </button>
            </form>

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;