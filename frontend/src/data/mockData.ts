import thumb1 from '../assest/course thumbnails updated/18.png';
import thumb3 from '../assest/course thumbnails updated/27.jpg';
import thumb4 from '../assest/course thumbnails updated/16.jpg';
import thumb5 from '../assest/course thumbnails updated/84.jpg';
import thumb6 from '../assest/course thumbnails updated/21.jpg';
import thumb7 from '../assest/course thumbnails updated/22.jpg';
import thumb8 from '../assest/course thumbnails updated/23.jpg';
import thumb9 from '../assest/course thumbnails updated/24.jpg';

import { Course } from '@/types';

interface InstructorHighlights {
  expertise: string;
  achievements: string;
  specialization: string;
  researchFocus: string;
}

const instructorBio = `Niranjan Dadhich is a is a renowned cybersecurity expert with hands-on experience in exploit development, 
malware analysis, and red team operations. He has discovered and disclosed 50+ zero-day vulnerabilities, pioneered APT malware reverse 
engineering, and led security for Fortune 100 companies. A regular speaker at BlackHat and DEFCON, Niranjan has trained 5000+ professionals, 
authored research on memory corruption, and advised leading cybersecurity startups. His expertise spans binary exploitation, kernel development, 
and advanced threat simulation.
`;

const getInstructorHighlights = (domain: string): InstructorHighlights => {
  const highlights: Record<string, InstructorHighlights> = {
    'threat-hunting': {
      expertise: "Advanced Threat Detection & Response",
      achievements: "Developed enterprise-wide threat hunting programs for Fortune 100 companies",
      specialization: "SIEM implementation and advanced threat detection methodologies",
      researchFocus: "Machine learning in threat detection and behavioral analytics"
    },
    'apt-simulation': {
      expertise: "Advanced Persistent Threat Operations",
      achievements: "Led red team operations simulating sophisticated nation-state attacks",
      specialization: "Custom malware development and advanced evasion techniques",
      researchFocus: "APT behavior analysis and attack pattern recognition"
    },
    'email-security': {
      expertise: "Email Infrastructure Security",
      achievements: "Secured email systems for major financial institutions",
      specialization: "Advanced phishing prevention and email authentication",
      researchFocus: "Zero-day email attack vectors and prevention mechanisms"
    },
    'keylogger-development': {
      expertise: "Kernel-level Development",
      achievements: "Developed advanced monitoring systems for security research",
      specialization: "Anti-detection techniques and stealth operations",
      researchFocus: "Advanced input capture methodologies"
    },
    'spyware-development': {
      expertise: "Advanced Surveillance Systems",
      achievements: "Published research on anti-analysis techniques",
      specialization: "Stealth malware development and evasion",
      researchFocus: "Advanced persistence and data exfiltration methods"
    },
    'shellcode-development': {
      expertise: "Advanced Shellcode Engineering",
      achievements: "Developed position-independent shellcode for multiple architectures",
      specialization: "Multi-platform exploitation techniques",
      researchFocus: "Shellcode optimization and evasion strategies"
    },
    'binary-exploitation': {
      expertise: "Advanced Binary Analysis",
      achievements: "Discovered critical vulnerabilities in major software systems",
      specialization: "ROP chain development and protection bypass",
      researchFocus: "Novel binary exploitation techniques"
    },
    'memory-corruption': {
      expertise: "Memory Corruption Research",
      achievements: "Published papers on advanced memory exploitation",
      specialization: "Cross-platform memory corruption techniques",
      researchFocus: "Novel memory corruption attack vectors"
    },
    'buffer-overflow': {
      expertise: "Stack-based Exploitation",
      achievements: "Developed advanced buffer overflow techniques",
      specialization: "Stack protection bypass methods",
      researchFocus: "Modern stack exploitation research"
    },
    'heap-overflow': {
      expertise: "Heap Exploitation Research",
      achievements: "Discovered novel heap exploitation techniques",
      specialization: "Advanced heap manipulation methods",
      researchFocus: "Modern heap exploitation vectors"
    }
  };
  return highlights[domain] || highlights['binary-exploitation'];
};

