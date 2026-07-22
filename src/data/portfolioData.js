export const portfolioData = {
  name: "Varun Vishwakarma",
  roleTitle: "B.Tech CSE (Big Data Analytics) / SQL Database Administrator / Data Analyst",
  email: "varunvishwa2395@gmail.com",
  github: "https://github.com/Varun23OP",
  linkedin: "https://linkedin.com/in/varun-vishwakarma-b563731b2",
  console: {
    filename: "query_console.sql",
    status: "connected · ganpat_university",
    query: "SELECT * FROM engineers WHERE name = 'Varun Vishwakarma';",
    result: [
      { key: "name", value: "Varun Vishwakarma" },
      { key: "role", value: "SQL Database Administrator · Data Analyst · Researcher" },
      { key: "location", value: "Ahmedabad, Gujarat, India" },
      { key: "rows", value: "1 row returned" }
    ]
  },
  about: [
    "I'm a Computer Science undergraduate specializing in Big Data Analytics, having completed a SQL Database Administrator Internship at Reliance Industries Limited — one of India's largest industrial conglomerates. My experience covers SQL Server administration, performance tuning, backup and recovery, security, and monitoring.",
    "Alongside that, I build software across C, C++, Java, Python, JavaScript and SQL, with a strong interest in DBMS and data-driven systems. I also lead as Event Manager at AWS Cloud Club, organizing cloud computing workshops and sessions for the student community.",
    "I'm looking to grow further in database administration, data engineering, data analytics, or software development — and I'm always up for a hackathon."
  ],
  experience: [
    {
      id: 1,
      when: "May 2026 — Jul 2026",
      location: "Jamnagar, IN",
      status: null,
      role: "SQL Database Administrator",
      org: "Reliance Industries Limited",
      category: "Corporate DBA",
      bullets: [
        "Perform SQL Server database administration, monitoring, maintenance, and automation tasks.",
        "Support enterprise-level database operations for one of India's largest industrial conglomerates.",
        "Execute automated backup verification, index defragmentation, and execution plan optimization.",
        "Ensure database high availability, user permission management, and audit compliance."
      ]
    },
    {
      id: 2,
      when: "Mar 2026 — Present",
      location: "Mehsana, IN",
      status: "active",
      role: "Event Manager",
      org: "AWS Cloud Club — Ganpat University",
      category: "Community Leadership",
      bullets: [
        "Organize and manage cloud computing events, workshops, and tech sessions for the student community.",
        "Coordinate with AWS teams and university stakeholders for event logistics and outreach.",
        "Fostered cloud architecture awareness and AWS hands-on labs for 200+ engineering students."
      ]
    },
    {
      id: 3,
      when: "Jun 2025",
      location: "Surat, IN",
      status: null,
      role: "Community Impact & Advocacy Intern",
      org: "Jivanamasteya NGO",
      category: "Social Impact",
      bullets: [
        "Completed a community outreach internship, building leadership, communication, and project management skills while supporting social impact initiatives."
      ]
    }
  ],
  projects: [
    {
      id: "e_library",
      queryName: "e_library_system",
      title: "E-Library System",
      category: "Web & Fullstack",
      desc: "A fully functional web-based e-library with book browsing, search functionality, category filtering, and responsive front-end layouts for seamless digital reading navigation.",
      tags: ["HTML5", "CSS3", "JavaScript", "Frontend Design"],
      linkText: "View Live Demo",
      linkUrl: "https://github.com/Varun23OP",
      githubUrl: "https://github.com/Varun23OP",
      longDesc: "The E-Library System is a comprehensive web interface designed to streamline book cataloging, search, borrowing state tracking, and digital resource management. Built with vanilla HTML5, custom CSS styling, and dynamic JavaScript DOM manipulation, it features instant searching, category filtering, and responsive bookshelf grids.",
      features: [
        "Instant book title and author searching with dynamic DOM filtering",
        "Category tabs (Computer Science, Data Engineering, Mathematics, Fiction)",
        "Modal dialogs for book details and digital reservation requests",
        "Responsive dark mode interface optimized for desktop and mobile reading"
      ],
      architectureNotes: "Designed with clean modular JavaScript components, utilizing localStorage for bookmarking and session catalog storage without requiring heavy client dependencies.",
      schemaCode: `CREATE TABLE catalog_books (\n  book_id VARCHAR(20) PRIMARY KEY,\n  title VARCHAR(150) NOT NULL,\n  author VARCHAR(100),\n  category VARCHAR(50),\n  copies_available INT DEFAULT 1\n);`
    },
    {
      id: "aadhar",
      queryName: "aadhar_attendance",
      title: "Aadhar Card Attendance System",
      category: "C/C++ & Systems",
      desc: "Console-based attendance management system using 12-digit Aadhar card identification for secure identity verification, automated tracking, and binary data file storage.",
      tags: ["C", "C++", "OOP", "File I/O"],
      linkText: "GitHub Repository",
      linkUrl: "https://github.com/Varun23OP",
      githubUrl: "https://github.com/Varun23OP",
      longDesc: "Developed in C/C++ using Object-Oriented Programming (OOP) principles, this application leverages 12-digit Aadhar UID verification to track attendance logs for university students and corporate staff. It writes encrypted logs into structured binary files to ensure tamper-resistant record keeping.",
      features: [
        "Strict 12-digit Aadhar UID checksum validation algorithm",
        "Binary file persistence for student and entry timestamp records",
        "Admin control console for daily attendance summary generation",
        "Modular OOP structure with class encapsulation for User and Log entities"
      ],
      architectureNotes: "Demonstrates C++ file streams (`fstream`), class inheritance, operator overloading, and memory-efficient data structures for fast execution in low-resource environments.",
      schemaCode: `struct AttendanceRecord {\n    char aadharNumber[13];\n    char studentName[50];\n    char timestamp[25];\n    bool isPresent;\n};`
    },
    {
      id: "java_dbms",
      queryName: "java_dbms_attendance",
      title: "Attendance System — Java & DBMS",
      category: "Java & Database",
      desc: "An attendance management system integrating Java JDBC with a relational database, leveraging optimized SQL procedures for efficient student record storage and analytics.",
      tags: ["Java", "JDBC", "SQL", "DBMS", "MySQL"],
      linkText: "GitHub Repository",
      linkUrl: "https://github.com/Varun23OP",
      githubUrl: "https://github.com/Varun23OP",
      longDesc: "This enterprise-styled attendance portal pairs Java SE (Swing / Console interface) with a relational MySQL database via JDBC. It automates attendance logging, course registration, attendance percentage calculations, and warning alerts for low attendance records.",
      features: [
        "Robust JDBC connectivity with parameterized SQL queries preventing injection",
        "Automated attendance percentage aggregation queries and stored procedure triggers",
        "Multi-role user authentication (Faculty vs Student reporting view)",
        "Export attendance reports to CSV and SQL database dumps"
      ],
      architectureNotes: "Built using Model-View-Controller (MVC) architecture in Java, decoupling the database access objects (DAO pattern) from the user interface.",
      schemaCode: `CREATE TABLE attendance_log (\n  log_id INT AUTO_INCREMENT PRIMARY KEY,\n  student_id INT NOT NULL,\n  course_code VARCHAR(10),\n  attendance_date DATE NOT NULL,\n  status ENUM('PRESENT', 'ABSENT', 'LEAVE'),\n  FOREIGN KEY (student_id) REFERENCES students(student_id)\n);`
    },
    {
      id: "portfolio",
      queryName: "personal_portfolio",
      title: "Personal Portfolio Website",
      category: "Web & Fullstack",
      desc: "A modern, responsive multi-page developer portfolio showcasing database expertise, research, projects, and certifications with live interactive SQL query simulators.",
      tags: ["React", "Vite", "JavaScript", "CSS Modules"],
      linkText: "varunsportfolio23.netlify.app ↗",
      linkUrl: "https://varunsportfolio23.netlify.app",
      githubUrl: "https://github.com/Varun23OP",
      longDesc: "A sleek developer portfolio styled around a SQL Query Terminal and Big Data Analytics theme. Built with React 19 and Vite for instant hot-module reloads, fast builds, and modular routing via React Router DOM.",
      features: [
        "Multi-page client-side routing with smooth page transitions and deep link support",
        "Interactive SQL Skill Filter terminal allowing users to run simulated SQL queries",
        "Fully responsive dark glassmorphism UI styled with vanilla CSS custom properties",
        "Continuous Deployment ready on Netlify"
      ],
      architectureNotes: "Uses React custom hooks, component composition, dynamic dataset schemas, and accessible semantic HTML5 markup.",
      schemaCode: `SELECT name, role, skills, experience \nFROM portfolio_data \nWHERE status = 'ACTIVE_LOOKING';`
    }
  ],
  skillsSchema: [
    {
      head: "programming",
      type: "VARCHAR[]",
      chips: ["C", "C++", "Java", "Python", "JavaScript"]
    },
    {
      head: "database",
      type: "VARCHAR[]",
      chips: ["SQL", "Relational Databases", "SQL Server DBA", "T-SQL", "Performance Tuning", "Backup & Recovery"]
    },
    {
      head: "core_concepts",
      type: "VARCHAR[]",
      chips: ["OOP", "DBMS", "Data Analysis", "Big Data Analytics", "Data Structures"]
    },
    {
      head: "soft_skills",
      type: "VARCHAR[]",
      chips: ["Problem Solving", "Research", "Communication", "Leadership", "Analytical Thinking", "Team Management"]
    },
    {
      head: "events_and_sports",
      type: "VARCHAR[]",
      chips: ["Event Management", "AWS Cloud Events", "Cultural Coordination", "Sports Coordination", "Table Tennis", "Badminton"]
    },
    {
      head: "research",
      type: "VARCHAR[]",
      chips: ["Symbolic Music using AI", "Hackathon Participation", "Cloud Architecture"]
    }
  ],
  certifications: [
    {
      name: "Software Foundation Course with C Programming",
      issuer: "Skills Network / Ganpat University",
      url: "https://courses.guni.skillsnetwork.site/certificates/509087e358a9453b86132a2b1a44262a"
    },
    {
      name: "Java Fundamentals",
      issuer: "Skills Network / Ganpat University",
      url: "https://courses.guni.skillsnetwork.site/certificates/f9d7554ccd8742dcaf8bc32bf2df8401"
    },
    {
      name: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      url: "https://www.credly.com/badges/32dd0823-b041-412e-8598-7db523ef78c4/"
    },
    {
      name: "SQL and Relational Databases 101",
      issuer: "IBM / Skills Network",
      url: "https://courses.guni.skillsnetwork.site/certificates/e56cd5462a8443e895a9fa76204b7464"
    },
    {
      name: "Advanced Programming with C++",
      issuer: "Skills Network / Ganpat University",
      url: "https://courses.guni.skillsnetwork.site/certificates/b699e24ba09d49719345300465915ffc"
    },
    {
      name: "Python for Data Science",
      issuer: "IBM / Skills Network",
      url: "https://courses.guni.skillsnetwork.site/certificates/01dd1adee4dd474399ba1dc90f1af4d2"
    },
    {
      name: "AWS Academy Graduate — Cloud Foundations",
      issuer: "AWS Academy",
      url: null
    },
    {
      name: "Introduction to Data Science",
      issuer: "IBM / Skills Network",
      url: null
    }
  ],
  education: {
    degree: "B.Tech — Computer Science Engineering (Big Data Analytics)",
    institution: "Institute of Computer Technology, Ganpat University",
    duration: "Aug 2024 — Dec 2028",
    location: "Mehsana, Gujarat, IN",
    cgpa: "7.20",
    coursework: [
      "Database Management Systems (DBMS)",
      "Object-Oriented Programming (C++/Java)",
      "Data Structures & Algorithms",
      "Computer Networks (CCNA)",
      "Big Data Analytics & SQL",
      "Operating Systems & Shell Scripting"
    ]
  },
  languages: ["English", "Gujarati", "Hindi"],
  footer: {
    queryComment: "-- let's connect",
    sqlInsert: "INSERT INTO conversations (with) VALUES ('you');",
    location: "Ahmedabad, Gujarat, India"
  }
};
