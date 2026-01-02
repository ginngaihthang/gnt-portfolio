export const portfolioData = {
  personal: {
    name: "Your Name",
    profession: "Full-Stack Developer",
    tagline: "Building scalable web applications with modern technologies",
    bio: "Passionate Full-Stack Developer with expertise in building robust and scalable web applications. I specialize in creating seamless user experiences with React on the frontend and powerful Node.js backends, all styled beautifully with Tailwind CSS and backed by PostgreSQL databases.",
    email: "your.email@example.com",
    location: "Your City, Country",
    profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Developer"
  },

  skills: [
    { name: "ReactJS", level: 90 },
    { name: "NodeJS", level: 85 },
    { name: "Tailwind CSS", level: 95 },
    { name: "PostgreSQL", level: 80 },
    { name: "JavaScript/ES6+", level: 90 },
    { name: "REST APIs", level: 85 },
    { name: "Git & GitHub", level: 88 },
    { name: "Responsive Design", level: 92 }
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
      techStack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Stripe"],
      githubLink: "https://github.com/yourusername/ecommerce-platform",
      demoLink: "https://demo-ecommerce.example.com",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      techStack: ["React", "Node.js", "Socket.io", "PostgreSQL", "Tailwind CSS"],
      githubLink: "https://github.com/yourusername/task-manager",
      demoLink: "https://demo-taskmanager.example.com",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop"
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media metrics with interactive charts, data visualization, and comprehensive reporting tools.",
      techStack: ["React", "Node.js", "Chart.js", "PostgreSQL", "Tailwind CSS"],
      githubLink: "https://github.com/yourusername/social-dashboard",
      demoLink: "https://demo-dashboard.example.com",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
    },
    {
      id: 4,
      title: "Blog Platform",
      description: "Modern blog platform with markdown support, syntax highlighting, user comments, and a powerful admin panel for content management.",
      techStack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Markdown"],
      githubLink: "https://github.com/yourusername/blog-platform",
      demoLink: "https://demo-blog.example.com",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop"
    }
  ],

  experience: [
    {
      id: 1,
      role: "Senior Full-Stack Developer",
      company: "Tech Innovations Inc.",
      duration: "Jan 2022 - Present",
      description: "Leading development of enterprise web applications using React and Node.js. Architected scalable microservices and mentored junior developers.",
      responsibilities: [
        "Architected and developed multiple full-stack applications",
        "Improved application performance by 40% through optimization",
        "Mentored team of 5 junior developers",
        "Implemented CI/CD pipelines reducing deployment time by 60%"
      ]
    },
    {
      id: 2,
      role: "Full-Stack Developer",
      company: "Digital Solutions Ltd.",
      duration: "Jun 2020 - Dec 2021",
      description: "Developed and maintained client-facing web applications. Collaborated with design team to implement responsive and accessible interfaces.",
      responsibilities: [
        "Built 15+ responsive web applications from scratch",
        "Integrated third-party APIs and payment gateways",
        "Optimized database queries improving load times by 50%",
        "Conducted code reviews and established coding standards"
      ]
    },
    {
      id: 3,
      role: "Junior Web Developer",
      company: "StartUp Ventures",
      duration: "Jan 2019 - May 2020",
      description: "Contributed to frontend development and learned full-stack development practices. Worked on various client projects and internal tools.",
      responsibilities: [
        "Developed frontend components using React",
        "Assisted in backend API development with Node.js",
        "Implemented responsive designs with Tailwind CSS",
        "Participated in agile development processes"
      ]
    }
  ],

  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername"
  }
};