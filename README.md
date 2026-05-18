# Piyush Yadav - Portfolio Website

A modern, responsive portfolio website showcasing frontend development expertise, projects, and professional experience. Built with React, Vite, and Tailwind CSS with smooth animations powered by Framer Motion.

> **Portfolio:** [View Live](https://your-portfolio-url.com)  
> **Email:** piyushyadav970@gmail.com  
> **GitHub:** [@piyushy-817](https://github.com/piyushy-817)

## ✨ Features

- **Responsive Design** - Mobile-first approach with seamless experience across all devices
- **Smooth Animations** - Interactive scroll animations and transitions using Framer Motion
- **Section-Based Layout** - Well-organized sections: Hero, About, Skills, Projects, Experience, and Contact
- **Fast Performance** - Built with Vite for optimized builds and lightning-fast HMR
- **Modern Styling** - Tailwind CSS for utility-first, maintainable styling
- **Dark/Light Theme Ready** - Flexible styling system for theme support
- **SEO Friendly** - Semantic HTML structure for better search engine visibility
- **Accessibility** - Semantic components and keyboard navigation support

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Linting:** ESLint
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx       # Navigation bar with smooth scroll
│   │   └── Footer.jsx       # Footer with social links
│   ├── sections/
│   │   ├── Hero.jsx         # Hero/intro section
│   │   ├── About.jsx        # About section
│   │   ├── Skills.jsx       # Skills showcase
│   │   ├── Projects.jsx     # Featured projects
│   │   ├── Experience.jsx   # Work experience timeline
│   │   └── Contact.jsx      # Contact section
│   └── ui/
│       ├── AnimatedSection.jsx  # Wrapper for scroll animations
│       ├── Badge.jsx            # Reusable badge component
│       ├── Button.jsx           # CTA button component
│       ├── Container.jsx        # Layout container
│       ├── SectionHeader.jsx    # Consistent section titles
│       └── SocialIcons.jsx      # Social media links
├── hooks/
│   └── useInView.js         # Custom hook for scroll detection
├── data/
│   └── content.js           # Centralized content and configuration
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
└── index.css                # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/piyushy-817/piyush-portfolio.git
cd piyush-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## ✏️ Customization

### Update Your Content

Edit `src/data/content.js` to personalize the portfolio with your information:

```javascript
export const personal = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  resume: "https://your-resume-link",
};
```

Add your skills, projects, and experience in the same file.

### Styling & Colors

- **Tailwind Config:** Modify `tailwind.config.js` for custom theme colors
- **Global Styles:** Update `src/index.css` for global CSS variables
- **Component Styles:** Edit individual components in `src/components/` for specific styling

### Sections

Each section component is independent and can be easily modified:
- Update content in `src/data/content.js`
- Modify styling in individual component files
- Add or remove sections by editing `src/App.jsx`

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel automatically deploys on every push to main

### Deploy to Netlify

1. Build the project: `npm run build`
2. Connect your repository to [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to GitHub Pages

1. Update `vite.config.js` with your repository name
2. Run: `npm run build`
3. Push the `dist` folder to GitHub Pages branch

## 🎨 Component Overview

### Layout Components
- **Navbar** - Sticky navigation with smooth scroll-to-section
- **Footer** - Social links and copyright information

### Section Components
- **Hero** - Eye-catching intro with CTA button
- **About** - Personal introduction and professional summary
- **Skills** - Categorized skill showcase with badges
- **Projects** - Featured projects with descriptions and links
- **Experience** - Work history and timeline
- **Contact** - Contact form and social links

### UI Components
- **AnimatedSection** - HOC for scroll-triggered animations
- **Badge** - Skill/tech tag display
- **Button** - Reusable CTA button
- **Container** - Consistent section wrapper
- **SectionHeader** - Standardized section titles
- **SocialIcons** - Social media link icons

## 🎯 Performance Tips

- Images are optimized via Vite
- Animations use GPU acceleration (transform/opacity)
- Code splitting is handled automatically by Vite
- Lazy loading hooks in `useInView.js` for efficient rendering

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and use it as a template for your own portfolio!

---

**Made with ❤️ by Piyush Yadav**
