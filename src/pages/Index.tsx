import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Clock, DollarSign, Menu, X, MapPin, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { saveContactMessage } from '@/firebase/services';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useQuery } from "@tanstack/react-query";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [time, setTime] = useState(new Date());
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Add this state at the top of your component
  const [bgImageLoaded, setBgImageLoaded] = useState(false);

  // Add this state to your component
  const [isDownloading, setIsDownloading] = useState(false);

  // Add this to your component's state
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const skillsCarouselRef = useRef<HTMLDivElement>(null);

  // Add this to your component
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, error: null });

  // Project catalogue, show the 6 newest first, "See More" reveals the rest
  const [showAllProjects, setShowAllProjects] = useState(false);


  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Exchange rate via React Query, cached for 1 hour, refetched in the background
  const { data: exchangeRate, isLoading: rateLoading } = useQuery({
    queryKey: ["usd-ngn-rate"],
    queryFn: async () => {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await response.json();
      return data.rates.NGN as number;
    },
    staleTime: 3600000,
    initialData: 1500,
  });
  const loading = rateLoading && !exchangeRate;

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "resume", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 100; // Offset for better detection

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop && 
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    // Roadmap and Certifications are separate pages, not sections on this page
    if (sectionId === "roadmap" || sectionId === "certifications") {
      window.location.href = `/${sectionId}`;
      return;
    }
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth"
      });
    }
  };

  // About me content
  const aboutContent = "I am a full-stack developer building modern web applications with React, TypeScript, Next.js and Node.js, from multi-vendor e-commerce to a Nigerian news platform I run in production.";
  const tools = ["React", "TypeScript", "Node.js", "Tailwind CSS"];

  // Format time with seconds
  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  // Format date
  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Close mobile menu when a section is selected
  const handleMobileNavigation = (sectionId: string) => {
    scrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  // GSAP scroll reveals, sections fade and rise in as you scroll to them
  useGSAP(() => {
    gsap.from(".hero-anim", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  });

  // Add this function inside your component
  const handleBgImageLoad = () => {
    setBgImageLoaded(true);
  };

  // Update the handleDownload function
  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsDownloading(true);
    
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    
    if (isIOS || isSafari) {
      e.preventDefault();
      window.open('/assets/profile/CV.pdf', '_blank');
    }
    
    // Reset the downloading state after a short delay
    setTimeout(() => {
      setIsDownloading(false);
    }, 1500);
  };

  // Add this function to your component
  const handleDownloadError = () => {
    alert("Sorry, there was an issue downloading the CV. Please try again later or contact me directly.");
  };

  // Projects, real, live work (Dec 2026). Every URL below was verified.
  // Ordered newest first. `year` is shown only where it is verified.
  // Images are the current placeholders, Fisayo will supply his own images later.
  const projects = [
    {
      id: 1,
      title: "Naija Torch",
      description: "Nigerian digital news platform I built and run, news, Trend Room discussion, Events, Listen Now audio and the Naija Torch Brief newsletter.",
      image: "/assets/projects/project-1.jpg",
      url: "https://news-platform-adesanya221s-projects.vercel.app",
      technologies: ["React", "TypeScript", "Supabase", "Python"],
      year: 2026
    },
    {
      id: 2,
      title: "Shake Autos",
      description: "Car marketplace for buying and selling verified cars in Nigeria, with dealer listings, search and a price filter.",
      image: "/assets/projects/project-2.jpg",
      url: "https://cars-marketplace-adesanya221s-projects.vercel.app",
      technologies: ["TypeScript", "React", "Supabase"],
      year: 2026
    },
    {
      id: 3,
      title: "Ignis Tech",
      description: "Virtual tech training platform I founded, teaching 100+ trainees web development, WordPress, e-commerce, AI & automation and more.",
      image: "/assets/projects/project-1.jpg",
      url: "https://github.com/Adesanya221/Ignis_Tech",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      year: 2024
    },
    {
      id: 4,
      title: "Maize Leaf Disease Detection",
      description: "An AI-powered web application that detects maize leaf diseases using machine learning, helping farmers identify and treat crop diseases early.",
      image: "/assets/projects/project-3.jpg",
      url: "https://github.com/Adesanya221/Maize-Leaf-disease-detection-model-using-AI",
      technologies: ["Python", "TensorFlow", "OpenCV", "Streamlit"],
      year: 2024
    },
    {
      id: 5,
      title: "Diet Prep",
      description: "Meal-planning web app (MERN stack), React frontend with a Node.js/Express API and MongoDB.",
      image: "/assets/projects/project-3.jpg",
      url: "https://github.com/Adesanya221/Dietprep",
      technologies: ["React", "Node.js", "Express", "MongoDB"]
    },
    {
      id: 6,
      title: "Ayoglow",
      description: "E-commerce website built for a client, with product listings and checkout.",
      image: "/assets/projects/project-1.jpg",
      url: "https://github.com/Adesanya221/ayoglow-web-starter",
      technologies: ["React", "TypeScript", "Tailwind CSS"]
    },
    {
      id: 7,
      title: "CITIZEN APP",
      description: "A web application that gives live updates of the current situation in the country, with real-time data and interactive maps.",
      image: "/assets/projects/project-2.jpg",
      url: "https://citizenapp-1acc6.web.app",
      technologies: ["React", "Node.js", "Firebase"]
    },
    {
      id: 8,
      title: "Crypto Dashboard",
      description: "An interactive cryptocurrency dashboard with real-time price tracking, charts, and portfolio management features.",
      image: "/assets/projects/project-3.jpg",
      url: "https://crypto-frontend-5bd9a.web.app",
      technologies: ["React", "TypeScript", "Firebase", "Chart.js"]
    },
    {
      id: 9,
      title: "Ogun Weather App",
      description: "A weather app that gives live updates of the current weather in Ogun State, with real-time data and interactive maps.",
      image: "/assets/projects/project-1.jpg",
      url: "http://ogun-weather-7f4b0.web.app",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Chart.js"]
    },
    {
      id: 10,
      title: "Snake Game",
      description: "A simple snake game built with Vite, Tailwind CSS, and React.",
      image: "/assets/projects/project-2.jpg",
      url: "https://snakegame-8329b.web.app",
      technologies: ["React", "Tailwind CSS", "Vite"]
    }
  ];

  // Selected Work, Snellenberg style: the 4 newest projects as large rows.
  // `url` is the primary link; linkLabel says whether it opens a live site or code.
  const featuredProjects = [
    {
      ...projects[0],
      role: "Design and Development",
      yearLabel: "2026",
      outcome: "News platform I built and run, with Trend Room discussion, Events, Listen Now audio, and a newsletter.",
      linkLabel: "View live site"
    },
    {
      ...projects[1],
      role: "Design and Development",
      yearLabel: "2026",
      outcome: "Car marketplace for buying and selling verified cars in Nigeria.",
      linkLabel: "View live site"
    },
    {
      ...projects[2],
      role: "Founder and Development",
      yearLabel: "2024 to present",
      outcome: "Virtual tech training platform I founded, teaching 100+ trainees.",
      linkLabel: "View code"
    },
    {
      ...projects[3],
      role: "AI and Development",
      yearLabel: "2024",
      outcome: "AI model that detects maize disease, tested with 80 farmers on 80 hectares in Isiwo, Ijebu Ode.",
      linkLabel: "View code"
    }
  ];

  // Skills, straight from Fisayo's CV (Dec 2026, CV v3).
  // Levels are self-assessed; adjust them if any feel off.
  const skillsData = [
    {
      name: "React",
      level: 90,
      color: "#61DAFB",
      icon: "/assets/logos/react-logo.svg",
      description: "Building modern, responsive user interfaces, the core of most of my shipped projects",
      experience: "3+ years",
      projects: 12
    },
    {
      name: "JavaScript",
      level: 88,
      color: "#F7DF1E",
      icon: "/assets/logos/javascript-logo.svg",
      description: "Building interactive web applications with vanilla JavaScript and modern ES6+",
      experience: "4+ years",
      projects: 15
    },
    {
      name: "Next.js",
      level: 85,
      color: "#FFFFFF",
      icon: "/placeholder.svg",
      description: "Full-stack apps with Next.js, including ApplyLoop, a multi-vendor marketplace",
      experience: "2+ years",
      projects: 6
    },
    {
      name: "TypeScript",
      level: 85,
      color: "#3178C6",
      icon: "/assets/logos/typescript-logo.svg",
      description: "Developing type-safe applications with enhanced developer experience",
      experience: "2+ years",
      projects: 8
    },
    {
      name: "WordPress",
      level: 85,
      color: "#21759B",
      icon: "/placeholder.svg",
      description: "Themes, plugins, Elementor and WooCommerce, including the NGX Banks Stock Ticker plugin",
      experience: "2+ years",
      projects: 8
    },
    {
      name: "HTML/CSS",
      level: 92,
      color: "#E34F26",
      icon: "/assets/logos/html-logo.svg",
      description: "Creating semantic, accessible, and responsive layouts",
      experience: "4+ years",
      projects: 20
    },
    {
      name: "Tailwind CSS",
      level: 80,
      color: "#06B6D4",
      icon: "/assets/logos/tailwind-logo.svg",
      description: "Crafting beautiful, responsive designs with utility-first CSS",
      experience: "2+ years",
      projects: 10
    },
    {
      name: "Node.js",
      level: 75,
      color: "#339933",
      icon: "/assets/logos/nodejs-logo.svg",
      description: "Creating server-side applications and RESTful APIs with Express",
      experience: "2+ years",
      projects: 6
    },
    {
      name: "Python",
      level: 75,
      color: "#3776AB",
      icon: "/placeholder.svg",
      description: "AI and automation, maize disease detection with TensorFlow/OpenCV, and the Naija Torch news pipeline",
      experience: "2+ years",
      projects: 4
    },
    {
      name: "Supabase",
      level: 75,
      color: "#3ECF8E",
      icon: "/placeholder.svg",
      description: "Databases, auth and storage for production apps like Naija Torch and Shake Autos",
      experience: "1+ year",
      projects: 4
    },
    {
      name: "MongoDB",
      level: 70,
      color: "#47A248",
      icon: "/placeholder.svg",
      description: "NoSQL data modelling for MERN apps such as Diet Prep",
      experience: "2+ years",
      projects: 3
    },
    {
      name: "Git & GitHub",
      level: 85,
      color: "#F05033",
      icon: "/placeholder.svg",
      description: "Version control, branches and pull requests across all my projects",
      experience: "4+ years",
      projects: 20
    },
    {
      name: "PHP",
      level: 70,
      color: "#777BB4",
      icon: "/placeholder.svg",
      description: "WordPress plugin and theme development in PHP",
      experience: "2+ years",
      projects: 4
    },
    {
      name: "SQL / T-SQL",
      level: 65,
      color: "#336791",
      icon: "/placeholder.svg",
      description: "Designing databases and writing queries for web applications",
      experience: "2+ years",
      projects: 3
    },
    {
      name: "SEO & AI Automation",
      level: 75,
      color: "#FF6B35",
      icon: "/placeholder.svg",
      description: "SEO, AI workflows and automation, including the automated Naija Torch news pipeline",
      experience: "2+ years",
      projects: 5
    }
  ];

  // Add these functions to your component
  const nextSkill = () => {
    setActiveSkillIndex((prev) => (prev + 1) % skillsData.length);
  };

  const prevSkill = () => {
    setActiveSkillIndex((prev) => (prev - 1 + skillsData.length) % skillsData.length);
  };

  // Add this effect for auto-rotation (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      nextSkill();
    }, 5000); // Change skill every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Add these helper functions to your component
  const generateChartPath = (points: number, level: number) => {
    let path = `M 0,${60 - (level * 0.6)}`;
    
    for (let i = 1; i < points; i++) {
      // Create a slightly random path that trends upward
      const x = (i / (points - 1)) * 300;
      const randomFactor = Math.sin(i * 0.5) * 15;
      const y = 60 - ((level - 20 + (i / points) * 20 + randomFactor) * 0.6);
      path += ` L ${x},${y}`;
    }
    
    return path;
  };

  const generateAreaPath = (points: number, level: number) => {
    // Start with the line path
    let path = generateChartPath(points, level);
    
    // Add the bottom part to close the shape
    path += ` L 300,60 L 0,60 Z`;
    
    return path;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: null, error: null });

    // Save a copy to Firestore first (best effort, the email is the delivery)
    try { await saveContactMessage(formData); } catch (error) { console.error("Error saving message: ", error); }

    // Then open the visitor's own email app with a pre-addressed message to Fisayo,
    // so the message actually reaches his inbox instead of sitting in a database.
    const subject = encodeURIComponent(formData.subject || `Portfolio enquiry from ${formData.name}`);
    const body = encodeURIComponent(`Hi Fisayo,\n\n${formData.message}\n\n, ${formData.name} (${formData.email})`);
    window.location.href = `mailto:adesanyafisayo112@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus({ loading: false, success: "Opening your email app, your message is addressed to adesanyafisayo112@gmail.com. Just press send.", error: null });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={`min-h-screen bg-[#121212] text-white main-content ${bgImageLoaded ? 'loaded' : ''}`}>
      {/* Navigation Menu */}
      <nav className="fixed top-0 left-0 w-full bg-[#1a1a1a] z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center gap-8">
          <div className="text-xl font-bold text-blue-400">OLUWAFISAYOMI ADESANYA</div>
          
          {/* Dynamic Clock and Exchange Rate */}
          <div className="hidden md:flex items-center space-x-4 shrink-0">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="font-mono whitespace-nowrap">{formattedTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <span className="font-mono whitespace-nowrap">
                {loading ? 'Loading...' : `₦${exchangeRate?.toLocaleString()}`}
              </span>
            </div>
          </div>
          
          <ul className="hidden md:flex space-x-6">
            {[
              { id: "home", label: "Home" },
              { id: "portfolio", label: "Portfolio" },

              { id: "about", label: "About" },

              { id: "resume", label: "Resume" },
                            { id: "roadmap", label: "Roadmap" },
              { id: "certifications", label: "Certifications" },
              { id: "contact", label: "Contact" }
            ].map(item => (
              <li key={item.id}>
                <button 
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-item relative py-2 px-1 transition-all duration-300 ${
                    activeSection === item.id ? "text-blue-400 active" : "text-white hover:text-blue-300"
                  }`}
                >
                  {item.label}
                  <span 
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-400 transform transition-transform duration-300 ${
                      activeSection === item.id ? "scale-x-100" : "scale-x-0 hover:scale-x-100"
                    } origin-left`}
                  ></span>
                  <span className="nav-glow absolute inset-0 bg-blue-400/0 rounded-md filter blur-md transition-opacity duration-300 pointer-events-none"></span>
                </button>
              </li>
            ))}
          </ul>
          
          <button 
            className="md:hidden p-2 rounded-md hover:bg-[#252525] transition-colors"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-blue-400" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu with Animation */}
      <div 
        className={`md:hidden fixed top-[calc(4rem+36px)] left-0 w-full bg-[#1a1a1a] z-40 transform transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <ul className="flex flex-col p-4">
          {[
            { id: "home", label: "Home" },
            { id: "portfolio", label: "Portfolio" },

            { id: "about", label: "About" },

            { id: "resume", label: "Resume" },
                        { id: "roadmap", label: "Roadmap" },
            { id: "certifications", label: "Certifications" },
            { id: "contact", label: "Contact" }
          ].map((item, index) => (
            <li 
              key={item.id} 
              className="py-2 transform transition-all duration-300"
              style={{ 
                opacity: mobileMenuOpen ? 1 : 0,
                transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
                transitionDelay: `${index * 75}ms`
              }}
            >
              <button 
                onClick={() => handleMobileNavigation(item.id)}
                className={`mobile-nav-item relative w-full text-left px-4 py-3 transition-all duration-300 ${
                  activeSection === item.id ? "text-blue-400 bg-[#252525]" : "text-white"
                } rounded-md hover:bg-[#252525]/50`}
              >
                <span className="relative z-10 flex items-center">
                  {getNavIcon(item.id)}
                  <span className="ml-3">{item.label}</span>
                </span>
                <span 
                  className={`absolute left-0 top-0 h-full bg-blue-500/10 rounded-md transition-all duration-300 ${
                    activeSection === item.id ? "w-full" : "w-0"
                  }`}
                ></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Clock and Exchange Rate (visible only on mobile) */}
      <div className="md:hidden fixed top-16 left-0 w-full bg-[#252525] z-40 px-6 py-3 flex justify-between">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-blue-400" />
          <span className="font-mono text-sm">{formattedTime}</span>
        </div>
        <div className="flex items-center space-x-2">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="font-mono text-sm">
            {loading ? 'Loading...' : `₦${exchangeRate?.toLocaleString()}`}
          </span>
        </div>
      </div>

      {/* Hero Section with Background Image */}
      <section id="home" className="min-h-screen relative flex items-center pt-24 md:pt-16 px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] to-[#1e293b] z-0"></div>
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img 
            src="/assets/background/background1.jpg" 
            alt="Background" 
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${bgImageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={handleBgImageLoad}
            onError={() => console.log("Background image failed to load")}
          />
        </div>
        
        {/* Content (on top of background) */}
        <div className="max-w-6xl mx-auto w-full relative z-20">
          <h2 className="text-sm md:text-base text-gray-300 mb-2 hero-anim">Hello,</h2>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 hero-anim">
            I'm <span className="text-blue-400">OLUWAFISAYOMI ADESANYA.</span>
          </h1>
          {/* Availability badges */}
          <div className="flex flex-wrap gap-3 mb-6 hero-anim">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Based in Lagos, Nigeria
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/15 px-4 py-1.5 text-sm text-blue-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Available for freelance projects
            </span>
          </div>
          <p className="text-gray-200 text-xl md:text-2xl max-w-2xl mb-4 hero-anim leading-snug">
            Full stack developer building live websites, web apps, and online stores for businesses, founders, and creators.
          </p>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mb-8 hero-anim">
            Founder of Ignis Tech and Naija Torch. React, Next.js, WordPress, Python, and Supabase.
          </p>
          <div className="flex flex-wrap items-center gap-4 hero-anim animation-delay-300">
            <a href="#portfolio"
               onClick={(e) => {
                 e.preventDefault();
                 scrollToSection("portfolio");
               }}
               className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors inline-flex items-center group">
              View Work
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a href="#contact"
               onClick={(e) => {
                 e.preventDefault();
                 scrollToSection("contact");
               }}
               className="border border-blue-500/60 bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-white px-6 py-3 rounded-md transition-colors inline-flex items-center">
              Hire Me
            </a>
          </div>
          <p className="text-gray-400 mt-6 hero-anim animation-delay-500">
            Prefer email directly?{" "}
            <a href="mailto:adesanyafisayo112@gmail.com" className="text-blue-400 hover:underline">adesanyafisayo112@gmail.com</a>
          </p>
        </div>
      </section>

      {/* Live Exchange Rate Card */}
      <section className="py-8 px-6 reveal">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#252525] p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <DollarSign className="w-6 h-6 mr-2 text-green-400" />
              Live Exchange Rate
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1a1a1a] p-4 rounded-lg">
                <p className="text-gray-400 mb-1">USD to NGN</p>
                <p className="text-3xl font-bold font-mono">
                  {loading ? 'Loading...' : `₦${exchangeRate?.toLocaleString()}`}
                </p>
                <p className="text-xs text-gray-500 mt-2">Last updated: {time.toLocaleTimeString()}</p>
              </div>
              
              <div className="bg-[#1a1a1a] p-4 rounded-lg">
                <p className="text-gray-400 mb-1">NGN to USD</p>
                <p className="text-3xl font-bold font-mono">
                  {loading ? 'Loading...' : `$${(1/exchangeRate!).toFixed(6)}`}
                </p>
                <p className="text-xs text-gray-500 mt-2">Per Naira</p>
              </div>
              
              <div className="bg-[#1a1a1a] p-4 rounded-lg">
                <p className="text-gray-400 mb-1">Current Time</p>
                <p className="text-3xl font-bold font-mono">{formattedTime}</p>
                <p className="text-xs text-gray-500 mt-2">{formattedDate}</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 mt-4">
              * Exchange rates are updated hourly. Rates shown are for informational purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-24 px-6 reveal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xs md:text-sm uppercase tracking-widest text-gray-400 mb-2">Services</h2>
            <h1 className="text-2xl md:text-4xl font-bold">What I Can Build For You.</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#1E1E1E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50">
              <h3 className="text-xl font-bold mb-3">Websites and web apps</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">Custom websites and web applications, designed and built end to end, then shipped live and supported in production.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">React</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">Next.js</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">TypeScript</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">Supabase</span>
              </div>
              <p className="text-gray-400 text-sm">Proof: Naija Torch, Shake Autos</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#1E1E1E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50">
              <h3 className="text-xl font-bold mb-3">WordPress and online stores</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">WordPress sites and WooCommerce stores, from theme setup to products, payments, and checkout.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">WordPress</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">WooCommerce</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">Elementor</span>
              </div>
              <p className="text-gray-400 text-sm">Proof: Ayoglow</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#1E1E1E] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50">
              <h3 className="text-xl font-bold mb-3">AI and automation</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">AI features and automation that save time, from disease detection models to automated news pipelines.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">Python</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">TensorFlow</span>
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">SEO</span>
              </div>
              <p className="text-gray-400 text-sm">Proof: Maize Leaf Disease Detection, Naija Torch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-24 px-6 reveal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-xs md:text-sm uppercase tracking-widest text-gray-400 mb-2">Portfolio</h2>
            <h1 className="text-2xl md:text-4xl font-bold">Selected Work.</h1>
            <p className="text-gray-300 mt-3 md:mt-4 text-sm md:text-base">Four projects, newest first. Every one is live or open source, click through and see for yourself.</p>
          </div>

          {/* Selected Work, Snellenberg style: large alternating rows */}
          <div className="mb-14 md:mb-20">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center mb-12 md:mb-16 last:mb-0 reveal">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block overflow-hidden rounded-2xl border border-white/10 ${index % 2 === 1 ? "md:order-2" : ""}`}
                  aria-label={`View ${project.title}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
                    <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/20 blur-md transition-all duration-700 group-hover:left-[120%]" />
                  </div>
                </a>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-400">{project.role}</span>
                    <span className="text-sm text-gray-400">{project.yearLabel}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.outcome}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">{tech}</span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-medium text-blue-400 hover:text-blue-300"
                  >
                    <span>{project.linkLabel}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center">More Projects</h3>

          {/* Uniform project catalogue, every card the same size, newest first */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAllProjects ? projects.slice(4) : projects.slice(4, 7)).map((project) => (
              <div key={project.id} className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E1E] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col"
                  aria-label={`View ${project.title} project`}
                >
                  {/* Image with glazing effect, frosted-glass title panel + light sweep on hover, VHL-gallery style zoom */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Soft gloss across the image */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/20" />
                    {/* Sheet of glass sliding across on hover */}
                    <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/20 blur-md transition-all duration-700 group-hover:left-[120%]" />
                    {/* Frosted-glass title panel */}
                    <div className="absolute inset-x-0 bottom-0 border-t border-white/25 bg-black/45 px-5 py-4 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-bold text-white">{project.title}</h3>
                        {project.year && (
                          <span className="shrink-0 rounded-full border border-white/30 bg-black/30 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">{project.year}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Card body, fixed layout so every card lines up */}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">{project.description}</p>
                    <div className="mt-auto">
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span key={index} className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400">{tech}</span>
                        ))}
                      </div>
                      <div className="flex items-center font-medium text-blue-400">
                        <span>View Project</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* See more / Show less */}
          {projects.slice(4).length > 3 && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="rounded-full border border-blue-500/50 bg-blue-500/10 px-8 py-3 font-medium text-blue-400 transition-colors hover:bg-blue-500 hover:text-white"
                aria-expanded={showAllProjects}
              >
                {showAllProjects ? "Show Less" : `See More Projects (${projects.slice(4).length - 3} more)`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-24 px-6 bg-[#1a1a1a] reveal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-sm md:text-base text-gray-400 mb-2">About</h2>
            <h1 className="text-2xl md:text-4xl font-bold">Just a little introduction...</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="md:col-span-1">
              <div className="relative">
                <img 
                  src="/assets/profile/main.jpg" 
                  alt="OLUWAFISAYOMI ADESANYA" 
                  className="w-full h-auto rounded-xl"
                />
                <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-blue-500 text-white px-3 md:px-6 py-1 md:py-2 rounded-lg text-sm md:text-base">
                  Full-Stack Developer
                </div>
              </div>
            </div>
            
            <div className="md:col-span-1 space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Profile</h3>
                <p className="text-sm md:text-base text-gray-300 mb-4">Full-stack web developer and technology lead with a BSc in Computer Science (Second Class Upper, CGPA 3.64/5.0). Founder of Ignis Tech, where I teach 100+ virtual trainees, and Founder & Developer of Naija Torch, a Nigerian digital news platform I built and run. I ship production web applications in React, Next.js, Node.js/Express and WordPress, from multi-vendor e-commerce to a news automation pipeline, and I support them in production.</p>
                <ul className="space-y-2 text-sm md:text-base">
                  <li><strong>Fullname:</strong> ADESANYA OLUWAFISAYOMI IGNATIUS</li>
                  <li><strong>Job:</strong> Full-Stack Developer</li>
                  <li><strong>Email:</strong> Adesanyafisayo112@gmail.com</li>
                  <li><strong>Location:</strong> Lagos, Nigeria, available for remote work worldwide</li>
                </ul>
              </div>
              
              {/* Skills Carousel */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Skills</h3>
                
                <div className="skills-carousel-container relative">
                  {/* Navigation Arrows */}
                  <button 
                    onClick={prevSkill}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#252525] p-2 rounded-full hover:bg-blue-500 transition-colors"
                    aria-label="Previous skill"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <button 
                    onClick={nextSkill}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#252525] p-2 rounded-full hover:bg-blue-500 transition-colors"
                    aria-label="Next skill"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  
                  {/* Skills Carousel */}
                  <div 
                    ref={skillsCarouselRef}
                    className="skills-carousel overflow-hidden rounded-xl bg-[#1E1E1E] p-4 md:p-6"
                  >
                    <div 
                      className="skills-track flex transition-transform duration-500 ease-out"
                      style={{ transform: `translateX(-${activeSkillIndex * 100}%)` }}
                    >
                      {skillsData.map((skill, index) => (
                        <div key={index} className="skill-card w-full flex-shrink-0 flex flex-col">
                          <div className="flex items-center justify-between mb-3 md:mb-4">
                            <div className="flex items-center">
                              <div 
                                className="w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center mr-2 md:mr-3"
                                style={{ backgroundColor: `${skill.color}20` }}
                              >
                                <img 
                                  src={skill.icon} 
                                  alt={`${skill.name} logo`} 
                                  className="w-5 h-5 md:w-8 md:h-8 object-contain" 
                                  onError={(e) => {
                                    // Fallback if image fails to load
                                    e.currentTarget.src = "/placeholder.svg";
                                  }}
                                />
                              </div>
                              <h4 className="text-base md:text-xl font-bold">{skill.name}</h4>
                            </div>
                            <div className="text-lg md:text-2xl font-bold" style={{ color: skill.color }}>{skill.level}%</div>
                          </div>
                          
                          {/* Skill Graph */}
                          <div className="skill-graph mb-3 md:mb-4">
                            <div className="w-full bg-gray-700 rounded-full h-2 mb-3 md:mb-6">
                              <div 
                                className="h-2 rounded-full transition-all duration-1000 ease-out"
                                style={{ 
                                  width: `${skill.level}%`, 
                                  backgroundColor: skill.color,
                                  '--skill-level': `${skill.level}%`
                                } as React.CSSProperties}
                              ></div>
                            </div>
                            
                            {/* Skill Metrics */}
                            <div className="grid grid-cols-2 gap-2 md:gap-4 mb-3 md:mb-4">
                              <div className="bg-[#252525] p-2 md:p-3 rounded-lg">
                                <div className="text-gray-400 text-xs md:text-sm">Experience</div>
                                <div className="text-sm md:text-lg font-medium">{skill.experience}</div>
                              </div>
                              <div className="bg-[#252525] p-2 md:p-3 rounded-lg">
                                <div className="text-gray-400 text-xs md:text-sm">Projects</div>
                                <div className="text-sm md:text-lg font-medium">{skill.projects}</div>
                              </div>
                            </div>
                            
                            <p className="text-xs md:text-base text-gray-300">{skill.description}</p>
                          </div>
                          
                          {/* Skill Timeline (resembles crypto chart) */}
                          <div className="skill-timeline mt-auto h-12 md:h-16 relative">
                            <svg className="w-full h-full" viewBox="0 0 300 60">
                              <defs>
                                <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                  <stop offset="0%" stopColor={skill.color} stopOpacity="0.5" />
                                  <stop offset="100%" stopColor={skill.color} stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              
                              {/* Generate a random-looking chart path */}
                              <path 
                                d={generateChartPath(60, skill.level)}
                                fill="none"
                                stroke={skill.color}
                                strokeWidth="2"
                              />
                              
                              {/* Area under the chart */}
                              <path 
                                d={generateAreaPath(60, skill.level)}
                                fill={`url(#gradient-${index})`}
                              />
                            </svg>
                            
                            {/* Time indicators */}
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              <span>1y ago</span>
                              <span>6m ago</span>
                              <span>Now</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Skill Indicators */}
                  <div className="flex justify-center mt-4 space-x-2">
                    {skillsData.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveSkillIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeSkillIndex 
                            ? 'bg-blue-500 w-6' 
                            : 'bg-gray-600 hover:bg-gray-500'
                        }`}
                        aria-label={`Go to skill ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex space-x-4">
                <a href="#contact" 
                   onClick={(e) => {
                     e.preventDefault();
                     scrollToSection("contact");
                   }}
                   className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors">
                  Hire Me
                </a>
                <a
                  className={`flex items-center gap-2 bg-gray-800 text-white py-2 px-4 rounded-lg font-semibold tracking-wider transition-all ${
                    isDownloading ? 'opacity-70 pointer-events-none' : 'hover:bg-gray-700'
                  }`}
                  href="/assets/profile/CV.pdf"
                  download="ADESANYA_IGNATIUS_CV.pdf"
                  onClick={handleDownload}
                  onError={handleDownloadError}
                >
                  {isDownloading ? (
                    <>
                      Downloading...
                      <div className="download-spinner ml-2"></div>
                    </>
                  ) : (
                    <>
                      Download CV
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </>
                  )}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume / Experience Section, from Fisayo's CV (Dec 2026, CV v3) */}
      <section id="resume" className="py-20 md:py-24 px-6 reveal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-sm md:text-base text-gray-400 mb-2">Resume</h2>
            <h1 className="text-2xl md:text-4xl font-bold">Experience & Education</h1>
            <p className="text-gray-300 mt-3 md:mt-4 text-sm md:text-base">What I have built and where I have worked, full CV available to download above.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-[#252525] p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Work Experience</h3>
              <ul className="space-y-4 text-sm md:text-base text-gray-300">
                <li><strong className="text-white">Founder & Developer, Naija Torch</strong><br />Aug 2026  to  Present · Built and run a Nigerian digital news platform, including an automated Python news pipeline.</li>
                <li><strong className="text-white">Founder, Ignis Tech</strong><br />2024  to  Present · Virtual tech training business, teaching 100+ trainees web development, WordPress, e-commerce, AI & automation.</li>
                <li><strong className="text-white">IT Solutions Specialist, Euriun Technologies</strong><br />2026  to  Oct 2026 · IT solutions and day-to-day technical support for business clients.</li>
                <li><strong className="text-white">IT Intern (NYSC), LASUSTECH</strong><br />Jun 2025  to  Jul 2026 · IT support during national service; two NYSC awards (Community Development Service and Platoon President).</li>
                <li><strong className="text-white">Software Developer (Contract), Gremay Publishers</strong><br />Jan  to  Feb 2025 · Built software solutions for a publishing client.</li>
              </ul>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="bg-[#252525] p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">Education</h3>
                <p className="text-sm md:text-base text-gray-300"><strong className="text-white">BSc Computer Science, Olabisi Onabanjo University</strong><br />2021  to  2024 · Second Class (Honours), Upper Division, CGPA 3.64/5.0. Final-year project: Python AI model for maize disease detection, tested with 80 farmers across 80 hectares in Isiwo, Ijebu-Ode.</p>
              </div>
              <div className="bg-[#252525] p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">Certifications</h3>
                <ul className="space-y-2 text-sm md:text-base text-gray-300">
                  <li>IBM Front-End Developer Professional Certificate</li>
                  <li>Full-Stack Web Development Bootcamp, Udemy (2025)</li>
                </ul>
                <p className="text-sm text-gray-400 mt-4">Languages: English (Fluent) · Yoruba (Native)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-24 px-6 reveal">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-xs md:text-sm uppercase tracking-widest text-gray-400 mb-6">How I Work</h2>
          <p className="text-2xl md:text-4xl font-bold leading-snug">
            Ship real products. <span className="text-blue-400">Build for real users.</span> Teach what I learn. Quality first, no shortcuts.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">100+</p>
              <p className="text-gray-400 mt-1 text-sm">virtual trainees taught at Ignis Tech</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">80</p>
              <p className="text-gray-400 mt-1 text-sm">farmers tested the maize model on 80 hectares in Isiwo, Ijebu Ode</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">10 projects</p>
              <p className="text-gray-400 mt-1 text-sm">designed, built, and shipped live</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-24 px-6 bg-[#1a1a1a] reveal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-sm md:text-base text-gray-400 mb-2">Contact</h2>
            <h1 className="text-2xl md:text-4xl font-bold">I'd Love To Hear From You.</h1>
            <p className="text-gray-300 mt-3 md:mt-4 text-sm md:text-base">Let's connect! Feel free to reach out with any inquiries.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="md:col-span-2 bg-[#252525] p-5 md:p-8 rounded-xl">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs md:text-sm font-medium text-gray-400 mb-1">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#333] border-0 rounded-md p-2 md:p-3 text-sm md:text-base text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs md:text-sm font-medium text-gray-400 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#333] border-0 rounded-md p-2 md:p-3 text-sm md:text-base text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-xs md:text-sm font-medium text-gray-400 mb-1">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-[#333] border-0 rounded-md p-2 md:p-3 text-sm md:text-base text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="Subject"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs md:text-sm font-medium text-gray-400 mb-1">Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-[#333] border-0 rounded-md p-2 md:p-3 text-sm md:text-base text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus.loading}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-md transition-colors w-full text-sm md:text-base"
                >
                  {formStatus.loading ? 'Sending...' : 'Send Message'}
                </button>
                {formStatus.success && (
                  <p className="text-green-400 text-sm md:text-base" role="status">{formStatus.success}</p>
                )}
                {formStatus.error && (
                  <p className="text-red-400 text-sm md:text-base" role="alert">{formStatus.error}</p>
                )}
                <p className="text-gray-400 text-sm">
                  Prefer email directly? Write to me at{" "}
                  <a href="mailto:adesanyafisayo112@gmail.com" className="text-blue-400 hover:underline">adesanyafisayo112@gmail.com</a>
                </p>
              </form>
            </div>
            
            <div className="space-y-4 md:space-y-8">
              <div className="bg-[#252525] p-4 md:p-6 rounded-xl">
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Where to find me</h3>
                <div className="flex items-center text-gray-300 text-sm md:text-base">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-blue-400 mr-2" />
                  <p>Lagos, Nigeria</p>
                </div>
              </div>
              
              <div className="bg-[#252525] p-4 md:p-6 rounded-xl">
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Email Me At</h3>
                <div className="flex items-center text-gray-300 text-sm md:text-base">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-blue-400 mr-2" />
                  <p className="break-all">adesanyafisayo112@gmail.com</p>
                </div>
              </div>
              
              <div className="bg-[#252525] p-4 md:p-6 rounded-xl">
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Call Me At</h3>
                <div className="flex items-center text-gray-300 text-sm md:text-base">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-blue-400 mr-2" />
                  <p>Mobile: (+234) 8138784682</p>
                </div>
              </div>
              
              <div className="bg-[#252525] p-4 md:p-6 rounded-xl">
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Chat on WhatsApp</h3>
                <div className="flex items-center text-gray-300 text-sm md:text-base">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-blue-400 mr-2" />
                  <a href="https://wa.me/2348138784682" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">+234 813 878 4682</a>
                </div>
              </div>
              
              <div className="flex space-x-3 md:space-x-4">
                <a href="https://github.com/Adesanya221" target="_blank" rel="noopener noreferrer" 
                  className="p-3 md:p-4 bg-[#252525] rounded-full hover:bg-blue-500 transition-colors">
                  <Github className="w-5 h-5 md:w-6 md:h-6" />
                </a>
                <a href="https://www.linkedin.com/in/oluwafisayomi-adesanya-09452922b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer"
                  className="p-3 md:p-4 bg-[#252525] rounded-full hover:bg-blue-500 transition-colors">
                  <Linkedin className="w-5 h-5 md:w-6 md:h-6" />
                </a>
                <a href="mailto:adesanyafisayo112@gmail.com"
                  className="p-3 md:p-4 bg-[#252525] rounded-full hover:bg-blue-500 transition-colors">
                  <Mail className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-6 md:py-8 px-6 text-center text-gray-400 text-sm">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-3">
          <a href="mailto:adesanyafisayo112@gmail.com" className="text-blue-400 hover:underline">adesanyafisayo112@gmail.com</a>
          <a href="tel:+2348138784682" className="text-blue-400 hover:underline">+234 813 878 4682</a>
          <a href="https://wa.me/2348138784682" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">WhatsApp</a>
          <a href="https://github.com/Adesanya221" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">GitHub</a>
        </div>
        <p>© Copyright {new Date().getFullYear()} Oluwafisayomi Adesanya</p>
      </footer>
    </div>
  );
};

// Helper function to get icons for navigation items
const getNavIcon = (id: string) => {
  switch (id) {
    case 'home':
      return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>;
    case 'about':
      return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>;
    case 'resume':
      return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>;
    case 'portfolio':
      return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>;
    case 'contact':
      return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>;
    default:
      return null;
  }
};

export default Index;
