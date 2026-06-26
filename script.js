/**
 * Sriram M - Personal Portfolio Script
 * Highlights: Light/Dark Mode Controller, Typewriter Effect, Intersection Scroll Reveals,
 * Progress Bar Fill Animations, Dynamic Counter Indicators, Responsive menu toggle.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. Preloader Screen Fadeout
       ========================================================================== */
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.classList.add("fade-out");
            }, 600); // Small timeout to ensure visual loading completes smoothly
        });
        
        // Safety Fallback: Hide loader if window load event fired before this block
        if (document.readyState === "complete") {
            setTimeout(() => {
                loader.classList.add("fade-out");
            }, 600);
        }
    }

    /* ==========================================================================
       2. Light & Dark Theme Controller
       ========================================================================== */
    const themeToggleBtn = document.getElementById("theme-toggle");
    const body = document.body;
    
    // Check local storage for pre-saved theme choice
    const activeTheme = localStorage.getItem("portfolio-theme");
    
    if (activeTheme) {
        body.className = activeTheme;
    } else {
        // Default theme is dark
        body.className = "dark-theme";
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            if (body.classList.contains("dark-theme")) {
                body.classList.replace("dark-theme", "light-theme");
                localStorage.setItem("portfolio-theme", "light-theme");
            } else {
                body.classList.replace("light-theme", "dark-theme");
                localStorage.setItem("portfolio-theme", "dark-theme");
            }
        });
    }

    /* ==========================================================================
       3. Mobile Navigation Menu Toggle
       ========================================================================== */
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Close mobile drawer when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    /* ==========================================================================
       4. Sticky Header & Active Link Tracking
       ========================================================================== */
    const header = document.querySelector(".header");
    const sections = document.querySelectorAll("section");
    const scrollProgress = document.getElementById("scroll-progress");

    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;
        
        // Add scroll indicator line progress percentage
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledPercent = (scrollPosition / height) * 100;
        if (scrollProgress) {
            scrollProgress.style.width = `${scrolledPercent}%`;
        }

        // Add class to header when scrolled past threshold
        if (header) {
            if (scrollPosition > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

        // Active Navigation link updates based on section visibility
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // Offset accounts for navbar heights
            const sectionId = section.getAttribute("id");
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (correspondingLink) {
                    navLinks.forEach(link => link.classList.remove("active"));
                    correspondingLink.classList.add("active");
                }
            }
        });
    });

    /* ==========================================================================
       5. Dynamic Animated Typewriter Effect
       ========================================================================== */
    const typingSpan = document.querySelector(".typing-text");
    const rolesList = ["Java Developer", "Software Tester", "Full Stack Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTyping() {
        if (!typingSpan) return;

        const currentRole = rolesList[roleIndex];

        if (isDeleting) {
            // Delete characters
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Quicker deleting
        } else {
            // Write characters
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Handle transitions between typing and deleting states
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at complete word
            typingSpeed = 1500; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % rolesList.length;
            typingSpeed = 500; // Pause briefly before writing next word
        }

        setTimeout(handleTyping, typingSpeed);
    }

    // Trigger typing effect
    if (typingSpan) {
        setTimeout(handleTyping, 1000);
    }

    /* ==========================================================================
       6. Scroll Reveal Animations (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll(".reveal-element");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // Unobserve once revealed to save browser compute resources
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: "0px 0px -50px 0px" // Triggers slightly before element reaches bottom view
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       7. Skills Progress Fill Animation
       ========================================================================== */
    const progressSection = document.querySelector(".progress-skills");
    const progressBars = document.querySelectorAll(".skill-progress-bar");
    const progressPercentages = document.querySelectorAll(".skill-percent");
    let progressAnimated = false;

    function animateProgressBars() {
        progressBars.forEach((bar, index) => {
            const targetElement = progressPercentages[index];
            const targetVal = parseInt(targetElement.getAttribute("data-target"), 10);
            
            // Set styles for animated width transition
            bar.style.width = `${targetVal}%`;
            
            // Count numerical percentages from 0% up to targetVal
            let currentVal = 0;
            const duration = 1500; // Match CSS transitions
            const stepTime = Math.abs(Math.floor(duration / targetVal));
            
            const timer = setInterval(() => {
                currentVal++;
                targetElement.textContent = `${currentVal}%`;
                if (currentVal >= targetVal) {
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    if (progressSection) {
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !progressAnimated) {
                    animateProgressBars();
                    progressAnimated = true; // Avoid double triggering
                }
            });
        }, { threshold: 0.2 });

        progressObserver.observe(progressSection);
    }

    /* ==========================================================================
       8. Numerical Metric Counters (Intersection Observer)
       ========================================================================== */
    const statsContainer = document.querySelector(".stats-grid");
    const statCounters = document.querySelectorAll(".stat-num");
    let statsAnimated = false;

    function animateCounters() {
        statCounters.forEach(counter => {
            const targetVal = parseFloat(counter.getAttribute("data-val"));
            let currentVal = 0;
            const duration = 2000;
            
            // Adjust step ticks based on if counter value is float/int
            const isFloat = Number.isInteger(targetVal) === false;
            const totalSteps = 50;
            const increment = targetVal / totalSteps;
            const stepTime = duration / totalSteps;
            let currentStep = 0;

            const timer = setInterval(() => {
                currentStep++;
                currentVal += increment;
                
                if (isFloat) {
                    counter.textContent = currentVal.toFixed(1);
                } else {
                    counter.textContent = Math.floor(currentVal);
                }

                if (currentStep >= totalSteps) {
                    clearInterval(timer);
                    counter.textContent = targetVal; // Lock final integer
                }
            }, stepTime);
        });
    }

    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateCounters();
                    statsAnimated = true;
                }
            });
        }, { threshold: 0.2 });

        statsObserver.observe(statsContainer);
    }

    /* ==========================================================================
       9. Form Submission Feedback (Mock)
       ========================================================================== */
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent full page reload
            
            const submitBtn = contactForm.querySelector("#submit-btn");
            const originalBtnText = submitBtn.innerHTML;
            
            // Add visual loading state inside form button
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>`;
            
            // Collect Form data properties
            const formData = new FormData(contactForm);
            const senderName = formData.get("name");
            
            // Mock backend server upload delays
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Show customized confirmation response alerts
                formStatus.className = "form-status-message success";
                formStatus.textContent = `Thank you ${senderName}! Your message was successfully dispatched to Sriram.`;
                
                // Clear active fields
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = "none";
                }, 5000);
                
            }, 1500);
        });
    }

    /* ==========================================================================
       10. Back to Top Button Interaction
       ========================================================================== */
    const backToTopBtn = document.getElementById("back-to-top");

    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* ==========================================================================
       11. Resume Download Action Feedback
       ========================================================================== */
    const downloadCvBtn = document.getElementById("download-cv-btn");
    
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Creating a mock resume file download triggers
            const resumeContent = `==========================================================