export const mockCourses: Course[] = [
  {
    id: "advanced-exploit-development",
    title: "Advanced Exploit Development & Binary Analysis",
    description: "Master the art of exploit development, binary analysis, and advanced vulnerability research with industry expert Niranjan Dadhich.",
    price: 18999,
    duration: "14 weeks",
    enrollmentCount: 55,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('binary-exploitation'),
    topics: [
      "Binary Exploitation",
      "Shellcode Development",
      "Memory Corruption",
      "Heap Exploitation",
      "Stack Overflow Techniques",
      "ROP Chain Development",
      "Vulnerability Research",
      "Exploit Mitigation Bypass"
    ],
    overview: "Learn advanced exploit development and binary analysis from industry expert Niranjan Dadhich. This comprehensive course covers everything from basic buffer overflows to sophisticated exploitation techniques.",
    curriculum: [
      {
        module: "Binary Analysis Fundamentals",
        description: "Advanced techniques in static and dynamic binary analysis",
        duration: "35 hours"
      },
      {
        module: "Memory Corruption Techniques",
        description: "Understanding and exploiting memory corruption vulnerabilities",
        duration: "40 hours"
      },
      {
        module: "Advanced Shellcode Development",
        description: "Creating sophisticated and evasive shellcode",
        duration: "35 hours"
      },
      {
        module: "Heap Exploitation",
        description: "Advanced heap overflow and use-after-free exploitation",
        duration: "38 hours"
      },
      {
        module: "Stack-based Attacks",
        description: "Advanced stack overflow and ROP chain development",
        duration: "35 hours"
      },
      {
        module: "Exploit Mitigation Bypass",
        description: "Bypassing modern exploit mitigations and protections",
        duration: "32 hours"
      },
      {
        module: "Vulnerability Research",
        description: "Advanced techniques in finding and analyzing vulnerabilities",
        duration: "30 hours"
      },
      {
        module: "Real-world Exploitation",
        description: "Exploiting real-world vulnerabilities and writing proof-of-concepts",
        duration: "35 hours"
      }
    ],
    reviews: [
      {
        id: "aed-rev-1",
        userName: "Vikram Mehta",
        rating: 5.0,
        comment: "Niranjan sir's expertise in exploit development is unmatched! The hands-on labs with real vulnerabilities were incredibly valuable for understanding complex exploitation concepts.",
        date: "2024-03-18",
        userRole: "Security Researcher"
      },
      {
        id: "aed-rev-2",
        userName: "Anita Desai",
        rating: 4.9,
        comment: "The shellcode development and ROP chain modules were outstanding. Niranjan sir's teaching approach makes complex topics accessible and practical.",
        date: "2024-02-22",
        userRole: "Exploit Developer"
      },
      {
        id: "aed-rev-3",
        userName: "Rahul Singh",
        rating: 5.0,
        comment: "This course has significantly improved my vulnerability research skills. Niranjan sir's insights from real-world experience are invaluable.",
        date: "2024-01-28",
        userRole: "Security Engineer"
      }
    ]
  },
  {
    id: "advanced-security-engineering",
    title: "Advanced Security Engineering & Red Team Operations",
    description: "Master comprehensive security engineering and red team operations with industry expert Niranjan Dadhich.",
    price: 19999,
    duration: "16 weeks",
    enrollmentCount: 65,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('threat-hunting'),
    topics: [
      "Advanced Penetration Testing",
      "Enterprise Security Architecture",
      "Red Team Operations",
      "Zero Trust Implementation",
      "Cloud Security Engineering",
      "Threat Hunting & Detection",
      "Security Automation",
      "Incident Response"
    ],
    overview: "Learn advanced security engineering and red team operations from industry expert Niranjan Dadhich. This comprehensive course combines practical experience with cutting-edge security techniques.",
    curriculum: [
      {
        module: "Advanced Attack Techniques",
        description: "Master sophisticated attack methodologies and evasion techniques",
        duration: "40 hours"
      },
      {
        module: "Enterprise Security Architecture",
        description: "Design and implement robust security architectures",
        duration: "35 hours"
      },
      {
        module: "Red Team Operations",
        description: "Plan and execute advanced red team campaigns",
        duration: "38 hours"
      },
      {
        module: "Zero Trust Security",
        description: "Implement zero trust architecture in enterprise environments",
        duration: "32 hours"
      },
      {
        module: "Cloud Security Engineering",
        description: "Advanced cloud security design and implementation",
        duration: "35 hours"
      },
      {
        module: "Advanced Threat Detection",
        description: "Sophisticated threat hunting and detection techniques",
        duration: "30 hours"
      },
      {
        module: "Security Automation",
        description: "Automate security operations and response",
        duration: "28 hours"
      },
      {
        module: "Incident Response",
        description: "Advanced incident handling and forensics",
        duration: "32 hours"
      }
    ],
    reviews: [
      {
        id: "ase-rev-1",
        userName: "Rajesh Kumar",
        rating: 5.0,
        comment: "Learning directly from Niranjan sir was incredible! His real-world experience and practical approach to security engineering have completely transformed our security operations.",
        date: "2024-03-15",
        userRole: "Security Engineering Lead"
      },
      {
        id: "ase-rev-2",
        userName: "Priya Sharma",
        rating: 4.9,
        comment: "The red team operations module was outstanding. Niranjan sir's expertise in both offensive and defensive security provided unique insights that are invaluable in my role.",
        date: "2024-02-20",
        userRole: "Senior Security Engineer"
      },
      {
        id: "ase-rev-3",
        userName: "Amit Verma",
        rating: 5.0,
        comment: "The hands-on labs and real-world scenarios made complex security concepts easy to understand. Niranjan sir's teaching methodology is exceptional.",
        date: "2024-01-25",
        userRole: "Security Architect"
      }
    ]
  },
  {
    id: "memory-exploitation-techniques",
    title: "Memory Exploitation & Advanced Attack Techniques",
    description: "Master comprehensive memory exploitation techniques including buffer overflows, heap exploitation, and stack-based attacks.",
    price: 17999,
    duration: "14 weeks",
    enrollmentCount: 85,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb5,
    instructor: "Dr. Vikram Shah",
    topics: [
      "Buffer Overflow Attacks",
      "Heap Exploitation",
      "Stack Overflow Techniques",
      "Memory Corruption",
      "Shellcode Development",
      "Return-Oriented Programming",
      "ASLR Bypass",
      "Exploit Development"
    ],
    overview: "Deep dive into memory exploitation with hands-on experience in developing sophisticated exploits. Learn advanced techniques in memory corruption, shellcode development, and exploit mitigation bypass.",
    curriculum: [
      {
        module: "Memory Corruption Fundamentals",
        description: "Understanding memory layout and exploitation basics",
        duration: "35 hours"
      },
      {
        module: "Buffer Overflow Mastery",
        description: "Advanced buffer overflow techniques and exploit development",
        duration: "40 hours"
      },
      {
        module: "Heap Exploitation",
        description: "Advanced heap overflow techniques and use-after-free exploitation",
        duration: "38 hours"
      },
      {
        module: "Stack-based Attacks",
        description: "Advanced stack overflow techniques and ROP chain development",
        duration: "35 hours"
      },
      {
        module: "Shellcode Development",
        description: "Creating sophisticated and evasive shellcode",
        duration: "32 hours"
      },
      {
        module: "Format String Vulnerabilities",
        description: "Exploiting format string vulnerabilities in binaries",
        duration: "25 hours"
      },
      {
        module: "Exploit Mitigation Bypass",
        description: "Bypassing ASLR, DEP, and other protection mechanisms",
        duration: "30 hours"
      },
      {
        module: "Real-world Exploitation",
        description: "Developing exploits for real-world vulnerabilities",
        duration: "35 hours"
      }
    ],
    reviews: [
      {
        id: "me-rev-1",
        userName: "Rahul Mehta",
        rating: 5.0,
        comment: "The heap exploitation module was phenomenal! The hands-on labs with real vulnerabilities helped me understand complex exploitation concepts.",
        date: "2024-03-15",
        userRole: "Security Researcher"
      },
      {
        id: "me-rev-2",
        userName: "Priya Sharma",
        rating: 4.9,
        comment: "Excellent coverage of shellcode development. The practical exercises in bypass techniques were particularly valuable.",
        date: "2024-02-20",
        userRole: "Exploit Developer"
      }
    ]
  },
  {
    id: "1",
    title: "Ethical Hacking Fundamentals",
    description:
      "Learn ethical hacking basics including penetration testing, network vulnerabilities, and real-world hacking techniques.",
    price: 2999,
    duration: "8 weeks",
    enrollmentCount: 4000,
    rating: 4.8,
    level: "Beginner",
    thumbnail:thumb1,
    topics: [
      "Introduction to Ethical Hacking",
      "Footprinting & Reconnaissance",
      "Network Scanning",
      "System Hacking",
      "Web Application Security",
      "Wireless Network Attacks",
      "Social Engineering",
      "Penetration Testing Tools",
      "Reporting & Ethics",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Ethical Hacking & Penetration Testing",
      achievements: "Trained over 5000 ethical hackers globally",
      specialization: "Comprehensive penetration testing methodologies",
      researchFocus: "Modern attack vectors and defense strategies"
    },
    overview:
      "This comprehensive course equips learners with the knowledge and hands-on skills to understand, simulate, and mitigate cyberattacks ethically and legally. You will explore the full hacking lifecycle from reconnaissance to reporting, using real-world scenarios and industry-standard tools. The course builds a solid foundation for CEH (Certified Ethical Hacker) and OSCP preparation and prepares students for roles like Penetration Tester, Security Analyst, and Red Team Member.",
    curriculum: [
      {
        module: "Introduction to Ethical Hacking",
        description:
          "Overview of cybersecurity and ethical hacking principles, including legal considerations.",
        duration: "1 hour",
      },
      {
        module: "Footprinting and Reconnaissance",
        description:
          "Techniques to gather intelligence about your target before launching attacks.",
        duration: "2 hours",
      },
      {
        module: "Network Scanning & Enumeration",
        description: "Discover live hosts, open ports, and system vulnerabilities.",
        duration: "3 hours",
      },
      {
        module: "System Hacking",
        description: "Gain access and escalate privileges on systems.",
        duration: "3 hours",
      },
      {
        module: "Web Application Security",
        description:
          "Learn common web vulnerabilities like SQL Injection and XSS attacks.",
        duration: "3 hours",
      },
      {
        module: "Wireless Network Hacking",
        description: "Attack and defend wireless networks and protocols.",
        duration: "2 hours",
      },
      {
        module: "Social Engineering",
        description: "Understand human factors and phishing attacks.",
        duration: "2 hours",
      },
      {
        module: "Penetration Testing Tools",
        description:
          "Hands-on with tools like Metasploit, Nmap, Burp Suite, and Wireshark.",
        duration: "4 hours",
      },
      {
        module: "Reporting & Ethics",
        description: "How to report findings and maintain ethical standards.",
        duration: "1 hour",
      },
    ],
  },

  {
    id: "2",
    title: "Advanced Cybersecurity Defense",
    description:
      "Master advanced techniques in cybersecurity defense including threat hunting, incident response, and advanced malware analysis.",
    price: 4999,
    duration: "10 weeks",
    enrollmentCount: 1800,
    rating: 4.7,
    level: "Advanced",
    thumbnail:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhHw_m19iPN5wYgjyDAqcOKgZFtxPluszoIw&sg",
    topics: [
      "Threat Hunting Techniques",
      "Incident Response",
      "Advanced Malware Analysis",
      "Network Traffic Analysis",
      "Security Information and Event Management (SIEM)",
      "Endpoint Detection and Response (EDR)",
      "Cyber Threat Intelligence",
      "Security Automation",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Advanced Defense Strategies",
      achievements: "Developed enterprise defense frameworks",
      specialization: "Threat hunting and incident response",
      researchFocus: "AI-powered defense systems"
    },
    overview:
      "This course is designed for cybersecurity professionals who want to deepen their defense skills and proactively protect systems from sophisticated threats.",
    curriculum: [
      {
        module: "Introduction to Threat Hunting",
        description: "Techniques and mindset for proactive threat detection.",
        duration: "2 hours",
      },
      {
        module: "Incident Response Planning",
        description:
          "Creating and executing an incident response plan effectively.",
        duration: "3 hours",
      },
      {
        module: "Malware Analysis Fundamentals",
        description: "Static and dynamic malware analysis techniques.",
        duration: "4 hours",
      },
      {
        module: "Network Traffic Analysis",
        description: "Monitoring and analyzing network flows and anomalies.",
        duration: "3 hours",
      },
      {
        module: "SIEM Tools",
        description: "Setup and use of Security Information and Event Management.",
        duration: "3 hours",
      },
      {
        module: "Endpoint Detection & Response",
        description: "Using EDR tools for threat detection and remediation.",
        duration: "3 hours",
      },
      {
        module: "Cyber Threat Intelligence",
        description: "Collecting and analyzing threat intelligence data.",
        duration: "3 hours",
      },
      {
        module: "Security Automation",
        description: "Automating security operations for efficiency.",
        duration: "2 hours",
      },
    ],
  },

  {
    id: "3",
    title: "Secure Web Application Development",
    description:
      "Learn secure coding practices and how to defend web applications against common vulnerabilities.",
    price: 3499,
    duration: "7 weeks",
    enrollmentCount: 2200,
    rating: 4.6,
    level: "Intermediate",
    thumbnail:thumb3,
    topics: [
      "OWASP Top 10 Vulnerabilities",
      "Input Validation and Sanitization",
      "Authentication & Authorization",
      "Session Management",
      "Secure API Development",
      "Cryptography Basics",
      "Security Testing & Code Review",
      "Deployment Best Practices",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Web Application Security",
      achievements: "Secured critical web applications for Fortune 100 companies",
      specialization: "Secure SDLC and DevSecOps",
      researchFocus: "Modern web application vulnerabilities"
    },
    overview:
      "This course teaches developers to build web applications that are resistant to attacks like SQL injection, XSS, CSRF, and more.",
    curriculum: [
      {
        module: "OWASP Top 10 Overview",
        description:
          "Understand the most critical web application security risks.",
        duration: "2 hours",
      },
      {
        module: "Input Validation",
        description: "Techniques for validating and sanitizing user input.",
        duration: "2 hours",
      },
      {
        module: "Authentication & Authorization",
        description:
          "Implement secure login systems and access controls.",
        duration: "3 hours",
      },
      {
        module: "Session Management",
        description: "Secure session handling and cookie management.",
        duration: "2 hours",
      },
      {
        module: "Secure API Development",
        description: "Designing APIs that prevent common attacks.",
        duration: "3 hours",
      },
      {
        module: "Cryptography Basics",
        description: "Using encryption and hashing for security.",
        duration: "2 hours",
      },
      {
        module: "Security Testing & Code Review",
        description: "Tools and techniques for finding vulnerabilities.",
        duration: "3 hours",
      },
      {
        module: "Deployment Best Practices",
        description: "Secure deployment and configuration management.",
        duration: "2 hours",
      },
    ],
  },

  {
    id: "4",
    title: "Network Defense Strategies",
    description:
      "Learn how to secure networks, detect intrusions, and defend against advanced persistent threats.",
    price: 4299,
    duration: "9 weeks",
    enrollmentCount: 1900,
    rating: 4.7,
    level: "Intermediate",
    thumbnail:
      "https://commandposttech.com/wp-content/uploads/2022/03/Cyber-Network-Defense-2.jpg",
    topics: [
      "Network Architecture & Security",
      "Firewalls and VPNs",
      "Intrusion Detection Systems",
      "Network Monitoring",
      "Threat Intelligence",
      "Advanced Persistent Threats (APT)",
      "Incident Handling",
      "Security Policies and Compliance",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Network Security Architecture",
      achievements: "Designed secure networks for critical infrastructure",
      specialization: "Advanced network defense tactics",
      researchFocus: "Zero trust network architecture"
    },
    overview:
      "This course equips you with knowledge and tools to build secure network infrastructures and respond effectively to threats.",
    curriculum: [
      {
        module: "Network Architecture Fundamentals",
        description: "Designing secure network topologies.",
        duration: "3 hours",
      },
      {
        module: "Firewalls and VPNs",
        description: "Configuration and best practices.",
        duration: "3 hours",
      },
      {
        module: "Intrusion Detection Systems",
        description: "Setup and analyze IDS alerts.",
        duration: "3 hours",
      },
      {
        module: "Network Monitoring Tools",
        description: "Use of Wireshark, Snort, and other tools.",
        duration: "3 hours",
      },
      {
        module: "Threat Intelligence",
        description: "Understanding network threats and indicators.",
        duration: "2 hours",
      },
      {
        module: "Advanced Persistent Threats",
        description:
          "Identify and defend against long-term targeted attacks.",
        duration: "3 hours",
      },
      {
        module: "Incident Handling",
        description: "Effective response to network security incidents.",
        duration: "3 hours",
      },
      {
        module: "Security Policies & Compliance",
        description: "Create policies to enforce security standards.",
        duration: "2 hours",
      },
    ],
  },

  {
    id: "5",
    title: "Digital Forensics Investigation",
    description:
      "Explore techniques to collect, analyze, and report on digital evidence for cybersecurity investigations.",
    price: 3999,
    duration: "8 weeks",
    enrollmentCount: 1500,
    rating: 4.5,
    level: "Advanced",
    thumbnail:thumb4,
    topics: [
      "Forensic Methodology",
      "Data Acquisition and Imaging",
      "File System Analysis",
      "Network Forensics",
      "Malware Forensics",
      "Mobile Device Forensics",
      "Legal and Ethical Issues",
      "Report Writing",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Digital Forensics & Incident Response",
      achievements: "Led major cybercrime investigations",
      specialization: "Advanced forensic analysis techniques",
      researchFocus: "Memory forensics and malware analysis"
    },
    overview:
      "This course covers the entire digital forensic process, from evidence collection to courtroom testimony.",
    curriculum: [
      {
        module: "Introduction to Digital Forensics",
        description: "Key concepts and principles.",
        duration: "2 hours",
      },
      {
        module: "Data Acquisition Techniques",
        description: "Creating forensic images and data preservation.",
        duration: "3 hours",
      },
      {
        module: "File System Analysis",
        description: "Investigating NTFS, FAT, and ext file systems.",
        duration: "3 hours",
      },
      {
        module: "Network Forensics",
        description: "Capturing and analyzing network data.",
        duration: "3 hours",
      },
      {
        module: "Malware Forensics",
        description: "Analyzing malicious code behaviors.",
        duration: "3 hours",
      },
      {
        module: "Mobile Device Forensics",
        description: "Techniques for smartphones and tablets.",
        duration: "3 hours",
      },
      {
        module: "Legal & Ethical Issues",
        description: "Understanding laws and maintaining integrity.",
        duration: "2 hours",
      },
      {
        module: "Report Writing",
        description: "Documenting and presenting findings effectively.",
        duration: "2 hours",
      },
    ],
  },

  {
    id: "6",
    title: "Cybersecurity for Beginners",
    description:
      "Start your journey into cybersecurity with foundational concepts and practical skills to protect digital systems.",
    price: 1999,
    duration: "6 weeks",
    enrollmentCount: 5200,
    rating: 4.4,
    level: "Beginner",
    thumbnail:
      "https://amtrustfinancial.com/getmedia/fb6b2a5b-f9d7-4d0c-9589-8374aad0d987/GettyImages-914788014-cybersecurity-vs-data-privacy-1-1200-x-630-min.jpg",
    topics: [
      "Cybersecurity Basics",
      "Common Threats and Attacks",
      "Passwords and Authentication",
      "Safe Internet Practices",
      "Introduction to Firewalls",
      "Data Privacy",
      "Using Antivirus and Anti-malware",
      "Introduction to Encryption",
    ],
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Cybersecurity Education",
      achievements: "Developed foundational security curriculum",
      specialization: "Making complex concepts accessible",
      researchFocus: "Effective security awareness training"
    },
    overview:
      "Perfect for newcomers, this course demystifies cybersecurity jargon and teaches you how to stay safe online.",
    curriculum: [
      {
        module: "Cybersecurity Fundamentals",
        description: "Understanding the importance of cybersecurity.",
        duration: "1 hour",
      },
      {
        module: "Common Threats & Attacks",
        description: "Learn about malware, phishing, and social engineering.",
        duration: "2 hours",
      },
      {
        module: "Passwords and Authentication",
        description: "Best practices for strong authentication.",
        duration: "1.5 hours",
      },
      {
        module: "Safe Internet Usage",
        description: "Browsing and communication safety tips.",
        duration: "1.5 hours",
      },
      {
        module: "Firewalls Basics",
        description: "What firewalls are and how they protect systems.",
        duration: "1 hour",
      },
      {
        module: "Data Privacy",
        description: "Understanding data protection principles.",
        duration: "1 hour",
      },
      {
        module: "Antivirus & Anti-malware",
        description: "Using tools to detect and remove threats.",
        duration: "2 hours",
      },
      {
        module: "Introduction to Encryption",
        description: "Basics of encrypting data for security.",
        duration: "1 hour",
      },
    ],
  },

  {
    id: "security-analyst",
    title: "Security Analyst Professional",
    description: "Master the skills needed to become a professional security analyst. Learn threat detection, incident response, and security tool implementation.",
    price: 14999,
    duration: "12 weeks",
    enrollmentCount: 150,
    rating: 4.8,
    level: "intermediate",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Security Operations & Analysis",
      achievements: "Built and led SOC teams for multiple Fortune 500 companies",
      specialization: "Advanced threat detection and incident response",
      researchFocus: "AI/ML in security operations"
    },
    topics: ["Threat Detection", "Security Tools", "Incident Response", "Risk Assessment"],
    learningObjectives: [
      "Understand core security analysis principles and methodologies",
      "Master key security tools and technologies",
      "Develop incident response strategies",
      "Conduct thorough risk assessments",
      "Create professional security reports"
    ],
    curriculum: [
      {
        module: "Security Operations Fundamentals",
        description: "Core concepts of security operations, monitoring, and analysis",
        duration: "25 hours"
      },
      {
        module: "Threat Intelligence and Analysis",
        description: "Understanding and leveraging threat intelligence in security operations",
        duration: "22 hours"
      },
      {
        module: "Security Information Management",
        description: "Advanced SIEM deployment, configuration, and optimization",
        duration: "30 hours"
      },
      {
        module: "Incident Detection and Triage",
        description: "Real-time threat detection and incident prioritization",
        duration: "28 hours"
      },
      {
        module: "Malware Analysis for Analysts",
        description: "Basic malware analysis techniques for security analysts",
        duration: "20 hours"
      },
      {
        module: "Security Metrics and Reporting",
        description: "Creating effective security reports and metrics for stakeholders",
        duration: "15 hours"
      },
      {
        module: "Cloud Security Monitoring",
        description: "Monitoring and securing cloud environments",
        duration: "25 hours"
      },
      {
        module: "SOC Team Management",
        description: "Building and managing effective security operations teams",
        duration: "15 hours"
      }
    ],
    reviews: [
      {
        id: "sa-rev-1",
        userName: "Arjun Nair",
        rating: 4.9,
        comment: "The SIEM module was incredibly comprehensive. I went from basic log analysis to building complex detection rules. The hands-on labs with real attack scenarios were invaluable.",
        date: "2024-03-18",
        userRole: "Junior Security Analyst"
      },
      {
        id: "sa-rev-2",
        userName: "Divya Chandrasekhar",
        rating: 5.0,
        comment: "As a SOC manager, the team management and metrics modules helped me streamline our operations. The cloud security section was particularly relevant for our AWS environment.",
        date: "2024-02-12",
        userRole: "SOC Manager"
      },
      {
        id: "sa-rev-3",
        userName: "Mohammed Imran",
        rating: 4.8,
        comment: "The incident detection module transformed how I approach security alerts. The real-world scenarios and case studies helped develop practical skills that I use daily.",
        date: "2024-01-30",
        userRole: "Security Operations Analyst"
      }
    ]
  },
  {
    id: "security-engineer",
    title: "Security Engineering Fundamentals",
    description: "Learn core security engineering principles, system hardening, and security architecture design.",
    price: 16999,
    duration: "14 weeks",
    enrollmentCount: 120,
    rating: 4.7,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Security Architecture & Engineering",
      achievements: "Designed secure systems for critical infrastructure",
      specialization: "Zero trust architecture and cloud security",
      researchFocus: "Advanced security control implementation"
    },
    topics: ["Security Architecture", "System Hardening", "Security Controls", "Defense in Depth"],
    overview: "Dive deep into security engineering with this advanced course. Learn to design, implement, and maintain secure systems using industry best practices and proven methodologies.",
    learningObjectives: [
      "Design secure system architectures",
      "Implement robust security controls",
      "Master system hardening techniques",
      "Apply defense in depth strategies",
      "Evaluate security solutions"
    ],
    curriculum: [
      {
        module: "Secure Architecture Design",
        description: "Designing secure systems and infrastructure from the ground up",
        duration: "30 hours"
      },
      {
        module: "Zero Trust Architecture",
        description: "Implementing zero trust principles in modern networks",
        duration: "25 hours"
      },
      {
        module: "Container and Kubernetes Security",
        description: "Securing containerized environments and orchestration platforms",
        duration: "28 hours"
      },
      {
        module: "Cloud Infrastructure Security",
        description: "Security engineering for AWS, Azure, and GCP environments",
        duration: "35 hours"
      },
      {
        module: "Identity and Access Engineering",
        description: "Building robust IAM systems and authentication frameworks",
        duration: "22 hours"
      },
      {
        module: "Security Automation and DevSecOps",
        description: "Integrating security into CI/CD pipelines and automation workflows",
        duration: "25 hours"
      },
      {
        module: "Cryptography Engineering",
        description: "Implementing cryptographic systems and PKI infrastructure",
        duration: "20 hours"
      },
      {
        module: "Security Testing and Validation",
        description: "Methods for validating security controls and configurations",
        duration: "15 hours"
      }
    ],
    reviews: [
      {
        id: "se-rev-1",
        userName: "Varun Raghavan",
        rating: 5.0,
        comment: "The Zero Trust Architecture module revolutionized our network design. The practical approach to implementing security controls in cloud environments was exactly what I needed.",
        date: "2024-03-20",
        userRole: "Cloud Security Architect"
      },
      {
        id: "se-rev-2",
        userName: "Kavita Ramachandran",
        rating: 4.9,
        comment: "Outstanding coverage of container security and DevSecOps practices. I've successfully implemented several automation workflows from the course in our Kubernetes environment.",
        date: "2024-02-15",
        userRole: "DevSecOps Engineer"
      },
      {
        id: "se-rev-3",
        userName: "Rohit Deshmukh",
        rating: 4.8,
        comment: "The cryptography engineering section was particularly valuable. Complex concepts were explained clearly, and the hands-on PKI labs were excellent.",
        date: "2024-01-28",
        userRole: "Security Infrastructure Engineer"
      }
    ]
  },
  {
    id: "penetration-tester",
    title: "Professional Penetration Testing",
    description: "Master ethical hacking and penetration testing techniques to identify and exploit security vulnerabilities.",
    price: 15999,
    duration: "10 weeks",
    enrollmentCount: 200,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Advanced Penetration Testing",
      achievements: "Led red team operations for major organizations",
      specialization: "Custom exploit development and advanced evasion",
      researchFocus: "Novel attack vector research"
    },
    topics: ["Ethical Hacking", "Vulnerability Assessment", "Exploitation Techniques", "Report Writing"],
    overview: "Become a professional penetration tester with this hands-on course. Learn to think like an attacker while maintaining ethical standards and professional responsibility.",
    learningObjectives: [
      "Conduct professional penetration tests",
      "Identify and exploit vulnerabilities safely",
      "Use industry-standard penetration testing tools",
      "Write comprehensive security reports",
      "Follow ethical hacking principles"
    ],
    curriculum: [
      {
        module: "Advanced Exploitation Techniques",
        description: "Modern exploitation methods and zero-day vulnerability research",
        duration: "35 hours"
      },
      {
        module: "Web Application Security Testing",
        description: "Advanced web app vulnerabilities and exploitation techniques",
        duration: "30 hours"
      },
      {
        module: "Mobile Application Testing",
        description: "iOS and Android application security assessment",
        duration: "25 hours"
      },
      {
        module: "Cloud Infrastructure Testing",
        description: "Testing security of cloud services and infrastructure",
        duration: "28 hours"
      },
      {
        module: "Network Protocol Exploitation",
        description: "Exploiting vulnerabilities in network protocols and services",
        duration: "22 hours"
      },
      {
        module: "Wireless Network Testing",
        description: "Advanced wireless network security assessment techniques",
        duration: "20 hours"
      },
      {
        module: "Post-Exploitation Techniques",
        description: "Advanced persistence, pivoting, and data exfiltration methods",
        duration: "25 hours"
      },
      {
        module: "Red Team Operations",
        description: "Planning and executing advanced red team engagements",
        duration: "30 hours"
      }
    ],
    reviews: [
      {
        id: "pt-rev-1",
        userName: "Sandeep Reddy",
        rating: 5.0,
        comment: "The advanced exploitation module was mind-blowing! The instructor's expertise in zero-day research and real-world examples made complex concepts accessible.",
        date: "2024-03-22",
        userRole: "Senior Penetration Tester"
      },
      {
        id: "pt-rev-2",
        userName: "Zara Sheikh",
        rating: 4.9,
        comment: "Exceptional coverage of cloud infrastructure testing. The hands-on labs with AWS and Azure environments were incredibly valuable for my work.",
        date: "2024-02-10",
        userRole: "Cloud Security Specialist"
      },
      {
        id: "pt-rev-3",
        userName: "Vivek Joshi",
        rating: 4.8,
        comment: "The red team operations module transformed our security testing approach. The real-world scenarios and attack simulations were outstanding.",
        date: "2024-01-25",
        userRole: "Red Team Lead"
      }
    ]
  },
  {
    id: "malware-analyst",
    title: "Malware Analysis and Reverse Engineering",
    description: "Deep dive into malware analysis, reverse engineering techniques, and malware detection strategies.",
    price: 17999,
    duration: "16 weeks",
    enrollmentCount: 90,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Advanced Malware Analysis",
      achievements: "Reversed numerous nation-state malware samples",
      specialization: "Anti-analysis technique research",
      researchFocus: "Advanced malware detection methods"
    },
    topics: ["Malware Analysis", "Reverse Engineering", "Static Analysis", "Dynamic Analysis"],
    overview: "Master the art of malware analysis and reverse engineering. Learn to dissect malicious code and understand its behavior to better protect systems and networks.",
    learningObjectives: [
      "Perform static and dynamic malware analysis",
      "Master reverse engineering techniques",
      "Analyze different types of malware",
      "Use professional malware analysis tools",
      "Create detailed malware analysis reports"
    ],
    curriculum: [
      {
        module: "Advanced Static Analysis",
        description: "Deep dive into assembly, disassembly, and code analysis techniques",
        duration: "35 hours"
      },
      {
        module: "Dynamic Malware Analysis",
        description: "Advanced debugging, monitoring, and runtime analysis methods",
        duration: "30 hours"
      },
      {
        module: "Advanced Anti-Analysis Techniques",
        description: "Understanding and bypassing modern anti-debugging and anti-VM methods",
        duration: "25 hours"
      },
      {
        module: "Malware Reverse Engineering",
        description: "Advanced reverse engineering of complex malware families",
        duration: "40 hours"
      },
      {
        module: "Advanced Memory Forensics",
        description: "Deep memory analysis and malware artifact recovery",
        duration: "28 hours"
      },
      {
        module: "Ransomware Analysis",
        description: "Specialized analysis of ransomware behavior and encryption methods",
        duration: "22 hours"
      },
      {
        module: "Mobile Malware Analysis",
        description: "Analyzing malware targeting Android and iOS platforms",
        duration: "25 hours"
      },
      {
        module: "Threat Intelligence Development",
        description: "Creating threat intelligence from malware analysis findings",
        duration: "20 hours"
      }
    ],
    reviews: [
      {
        id: "ma-rev-1",
        userName: "Venkatesh Iyer",
        rating: 5.0,
        comment: "The advanced static analysis module was exceptional. Learning to analyze complex malware samples with IDA Pro and Ghidra has significantly improved my analysis capabilities.",
        date: "2024-03-15",
        userRole: "Malware Researcher"
      },
      {
        id: "ma-rev-2",
        userName: "Sarika Mehta",
        rating: 4.9,
        comment: "The anti-analysis techniques section was eye-opening. Understanding how modern malware evades detection has helped me develop better analysis strategies.",
        date: "2024-02-20",
        userRole: "Reverse Engineering Specialist"
      },
      {
        id: "ma-rev-3",
        userName: "Arun Prakash",
        rating: 4.8,
        comment: "Excellent coverage of memory forensics and ransomware analysis. The practical labs with real-world samples were invaluable for my incident response work.",
        date: "2024-01-18",
        userRole: "Senior Security Analyst"
      }
    ]
  },
  {
    id: "spear-phishing",
    title: "Advanced Spear Phishing Defense",
    description: "Learn to identify, prevent and respond to sophisticated spear phishing attacks.",
    price: 12999,
    duration: "8 weeks",
    enrollmentCount: 180,
    rating: 4.6,
    level: "intermediate",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Email Security & Social Engineering",
      achievements: "Developed advanced phishing prevention frameworks",
      specialization: "Social engineering defense strategies",
      researchFocus: "AI-powered phishing detection"
    },
    topics: ["Email Security", "Social Engineering", "Attack Prevention", "Incident Response"],
    overview: "Build advanced skills in defending against targeted phishing attacks. Learn to identify sophisticated phishing attempts and implement robust prevention measures.",
    learningObjectives: [
      "Identify advanced phishing techniques",
      "Implement email security measures",
      "Counter social engineering tactics",
      "Develop incident response plans",
      "Train others in phishing awareness"
    ],
    curriculum: [
      {
        module: "Advanced Social Engineering Tactics",
        description: "Understanding sophisticated social engineering methods and psychology",
        duration: "25 hours"
      },
      {
        module: "Email Security Architecture",
        description: "Deep dive into email protocols, SPF, DKIM, and DMARC implementation",
        duration: "30 hours"
      },
      {
        module: "Targeted Attack Analysis",
        description: "Analyzing and understanding sophisticated spear phishing campaigns",
        duration: "28 hours"
      },
      {
        module: "Advanced Threat Detection",
        description: "Using ML and AI for detecting sophisticated phishing attempts",
        duration: "25 hours"
      },
      {
        module: "Business Email Compromise",
        description: "Preventing and detecting CEO fraud and BEC attacks",
        duration: "22 hours"
      },
      {
        module: "Supply Chain Attack Prevention",
        description: "Securing against vendor and supply chain email attacks",
        duration: "20 hours"
      },
      {
        module: "Security Awareness Programs",
        description: "Building effective phishing awareness and training programs",
        duration: "18 hours"
      },
      {
        module: "Incident Response for Phishing",
        description: "Advanced incident handling for sophisticated phishing attacks",
        duration: "22 hours"
      }
    ],
    reviews: [
      {
        id: "sp-rev-1",
        userName: "Radhika Menon",
        rating: 5.0,
        comment: "The email security architecture module was comprehensive. Implementing DMARC based on the course guidelines has significantly reduced our phishing incidents.",
        date: "2024-03-08",
        userRole: "Email Security Engineer"
      },
      {
        id: "sp-rev-2",
        userName: "Girish Kulkarni",
        rating: 4.9,
        comment: "The BEC prevention techniques were immediately applicable. We've prevented several high-stakes CEO fraud attempts using the methods taught.",
        date: "2024-02-12",
        userRole: "Information Security Manager"
      },
      {
        id: "sp-rev-3",
        userName: "Lakshmi Subramaniam",
        rating: 4.8,
        comment: "Excellent coverage of AI-based detection methods. The practical exercises in building ML models for phishing detection were particularly valuable.",
        date: "2024-01-25",
        userRole: "Security Data Scientist"
      }
    ]
  },
  {
    id: "firmware-hacking",
    title: "Firmware Security and Exploitation",
    description: "Master firmware security analysis, exploitation techniques, and hardware security principles.",
    price: 18999,
    duration: "12 weeks",
    enrollmentCount: 75,
    rating: 4.7,
    level: "advanced",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Firmware Security Research",
      achievements: "Discovered critical firmware vulnerabilities",
      specialization: "Hardware security architecture",
      researchFocus: "IoT firmware exploitation"
    },
    topics: ["Firmware Analysis", "Hardware Security", "Exploitation Techniques", "Security Controls"],
    overview: "Delve into the world of firmware security and hardware exploitation. Learn to analyze, exploit, and secure firmware across various devices and platforms.",
    learningObjectives: [
      "Analyze firmware for security vulnerabilities",
      "Understand hardware security principles",
      "Master firmware exploitation techniques",
      "Implement hardware security controls",
      "Conduct firmware security assessments"
    ],
    curriculum: [
      {
        module: "Advanced Firmware Architecture",
        description: "Deep dive into firmware design, bootloaders, and embedded systems",
        duration: "30 hours"
      },
      {
        module: "Hardware Security Architecture",
        description: "Understanding secure hardware design and trust anchors",
        duration: "25 hours"
      },
      {
        module: "Advanced Firmware Analysis",
        description: "Reverse engineering and analyzing complex firmware",
        duration: "35 hours"
      },
      {
        module: "Hardware Attack Vectors",
        description: "Understanding and implementing hardware-based attacks",
        duration: "28 hours"
      },
      {
        module: "Secure Boot and Chain of Trust",
        description: "Implementing and breaking secure boot mechanisms",
        duration: "25 hours"
      },
      {
        module: "IoT Security Architecture",
        description: "Advanced security for Internet of Things devices",
        duration: "22 hours"
      },
      {
        module: "Side-Channel Analysis",
        description: "Power analysis, timing attacks, and fault injection techniques",
        duration: "20 hours"
      },
      {
        module: "Firmware Security Testing",
        description: "Automated and manual firmware security assessment",
        duration: "25 hours"
      }
    ],
    reviews: [
      {
        id: "fh-rev-1",
        userName: "Vishwanath Krishnamurthy",
        rating: 5.0,
        comment: "The side-channel analysis module was exceptional! The practical labs with power analysis and fault injection gave me hands-on experience with advanced hardware attacks.",
        date: "2024-03-10",
        userRole: "Hardware Security Researcher"
      },
      {
        id: "fh-rev-2",
        userName: "Anjali Desai",
        rating: 4.9,
        comment: "The secure boot implementation section was incredibly detailed. I've successfully implemented secure boot chains in our IoT products using the knowledge gained.",
        date: "2024-02-15",
        userRole: "Embedded Systems Engineer"
      },
      {
        id: "fh-rev-3",
        userName: "Pranav Nambiar",
        rating: 4.8,
        comment: "Outstanding coverage of firmware reverse engineering. The automated analysis tools and techniques have significantly improved our security testing process.",
        date: "2024-01-20",
        userRole: "IoT Security Architect"
      }
    ]
  },
  {
    id: "api-security",
    title: "API Security Testing",
    description: "Comprehensive guide to testing and securing APIs, including REST, GraphQL, and microservices.",
    price: 13999,
    duration: "10 weeks",
    enrollmentCount: 160,
    rating: 4.8,
    level: "intermediate",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "API Security Architecture",
      achievements: "Secured APIs for major financial platforms",
      specialization: "OAuth and API gateway security",
      researchFocus: "API vulnerability research"
    },
    topics: ["API Testing", "Authentication", "Authorization", "Security Best Practices"],
    overview: "Learn to secure modern APIs against various threats and vulnerabilities. Master the techniques needed to test and protect APIs in production environments.",
    learningObjectives: [
      "Implement secure API authentication",
      "Design robust authorization systems",
      "Test APIs for security vulnerabilities",
      "Apply API security best practices",
      "Secure microservices architectures"
    ],
    curriculum: [
      {
        module: "Modern API Security Architecture",
        description: "Advanced concepts in securing modern API architectures and protocols",
        duration: "25 hours"
      },
      {
        module: "OAuth 2.0 and OpenID Connect",
        description: "Implementing and testing advanced OAuth flows and OIDC",
        duration: "30 hours"
      },
      {
        module: "GraphQL Security",
        description: "Security considerations and testing for GraphQL APIs",
        duration: "25 hours"
      },
      {
        module: "API Gateway Security",
        description: "Securing API gateways and implementing zero trust",
        duration: "28 hours"
      },
      {
        module: "Automated API Security Testing",
        description: "Building automated security testing pipelines for APIs",
        duration: "22 hours"
      },
      {
        module: "API Threat Modeling",
        description: "Advanced threat modeling techniques for API architectures",
        duration: "20 hours"
      },
      {
        module: "API Security in Cloud Native",
        description: "Securing APIs in Kubernetes and cloud-native environments",
        duration: "25 hours"
      },
      {
        module: "API Security Orchestration",
        description: "Implementing security orchestration and automated response",
        duration: "22 hours"
      }
    ],
    careerOutcomes: {
      roles: [
        "API Security Engineer",
        "Application Security Specialist",
        "Security Developer",
        "Cloud Security Engineer",
        "Security Architect"
      ],
      averageSalary: "₹10,00,000 - ₹22,00,000 per year",
      industries: [
        "Software Development",
        "Cloud Services",
        "FinTech",
        "E-commerce",
        "API Service Providers"
      ],
      skills: [
        "API Security",
        "OAuth/OIDC",
        "Web Security",
        "Microservices Security",
        "Security Testing"
      ]
    },
    reviews: [
      {
        id: "api-rev-1",
        userName: "Amit Shah",
        rating: 4.9,
        comment: "Comprehensive coverage of API security. The hands-on labs were particularly valuable.",
        date: "2024-02-22",
        userRole: "API Developer"
      },
      {
        id: "api-rev-2",
        userName: "Lakshmi Rao",
        rating: 4.8,
        comment: "Excellent course! The microservices security section was exactly what I needed.",
        date: "2024-01-28",
        userRole: "Security Engineer"
      },
      {
        id: "api-rev-3",
        userName: "Farhan Khan",
        rating: 5,
        comment: "Great balance of theory and practice. The vulnerability assessment module was outstanding.",
        date: "2024-03-12",
        userRole: "Application Security Specialist"
      }
    ]
  },
  {
    id: "web-shell",
    title: "Web Shell Exploitation and Defense",
    description: "Learn to detect, analyze and prevent web shell attacks in web applications.",
    price: 14999,
    duration: "8 weeks",
    enrollmentCount: 140,
    rating: 4.7,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Web Application Security",
      achievements: "Developed advanced web shell detection systems",
      specialization: "Memory-based web shell analysis",
      researchFocus: "Fileless web shell techniques"
    },
    topics: ["Web Security", "Shell Detection", "Prevention Techniques", "Incident Response"],
    overview: "Master the techniques to detect and prevent web shell attacks. Learn how attackers deploy web shells and build effective defenses against them.",
    learningObjectives: [
      "Identify web shell attacks",
      "Implement detection mechanisms",
      "Deploy prevention measures",
      "Respond to web shell incidents",
      "Secure web applications against shells"
    ],
    curriculum: [
      {
        module: "Advanced Web Shell Analysis",
        description: "Deep dive into web shell variants and their behaviors",
        duration: "28 hours"
      },
      {
        module: "Web Shell Detection Engineering",
        description: "Building advanced detection mechanisms and signatures",
        duration: "32 hours"
      },
      {
        module: "Memory-Based Web Shells",
        description: "Understanding and detecting fileless web shells",
        duration: "25 hours"
      },
      {
        module: "Web Shell Forensics",
        description: "Advanced forensic analysis of web shell incidents",
        duration: "30 hours"
      },
      {
        module: "Container Security for Web Shells",
        description: "Detecting and preventing web shells in containerized environments",
        duration: "25 hours"
      },
      {
        module: "Web Application Firewall Tuning",
        description: "Configuring WAF rules for web shell prevention",
        duration: "22 hours"
      },
      {
        module: "Automated Detection Systems",
        description: "Building automated web shell detection and response systems",
        duration: "28 hours"
      },
      {
        module: "Incident Response Automation",
        description: "Automating response to web shell incidents",
        duration: "20 hours"
      }
    ],
    careerOutcomes: {
      roles: [
        "Web Security Specialist",
        "Application Security Engineer",
        "Security Researcher",
        "Incident Responder",
        "Security Consultant"
      ],
      averageSalary: "₹9,00,000 - ₹20,00,000 per year",
      industries: [
        "Web Hosting Companies",
        "Security Services",
        "E-commerce",
        "Cloud Providers",
        "Consulting Firms"
      ],
      skills: [
        "Web Security",
        "Shell Analysis",
        "Incident Response",
        "Web Technologies",
        "Security Controls"
      ]
    },
    reviews: [
      {
        id: "ws-rev-1",
        userName: "Aryan Malhotra",
        rating: 5.0,
        comment: "The memory-based web shell module was eye-opening! The hands-on labs with fileless web shells helped me improve our detection capabilities significantly.",
        date: "2024-03-15",
        userRole: "Security Detection Engineer"
      },
      {
        id: "ws-rev-2",
        userName: "Neha Singhania",
        rating: 4.9,
        comment: "Excellent coverage of container security. The WAF tuning section helped us implement much more effective web shell prevention measures.",
        date: "2024-02-20",
        userRole: "Application Security Lead"
      },
      {
        id: "ws-rev-3",
        userName: "Karthik Venkatesh",
        rating: 4.8,
        comment: "The automated detection module was fantastic. We've implemented several of the course's detection techniques in our SOC with great results.",
        date: "2024-01-28",
        userRole: "SOC Team Lead"
      }
    ]
  },
  {
    id: "dos-attacks",
    title: "DoS Attack Prevention",
    description: "Master the techniques to prevent and mitigate various types of Denial of Service attacks.",
    price: 13999,
    duration: "6 weeks",
    enrollmentCount: 170,
    rating: 4.6,
    level: "intermediate",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "DDoS Mitigation",
      achievements: "Designed large-scale DDoS protection systems",
      specialization: "ML-based attack detection",
      researchFocus: "Advanced DDoS attack vectors"
    },
    topics: ["DDoS Mitigation", "Traffic Analysis", "Attack Prevention", "Incident Response"],
    overview: "Learn comprehensive strategies to prevent and mitigate Denial of Service attacks. Master traffic analysis and implement effective countermeasures.",
    learningObjectives: [
      "Understand DoS attack vectors",
      "Analyze network traffic patterns",
      "Implement DDoS mitigation strategies",
      "Deploy preventive measures",
      "Create incident response plans"
    ],
    curriculum: [
      {
        module: "Advanced DDoS Attack Vectors",
        description: "Analysis of sophisticated DDoS attack methods and patterns",
        duration: "32 hours"
      },
      {
        module: "Network Traffic Analysis",
        description: "Advanced traffic analysis and anomaly detection techniques",
        duration: "28 hours"
      },
      {
        module: "Cloud-Scale DDoS Protection",
        description: "Implementing DDoS protection in cloud environments",
        duration: "35 hours"
      },
      {
        module: "Application Layer DDoS",
        description: "Defending against sophisticated Layer 7 DDoS attacks",
        duration: "30 hours"
      },
      {
        module: "DDoS Mitigation Architecture",
        description: "Designing resilient DDoS mitigation infrastructure",
        duration: "25 hours"
      },
      {
        module: "BGP and Anycast Defense",
        description: "Using BGP and Anycast for DDoS protection",
        duration: "22 hours"
      },
      {
        module: "ML-Based DDoS Detection",
        description: "Machine learning approaches to DDoS detection",
        duration: "28 hours"
      },
      {
        module: "DDoS Response Automation",
        description: "Automated mitigation and response strategies",
        duration: "25 hours"
      }
    ],
    careerOutcomes: {
      roles: [
        "DDoS Mitigation Specialist",
        "Network Security Engineer",
        "Security Operations Analyst",
        "Infrastructure Security Expert",
        "Network Defense Engineer"
      ],
      averageSalary: "₹8,00,000 - ₹18,00,000 per year",
      industries: [
        "CDN Providers",
        "ISPs",
        "Cloud Services",
        "Gaming Companies",
        "Online Services"
      ],
      skills: [
        "DDoS Mitigation",
        "Network Security",
        "Traffic Analysis",
        "Security Tools",
        "Infrastructure Protection"
      ]
    },
    reviews: [
      {
        id: "dos-rev-1",
        userName: "Rajendra Chaudhary",
        rating: 5.0,
        comment: "The cloud-scale DDoS protection module was outstanding! We've implemented the multi-layer defense strategy in our AWS infrastructure with excellent results.",
        date: "2024-03-18",
        userRole: "Cloud Security Architect"
      },
      {
        id: "dos-rev-2",
        userName: "Preethi Natarajan",
        rating: 4.9,
        comment: "The ML-based detection techniques have revolutionized our approach to DDoS mitigation. The practical labs with real attack data were incredibly valuable.",
        date: "2024-02-22",
        userRole: "Security Data Scientist"
      },
      {
        id: "dos-rev-3",
        userName: "Sameer Bhattacharya",
        rating: 4.8,
        comment: "Excellent coverage of BGP and Anycast defense strategies. The hands-on exercises with BGP manipulation and Anycast setup were particularly enlightening.",
        date: "2024-01-30",
        userRole: "Network Security Engineer"
      }
    ]
  },
  {
    id: "adversary-emulation",
    title: "Adversary Emulation Techniques",
    description: "Learn to emulate real-world adversaries to test and improve security defenses.",
    price: 16999,
    duration: "12 weeks",
    enrollmentCount: 110,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: {
      expertise: "Advanced Adversary Simulation",
      achievements: "Developed sophisticated APT simulation frameworks",
      specialization: "Nation-state TTPs emulation",
      researchFocus: "Advanced evasion techniques"
    },
    topics: ["Red Team", "Attack Simulation", "Threat Emulation", "Defense Testing"],
    overview: "Learn to think and act like real adversaries to test organizational defenses. Master the techniques used by professional red teams.",
    learningObjectives: [
      "Emulate advanced adversary tactics",
      "Plan and execute attack simulations",
      "Test defensive measures",
      "Document and report findings",
      "Improve security posture"
    ],
    curriculum: [
      {
        module: "Advanced Threat Actor TTPs",
        description: "Study and emulation of sophisticated threat actor techniques",
        duration: "35 hours"
      },
      {
        module: "Custom Malware Development",
        description: "Creating custom malware for red team operations",
        duration: "40 hours"
      },
      {
        module: "Infrastructure Emulation",
        description: "Building sophisticated C2 infrastructure and redirectors",
        duration: "30 hours"
      },
      {
        module: "Advanced Evasion Techniques",
        description: "Bypassing modern EDR and security controls",
        duration: "35 hours"
      },
      {
        module: "Supply Chain Attack Simulation",
        description: "Emulating sophisticated supply chain compromises",
        duration: "28 hours"
      },
      {
        module: "Cloud Infrastructure Attacks",
        description: "Advanced cloud-based attack scenarios and techniques",
        duration: "32 hours"
      },
      {
        module: "APT Campaign Planning",
        description: "Planning and executing long-term adversary campaigns",
        duration: "25 hours"
      },
      {
        module: "Purple Team Operations",
        description: "Integrating defense validation into red team exercises",
        duration: "30 hours"
      }
    ],
    reviews: [
      {
        id: "ae-rev-1",
        userName: "Vikram Deshpande",
        rating: 5.0,
        comment: "The custom malware development module was incredible! Learning to create evasive implants while understanding detection engineering has greatly improved our red team capabilities.",
        date: "2024-03-20",
        userRole: "Red Team Lead"
      },
      {
        id: "ae-rev-2",
        userName: "Shalini Kapoor",
        rating: 4.9,
        comment: "The cloud infrastructure attacks section was eye-opening. We've successfully incorporated these techniques into our cloud security assessments.",
        date: "2024-02-25",
        userRole: "Senior Security Consultant"
      },
      {
        id: "ae-rev-3",
        userName: "Rahul Verma",
        rating: 4.8,
        comment: "Excellent coverage of APT campaign planning. The realistic scenarios and hands-on labs have significantly enhanced our adversary emulation program.",
        date: "2024-01-15",
        userRole: "Threat Emulation Specialist"
      }
    ]
  },
  {
    id: "threat-hunting",
    title: "Advanced Threat Hunting",
    description: "Master the art of proactive threat hunting using advanced detection techniques and tools.",
    price: 16999,
    duration: "10 weeks",
    enrollmentCount: 145,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('threat-hunting'),
    topics: [
      "Threat Detection",
      "SIEM Analysis",
      "Behavioral Analytics",
      "IOC Development",
      "Threat Intelligence",
      "Network Analysis",
      "EDR/XDR",
      "Incident Response"
    ],
    overview: "Learn advanced threat hunting methodologies to proactively detect and respond to sophisticated cyber threats.",
    curriculum: [
      {
        module: "Threat Hunting Fundamentals",
        description: "Core concepts and methodologies of threat hunting",
        duration: "30 hours"
      },
      {
        module: "Advanced SIEM Hunting",
        description: "Using SIEM platforms for advanced threat detection",
        duration: "35 hours"
      },
      {
        module: "Network Traffic Analysis",
        description: "Advanced network-based threat hunting",
        duration: "32 hours"
      },
      {
        module: "Endpoint Threat Hunting",
        description: "Advanced endpoint detection and response",
        duration: "35 hours"
      },
      {
        module: "Memory Forensics",
        description: "Memory-based threat hunting techniques",
        duration: "28 hours"
      },
      {
        module: "Threat Intelligence Integration",
        description: "Leveraging threat intel in hunting operations",
        duration: "25 hours"
      },
      {
        module: "Hunt Team Operations",
        description: "Building and managing threat hunting programs",
        duration: "30 hours"
      },
      {
        module: "Advanced Detection Engineering",
        description: "Creating custom detection rules and analytics",
        duration: "35 hours"
      }
    ]
  },
  {
    id: "apt-simulation",
    title: "Advanced Persistent Threat Simulation",
    description: "Learn to simulate sophisticated APT campaigns and understand advanced adversary tactics.",
    price: 18999,
    duration: "12 weeks",
    enrollmentCount: 95,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('apt-simulation'),
    topics: [
      "APT Tactics",
      "Advanced Malware",
      "C2 Infrastructure",
      "Persistence Techniques",
      "Data Exfiltration",
      "Evasion Methods",
      "Campaign Planning",
      "Red Team Operations"
    ],
    overview: "Master the techniques used by advanced persistent threats to better understand and defend against sophisticated adversaries.",
    curriculum: [
      {
        module: "APT Fundamentals",
        description: "Understanding APT tactics and techniques",
        duration: "35 hours"
      },
      {
        module: "Advanced C2 Infrastructure",
        description: "Building sophisticated command and control systems",
        duration: "40 hours"
      },
      {
        module: "Custom Malware Development",
        description: "Creating advanced persistent malware",
        duration: "38 hours"
      },
      {
        module: "Advanced Persistence",
        description: "Implementing sophisticated persistence mechanisms",
        duration: "32 hours"
      },
      {
        module: "Data Exfiltration Techniques",
        description: "Advanced methods for data theft simulation",
        duration: "30 hours"
      },
      {
        module: "Defense Evasion",
        description: "Bypassing modern security controls",
        duration: "35 hours"
      },
      {
        module: "Campaign Operations",
        description: "Planning and executing APT campaigns",
        duration: "30 hours"
      },
      {
        module: "APT Simulation Scenarios",
        description: "Real-world APT simulation exercises",
        duration: "35 hours"
      }
    ]
  },
  {
    id: "email-security",
    title: "Advanced Email Security Testing",
    description: "Master email security testing techniques including phishing simulation and email infrastructure security.",
    price: 15999,
    duration: "8 weeks",
    enrollmentCount: 130,
    rating: 4.7,
    level: "advanced",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('email-security'),
    topics: [
      "Email Protocols",
      "Phishing Simulation",
      "DMARC/DKIM/SPF",
      "Email Encryption",
      "Infrastructure Security",
      "Attachment Analysis",
      "Social Engineering",
      "Security Controls"
    ],
    overview: "Learn comprehensive email security testing methodologies to identify and prevent email-based threats.",
    curriculum: [
      {
        module: "Email Protocol Security",
        description: "Understanding and testing email protocol security",
        duration: "25 hours"
      },
      {
        module: "Advanced Phishing Simulation",
        description: "Creating sophisticated phishing campaigns",
        duration: "30 hours"
      },
      {
        module: "Email Authentication",
        description: "Testing DMARC, DKIM, and SPF implementations",
        duration: "28 hours"
      },
      {
        module: "Infrastructure Testing",
        description: "Email server and gateway security testing",
        duration: "32 hours"
      },
      {
        module: "Content Security",
        description: "Testing email content filtering and analysis",
        duration: "25 hours"
      },
      {
        module: "Social Engineering",
        description: "Advanced social engineering techniques",
        duration: "30 hours"
      },
      {
        module: "Encryption Testing",
        description: "Testing email encryption implementations",
        duration: "28 hours"
      },
      {
        module: "Security Control Testing",
        description: "Evaluating email security controls",
        duration: "32 hours"
      }
    ]
  },
  {
    id: "keylogger-development",
    title: "Advanced Keylogger Development",
    description: "Learn to develop sophisticated keyloggers for security testing and research purposes.",
    price: 16999,
    duration: "10 weeks",
    enrollmentCount: 85,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('keylogger-development'),
    topics: [
      "Kernel Development",
      "Input Capture",
      "Anti-Detection",
      "Data Exfiltration",
      "Persistence Methods",
      "Memory Techniques",
      "Encryption",
      "Ethical Considerations"
    ],
    overview: "Master advanced keylogger development techniques while understanding ethical implications and defensive measures.",
    curriculum: [
      {
        module: "Keylogger Architecture",
        description: "Designing advanced keylogger systems",
        duration: "35 hours"
      },
      {
        module: "Kernel-mode Development",
        description: "Developing kernel-level input capture",
        duration: "40 hours"
      },
      {
        module: "Anti-Detection Techniques",
        description: "Implementing stealth and evasion methods",
        duration: "35 hours"
      },
      {
        module: "Data Capture Methods",
        description: "Advanced input capture techniques",
        duration: "30 hours"
      },
      {
        module: "Exfiltration Systems",
        description: "Building secure data exfiltration methods",
        duration: "28 hours"
      },
      {
        module: "Persistence Implementation",
        description: "Advanced persistence techniques",
        duration: "32 hours"
      },
      {
        module: "Memory Operations",
        description: "Advanced memory manipulation techniques",
        duration: "35 hours"
      },
      {
        module: "Ethical Development",
        description: "Ethical considerations and defensive measures",
        duration: "25 hours"
      }
    ]
  },
  {
    id: "spyware-development",
    title: "Advanced Spyware Development",
    description: "Master the development of sophisticated spyware for security research and testing.",
    price: 17999,
    duration: "12 weeks",
    enrollmentCount: 75,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('spyware-development'),
    topics: [
      "Surveillance Techniques",
      "Anti-Analysis Methods",
      "Data Collection",
      "Stealth Techniques",
      "Network Operations",
      "Mobile Spyware",
      "Persistence",
      "Ethical Research"
    ],
    overview: "Learn advanced spyware development techniques while understanding ethical implications and defensive measures.",
    curriculum: [
      {
        module: "Spyware Architecture",
        description: "Designing advanced spyware systems",
        duration: "35 hours"
      },
      {
        module: "Anti-Analysis Techniques",
        description: "Implementing anti-debugging and anti-VM methods",
        duration: "40 hours"
      },
      {
        module: "Data Collection Systems",
        description: "Building sophisticated data gathering methods",
        duration: "35 hours"
      },
      {
        module: "Network Operations",
        description: "Advanced network-based surveillance",
        duration: "32 hours"
      },
      {
        module: "Mobile Platform Development",
        description: "Developing for mobile platforms",
        duration: "30 hours"
      },
      {
        module: "Persistence Mechanisms",
        description: "Advanced persistence techniques",
        duration: "28 hours"
      },
      {
        module: "Stealth Operations",
        description: "Implementing advanced stealth techniques",
        duration: "35 hours"
      },
      {
        module: "Ethical Considerations",
        description: "Ethics and defensive measures",
        duration: "25 hours"
      }
    ]
  },
  {
    id: "shellcode-development",
    title: "Advanced Shellcode Development",
    description: "Master the art of creating sophisticated shellcode for various architectures and scenarios.",
    price: 18999,
    duration: "14 weeks",
    enrollmentCount: 80,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('shellcode-development'),
    topics: [
      "Assembly Programming",
      "Shellcode Techniques",
      "Position Independence",
      "Encoding Methods",
      "Multi-Architecture",
      "Exploitation",
      "Evasion Techniques",
      "Debugging Skills"
    ],
    overview: "Learn to develop advanced shellcode for multiple architectures while mastering optimization and evasion techniques.",
    curriculum: [
      {
        module: "Advanced Assembly",
        description: "Deep dive into assembly programming",
        duration: "40 hours"
      },
      {
        module: "Shellcode Fundamentals",
        description: "Core concepts of shellcode development",
        duration: "35 hours"
      },
      {
        module: "Position Independent Code",
        description: "Creating position-independent shellcode",
        duration: "38 hours"
      },
      {
        module: "Encoding Techniques",
        description: "Advanced shellcode encoding methods",
        duration: "32 hours"
      },
      {
        module: "Multi-Architecture Development",
        description: "Developing for different architectures",
        duration: "35 hours"
      },
      {
        module: "Exploitation Integration",
        description: "Integrating shellcode in exploits",
        duration: "30 hours"
      },
      {
        module: "Advanced Evasion",
        description: "Implementing evasion techniques",
        duration: "35 hours"
      },
      {
        module: "Debugging and Testing",
        description: "Advanced debugging techniques",
        duration: "35 hours"
      }
    ]
  },
  {
    id: "insider-threat",
    title: "Insider Threat Simulation",
    description: "Learn to identify, simulate and prevent insider threats in organizations.",
    price: 14999,
    duration: "8 weeks",
    enrollmentCount: 120,
    rating: 4.7,
    level: "intermediate",
    thumbnail: thumb4,
    instructor: "Robert Johnson",
    topics: ["Insider Risk", "Behavior Analysis", "Prevention Strategies", "Monitoring Techniques"],
    overview: "Learn to identify and prevent insider threats through simulation and analysis. Master the techniques to protect organizations from internal risks.",
    learningObjectives: [
      "Identify insider threat indicators",
      "Analyze suspicious behavior patterns",
      "Implement prevention strategies",
      "Deploy monitoring solutions",
      "Create response procedures"
    ],
    curriculum: [
      {
        module: "Understanding Insider Threats",
        description: "Types of insider threats, psychology, and risk factors",
        duration: "15 hours"
      },
      {
        module: "User Behavior Analytics",
        description: "Advanced UBA techniques and anomaly detection",
        duration: "20 hours"
      },
      {
        module: "Data Loss Prevention",
        description: "Implementing DLP solutions and policies",
        duration: "18 hours"
      },
      {
        module: "Access Control and Monitoring",
        description: "Advanced access management and activity monitoring",
        duration: "15 hours"
      },
      {
        module: "Insider Threat Program Development",
        description: "Building and managing insider threat programs",
        duration: "20 hours"
      },
      {
        module: "Investigation Techniques",
        description: "Methods for investigating potential insider threats",
        duration: "15 hours"
      },
      {
        module: "Legal and Privacy Considerations",
        description: "Legal framework and privacy requirements",
        duration: "12 hours"
      },
      {
        module: "Incident Response for Insider Threats",
        description: "Responding to and containing insider incidents",
        duration: "15 hours"
      }
    ],
    careerOutcomes: {
      roles: [
        "Insider Threat Analyst",
        "Security Operations Specialist",
        "Risk Analyst",
        "Compliance Specialist",
        "Security Program Manager"
      ],
      averageSalary: "₹9,00,000 - ₹20,00,000 per year",
      industries: [
        "Financial Services",
        "Healthcare",
        "Government",
        "Defense Contractors",
        "Technology Companies"
      ],
      skills: [
        "Insider Threat Detection",
        "Behavioral Analysis",
        "Risk Assessment",
        "Compliance",
        "Security Monitoring"
      ]
    },
    reviews: [
      {
        id: "it-rev-1",
        userName: "Anand Krishnan",
        rating: 4.9,
        comment: "The user behavior analytics module was eye-opening. We've completely revamped our monitoring approach based on the course teachings.",
        date: "2024-03-12",
        userRole: "Security Program Manager"
      },
      {
        id: "it-rev-2",
        userName: "Meenakshi Sundaram",
        rating: 4.8,
        comment: "Excellent coverage of legal and privacy aspects. The course strikes a perfect balance between security needs and employee privacy.",
        date: "2024-02-18",
        userRole: "Compliance Officer"
      },
      {
        id: "it-rev-3",
        userName: "Deepak Menon",
        rating: 4.7,
        comment: "The practical approach to program development helped us establish our insider threat program from scratch. Invaluable resource!",
        date: "2024-01-25",
        userRole: "Risk Management Director"
      }
    ]
  },
  {
    id: "binary-exploitation",
    title: "Advanced Binary Exploitation",
    description: "Master binary exploitation techniques for various architectures and protection mechanisms.",
    price: 18999,
    duration: "16 weeks",
    enrollmentCount: 70,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('binary-exploitation'),
    topics: [
      "Binary Analysis",
      "Exploitation Techniques",
      "ROP Chains",
      "Format Strings",
      "Heap Exploitation",
      "Stack Exploitation",
      "Protection Bypasses",
      "Debugging Skills"
    ],
    overview: "Deep dive into advanced binary exploitation techniques with hands-on experience in developing sophisticated exploits.",
    curriculum: [
      {
        module: "Binary Analysis Fundamentals",
        description: "Advanced techniques in static and dynamic analysis",
        duration: "40 hours"
      },
      {
        module: "Advanced Exploitation",
        description: "Sophisticated exploitation techniques and methodologies",
        duration: "45 hours"
      },
      {
        module: "ROP Chain Development",
        description: "Advanced return-oriented programming techniques",
        duration: "35 hours"
      },
      {
        module: "Format String Exploitation",
        description: "Advanced format string vulnerability exploitation",
        duration: "30 hours"
      },
      {
        module: "Heap Exploitation",
        description: "Advanced heap exploitation techniques",
        duration: "40 hours"
      },
      {
        module: "Stack-based Exploitation",
        description: "Advanced stack-based vulnerability exploitation",
        duration: "35 hours"
      },
      {
        module: "Protection Bypass Techniques",
        description: "Bypassing modern protection mechanisms",
        duration: "35 hours"
      },
      {
        module: "Advanced Debugging",
        description: "Sophisticated debugging and analysis techniques",
        duration: "30 hours"
      }
    ]
  },
  {
    id: "memory-corruption",
    title: "Advanced Memory Corruption Exploits",
    description: "Master the art of memory corruption exploitation across different platforms and architectures.",
    price: 17999,
    duration: "14 weeks",
    enrollmentCount: 65,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb3,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('memory-corruption'),
    topics: [
      "Memory Management",
      "Corruption Techniques",
      "Exploit Development",
      "Mitigation Bypass",
      "Debugging Skills",
      "Architecture Specifics",
      "Protection Mechanisms",
      "Vulnerability Research"
    ],
    overview: "Learn advanced memory corruption techniques and exploit development methodologies for various platforms.",
    curriculum: [
      {
        module: "Memory Management Internals",
        description: "Deep dive into system memory management",
        duration: "35 hours"
      },
      {
        module: "Corruption Techniques",
        description: "Advanced memory corruption methodologies",
        duration: "40 hours"
      },
      {
        module: "Exploit Development",
        description: "Creating sophisticated memory corruption exploits",
        duration: "45 hours"
      },
      {
        module: "Protection Bypasses",
        description: "Bypassing memory protection mechanisms",
        duration: "35 hours"
      },
      {
        module: "Architecture-Specific Exploitation",
        description: "Exploiting different CPU architectures",
        duration: "30 hours"
      },
      {
        module: "Advanced Debugging",
        description: "Sophisticated debugging techniques",
        duration: "25 hours"
      },
      {
        module: "Vulnerability Discovery",
        description: "Finding memory corruption vulnerabilities",
        duration: "30 hours"
      },
      {
        module: "Real-world Exploitation",
        description: "Exploiting real-world memory corruption bugs",
        duration: "35 hours"
      }
    ]
  },
  {
    id: "buffer-overflow",
    title: "Advanced Buffer Overflow Attacks",
    description: "Master buffer overflow exploitation techniques and mitigation bypass methods.",
    price: 16999,
    duration: "12 weeks",
    enrollmentCount: 85,
    rating: 4.8,
    level: "advanced",
    thumbnail: thumb4,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('buffer-overflow'),
    topics: [
      "Stack Overflows",
      "Shellcode Development",
      "Exploit Writing",
      "Protection Bypass",
      "Debugging Skills",
      "Memory Layout",
      "Assembly Programming",
      "Vulnerability Research"
    ],
    overview: "Learn advanced buffer overflow exploitation techniques with hands-on experience in developing sophisticated exploits.",
    curriculum: [
      {
        module: "Stack Architecture",
        description: "Understanding stack memory organization",
        duration: "30 hours"
      },
      {
        module: "Buffer Overflow Fundamentals",
        description: "Advanced concepts in buffer overflow attacks",
        duration: "35 hours"
      },
      {
        module: "Shellcode Development",
        description: "Creating sophisticated shellcode",
        duration: "40 hours"
      },
      {
        module: "Exploit Development",
        description: "Building advanced buffer overflow exploits",
        duration: "35 hours"
      },
      {
        module: "Protection Bypass",
        description: "Bypassing stack protection mechanisms",
        duration: "30 hours"
      },
      {
        module: "Advanced Debugging",
        description: "Sophisticated debugging techniques",
        duration: "25 hours"
      },
      {
        module: "Real-world Exploitation",
        description: "Exploiting real-world buffer overflows",
        duration: "35 hours"
      },
      {
        module: "Mitigation Techniques",
        description: "Understanding and implementing protections",
        duration: "30 hours"
      }
    ]
  },
  {
    id: "heap-overflow",
    title: "Advanced Heap Overflow Exploits",
    description: "Master heap-based vulnerability exploitation and advanced heap manipulation techniques.",
    price: 17999,
    duration: "14 weeks",
    enrollmentCount: 75,
    rating: 4.9,
    level: "advanced",
    thumbnail: thumb1,
    instructor: "Niranjan Dadhich",
    instructorBio,
    instructorHighlights: getInstructorHighlights('heap-overflow'),
    topics: [
      "Heap Internals",
      "Exploitation Techniques",
      "Memory Management",
      "Use-After-Free",
      "Double Free",
      "Heap Spraying",
      "Protection Bypass",
      "Debugging Skills"
    ],
    overview: "Deep dive into heap exploitation with hands-on experience in developing sophisticated heap-based exploits.",
    curriculum: [
      {
        module: "Heap Internals",
        description: "Understanding heap memory management",
        duration: "35 hours"
      },
      {
        module: "Heap Exploitation Basics",
        description: "Fundamental heap exploitation techniques",
        duration: "40 hours"
      },
      {
        module: "Advanced Heap Manipulation",
        description: "Sophisticated heap manipulation methods",
        duration: "45 hours"
      },
      {
        module: "Use-After-Free Exploitation",
        description: "Exploiting use-after-free vulnerabilities",
        duration: "35 hours"
      },
      {
        module: "Double Free Exploitation",
        description: "Exploiting double free vulnerabilities",
        duration: "30 hours"
      },
      {
        module: "Heap Spraying Techniques",
        description: "Advanced heap spraying methodologies",
        duration: "25 hours"
      },
      {
        module: "Protection Bypass",
        description: "Bypassing heap protection mechanisms",
        duration: "30 hours"
      },
      {
        module: "Real-world Exploitation",
        description: "Exploiting real-world heap vulnerabilities",
        duration: "35 hours"
      }
    ]
  }
];