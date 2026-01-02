# Portfolio Website Customization Guide

## 🎨 Your Portfolio is Ready!

Your clean and minimal Full-Stack Developer portfolio is now live with all the features you requested!

## 📝 How to Customize Your Content

All your portfolio data is centralized in one file for easy updates:

### Edit: `/app/frontend/src/data/mock.js`

#### 1. Personal Information
```javascript
personal: {
  name: "Your Name",              // Replace with your actual name
  profession: "Full-Stack Developer",
  tagline: "Building scalable web applications...",
  bio: "Your bio here...",
  email: "your.email@example.com",
  location: "Your City, Country",
  profileImage: "URL to your image"  // Or use local image in /public folder
}
```

#### 2. Skills
Update the skills array with your actual skill levels (0-100):
```javascript
skills: [
  { name: "ReactJS", level: 90 },
  { name: "NodeJS", level: 85 },
  // Add or remove skills as needed
]
```

#### 3. Projects
Customize all 4 projects:
```javascript
projects: [
  {
    title: "Your Project Name",
    description: "Project description",
    techStack: ["React", "Node.js", "PostgreSQL"],
    githubLink: "https://github.com/yourusername/project",
    demoLink: "https://your-demo-link.com",
    image: "Project image URL"
  }
]
```

#### 4. Experience
Update with your actual work history:
```javascript
experience: [
  {
    role: "Your Role",
    company: "Company Name",
    duration: "Start Date - End Date",
    description: "Brief description",
    responsibilities: [
      "Achievement 1",
      "Achievement 2"
    ]
  }
]
```

#### 5. Social Links
Update your social media profiles:
```javascript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername"
}
```

## 🎨 Features Included

✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
✅ **Dark/Light Mode Toggle** - User preference saved in localStorage
✅ **Smooth Scrolling** - Elegant navigation between sections
✅ **Active Link Highlighting** - Shows which section you're viewing
✅ **Contact Form** - Ready with validation (frontend only - simulated submission)
✅ **Social Media Integration** - Links to GitHub, LinkedIn, Twitter
✅ **Modern UI Components** - Using shadcn/ui components
✅ **Hover Animations** - Professional micro-interactions
✅ **Clean Color Scheme** - Blue accent color with subtle grays

## 🚀 Tech Stack

- **Frontend**: React 19, React Router
- **Styling**: Tailwind CSS, shadcn/ui components
- **Icons**: Lucide React (no emojis)
- **Features**: Dark mode, smooth scrolling, responsive design

## 📱 Sections Overview

1. **Hero** - Name, profession, tagline, CTA buttons, social links
2. **About** - Bio, skills with progress bars, contact info
3. **Projects** - 4 featured projects with images, tech stack, and links
4. **Experience** - Timeline layout showing work history
5. **Contact** - Contact form with name, email, message fields
6. **Footer** - Quick links, social media, copyright

## 🎯 Next Steps

### To Make the Contact Form Functional:
Currently, the contact form displays a success message but doesn't actually send emails. To make it functional, you would need to:

1. Add a backend API endpoint for form submission
2. Integrate with an email service (SendGrid, Nodemailer, etc.)
3. Update the form submit handler to POST to the API

Would you like me to implement this?

## 💡 Tips for Best Results

1. **Profile Image**: Use a professional photo (square format works best)
2. **Project Images**: Use high-quality screenshots or project mockups
3. **GitHub Links**: Make sure your repositories are public
4. **Demo Links**: Host your projects on Vercel, Netlify, or similar platforms
5. **Content**: Keep descriptions concise and highlight key achievements

## 🔧 Making Changes

After updating `/app/frontend/src/data/mock.js`:
1. Save the file
2. The page will automatically reload (hot reload is enabled)
3. Check your changes in the browser

## 📸 Color Customization

If you want to change the blue accent color to something else:

In `/app/frontend/src/index.css`, find and modify these values:
- Primary buttons: `bg-blue-600`
- Hover states: `hover:bg-blue-700`
- Links: `text-blue-600`

Replace `blue` with any Tailwind color (e.g., `teal`, `indigo`, `emerald`)

## ✨ Your Portfolio is Live!

Visit: http://localhost:3000

Everything is ready for you to customize with your own content!