SRIRAM M - SOFTWARE DEVELOPER / SOFTWARE QA TESTER
Email: sriram130205@gmail.com | Phone: 8680895658
LinkedIn: https://www.linkedin.com/in/sriram-m-5658m
==========================================================
EDUCATION:
B.Tech Information Technology | Sengunthar Engineering College
Minor in Full Stack Development | CGPA: 8.10/10

TECHNICAL SKILLS:
- Languages: Java, PHP, Python (Basic)
- Frontend: HTML5, CSS3, JavaScript
- Databases: MySQL
- Tools: Eclipse, VS Code, Git, GitHub
- Concepts: OOP, Exception Handling, Multithreading, Data Structures, SDLC

INTERNSHIP EXPERIENCE:
- Java Developer Intern (Gradtwin Services): Java, OOP, Collections, Exception Handling
- Full Stack Intern (The Developers Arena): Responsive design layouts, backend scripting
- Software Testing Intern (Airlight naveen alarms): Functional validation, Bug tracking

PROJECTS:
- Job Hiring Platform (Java, MySQL, HTML, CSS)
- Hospital Management System (Spring Boot, REST API, MySQL)
==========================================================`;

            const blob = new Blob([resumeContent], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            
            a.href = url;
            a.download = "Sriram_M_Resume.txt";
            document.body.appendChild(a);
            a.click();
            
            // Clean memory allocations
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            // Toast alert verification
            alert("Sriram M's resume text outline has been generated and downloaded successfully!");
        });
    }

    /* ==========================================================================
       12. Project Details Interactive Trigger Alert
       ========================================================================== */
    const detailTriggers = document.querySelectorAll(".details-trigger");
    
    detailTriggers.forEach(trigger => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            const projectType = trigger.getAttribute("data-project");
            
            let message = "";
            if (projectType === "job-hiring") {
                message = `Job Hiring Platform Details:\n\n- Role: Backend & Database Developer\n- Technology: Java Swing/Servlets, JDBC Connectors, MySQL database engine, HTML/CSS frontend templates.\n- Details: Designed a unified recruiter-applicant environment. Implemented relational data structures in SQL to query job postings, handle user credential encryption, and support searches across multiple criteria.`;
            } else if (projectType === "hospital-system") {
                message = `Hospital Management System Details:\n\n- Role: API Engineer & Spring Developer\n- Technology: Java 17, Spring Boot, RESTful Endpoints, JPA/Hibernate, MySQL.\n- Details: Designed data models for Patients, Doctors, and Bookings. Created custom REST APIs, validating resource structures using Hibernate validation constraints. Configured responsive layout integrations and appointment-saving protocols.`;
            }
            
            alert(message);
        });
    });
});
