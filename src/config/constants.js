// Social Media Links
export const SOCIAL_LINKS = {
    email: 'malhotranaman23@gmail.com',
    linkedin: 'https://www.linkedin.com/in/naman-malhotra-35a050253/',
    github: 'https://github.com/NamanMalhotra124',
    twitter: '',
    instagram: 'https://www.instagram.com/naman_malhotra124',
    facebook: '',
};

// Personal Information
export const PERSONAL_INFO = {
    name: 'Naman Malhotra',
    title: 'Full-Stack Developer & Generative AI Enthusiast',
    tagline: 'Building Scalable Solutions with Modern Technologies',
    professionDetails: `Full-Stack Developer specializing in Web & Mobile Development, with expertise in Core Java, Spring Boot, Flutter, and React. Certified Generative AI Leader passionate about leveraging cutting-edge AI technologies to build innovative solutions. Experienced in developing end-to-end applications, from robust backend systems to stunning user interfaces.`,
    imagePath: '/assets/images/namanimagepassport.jpg',
    // Google Drive link for CV - opens in new tab for viewing/downloading
    resumeUrl: 'https://drive.google.com/file/d/1HbY7VxRYM69xoh4hxY-ARCx5wnfBVzG9/view',
    location: 'India',
    yearsOfExperience: '1+',
};

// About Section
export const ABOUT = {
    whoAmI: `I am a Computer Science graduate and aspiring Software Engineer with a passion for building modern, efficient, and scalable software solutions. I enjoy solving real-world problems through clean code and practical applications.

Technical Expertise:
• Programming: Python, c++, JavaScript
• Frontend: React, HTML5, CSS3
• Backend: REST APIs , java, Spring Boot
• Tools: Git, GitHub
• Development: Web Applications, Process Automation, AI-powered Applications

What I Do:
I build responsive web applications, automation tools, and AI-powered solutions with a focus on performance, usability, and maintainable code. I enjoy learning new technologies and continuously improving my development skills through hands-on projects.

Mission:
Building efficient software solutions that solve real-world problems.`,
};
// Services Offered (from LinkedIn)
export const SERVICES = [
    {
        icon: '🎨',
        title: 'Web Design',
        description: 'Creating stunning, user-friendly interfaces with modern design principles',
    },
    {
        icon: '💻',
        title: 'Web Development',
        description: 'Building responsive, performant web applications with React and modern frameworks',
    },
    {
        icon: '🤖',
        title: 'AI Integration',
        description: 'Implementing Generative AI and ML solutions in applications',
    },
];

// Certifications
export const CERTIFICATIONS = [
   
    {
        name: 'Data Structures',
        issuer: 'Springboard',
        date: 'December 2023',
        credentialUrl: 'https://drive.google.com/file/d/18yfxYIQ6UcWVcz2J87kGIyntUEJ3SFZz/view?usp=drive_link',
        logo: '/assets/images/datasruct.jpg',
        description: 'Core data structures and problem-solving fundamentals.',
    },
];
// Education
export const EDUCATION = [
    {
        degree: 'Bachelor of Technology in Computer Science and Engineering',
        institution: 'Jaypee University of Engineering and Technology, Guna, Madhya Pradesh',
        score: '',
        duration: 'Aug 2022 - May 2026',
    },
    {
        degree: 'Class XII',
        institution: 'Narmada Valley International School, Barwaha, Madhya Pradesh',
        score: 'Percentage: 82%',
        duration: 'March 2021',
    },
    {
        degree: 'Class X',
        institution: 'Narmada Valley International School, Barwaha, Madhya Pradesh',
        score: 'Percentage: 88.8%',
        duration: 'March 2019',
    },
];

// Skills (categorized for better organization)
export const SKILLS = [
    // Programming Languages
    { name: 'Python', percentage: 85, category: 'Programming' },
    { name: 'Java', percentage: 80, category: 'Programming' },
    { name: 'C++', percentage: 75, category: 'Programming' },
    { name: 'JavaScript', percentage: 80, category: 'Programming' },

    // Frontend
    { name: 'React', percentage: 75, category: 'Frontend' },
    { name: 'HTML5', percentage: 90, category: 'Frontend' },
    { name: 'CSS3', percentage: 85, category: 'Frontend' },

    // Backend
    { name: 'Flask', percentage: 75, category: 'Backend' },
    { name: 'REST APIs', percentage: 80, category: 'Backend' },

    // Database
    { name: 'MySQL', percentage: 75, category: 'Database' },
    { name: 'SQLite', percentage: 80, category: 'Database' },

    // Automation
    { name: 'Pandas', percentage: 85, category: 'Automation' },
    { name: 'OpenPyXL', percentage: 80, category: 'Automation' },
    { name: 'UiPath', percentage: 65, category: 'Automation' },

    // Tools
    { name: 'Git', percentage: 85, category: 'Tools' },
    { name: 'GitHub', percentage: 90, category: 'Tools' },
    
    { name: 'VS Code', percentage: 90, category: 'Tools' },
];

// Get unique skill categories
export const SKILL_CATEGORIES = [...new Set(SKILLS.map(skill => skill.category))];

// Experience
export const EXPERIENCES = [
    {
        companyLogo: '/assets/images/agnirva-logo.avif',
        companyName: 'Agnirva AI',
        role: 'Software Development Intern',
        description: `Worked on web development and AI-based applications using Python, Flask, React, and REST APIs. Built responsive interfaces, integrated APIs, and collaborated on software development tasks following SDLC practices.`,
        duration: 'May 2025 - Jul 2025',
        achievements: [
            'Built responsive web applications',
            'Integrated REST APIs',
            'Worked with Git and GitHub for version control',
            'Collaborated on AI-based software projects',
        ],
    },
];

// Projects
export const PROJECTS = [
    {
        name: 'Job Application Tracker',
        logo: '',
        description: `A responsive web application to track job applications with status management, filtering, sorting, and persistent LocalStorage support.`,
        technologies: [
            'HTML',
            'CSS',
            'JavaScript',
            'LocalStorage API'
        ],
        url: 'https://github.com/NamanMalhotra124/jobs-application-tracker',
        featured: true,
    },
    {
        name: 'Personal Portfolio Website',
        logo: '',
        description: `A modern responsive portfolio built with React and Tailwind CSS to showcase projects, technical skills, certifications, and resume.`,
        technologies: [
            'React',
            'Tailwind CSS',
            'JavaScript'
        ],
        url: 'YOUR_GITHUB_REPOSITORY_LINK',
        featured: true,
    },
    {
        name: 'Student Management System',
        logo: '',
        description: `A Java console application implementing CRUD operations using OOP principles and Java Collections Framework for efficient student record management.`,
        technologies: [
            'Java',
            'OOP',
            'Collections Framework'
        ],
        url: 'YOUR_GITHUB_REPOSITORY_LINK',
        featured: true,
    },
    {
        name: 'AI Chatbot Application',
        logo: '',
        description: `A Flask-based AI chatbot integrating an LLM API to provide real-time conversational responses with REST API communication and chat history.`,
        technologies: [
            'Python',
            'Flask',
            'LLM API',
            'REST API'
        ],
        url: 'YOUR_GITHUB_REPOSITORY_LINK',
        featured: true,
    },
];
// Stats for homepage
export const STATS = [
    { label: 'Projects', value: '4+' },
    { label: 'Skills', value: '6+' },
    { label: 'Certifications', value: '1' },
    { label: 'Languages', value: '4' },
];
// Routes
export const ROUTES = {
    splash: '/splash',
    home: '/',
    about: '/about',
    experience: '/experience',
    projects: '/projects',
    services: '/services',
};
