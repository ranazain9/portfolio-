(function(){
    emailjs.init("SRATUoTWMDVFXQ6X6");  // Preserved Public Key
})();

document.addEventListener("DOMContentLoaded", function () {
    // -----------------------------------------------------------------
    // 1. DYNAMIC CYBER CUSTOM CURSOR & RING PHYSICS
    // -----------------------------------------------------------------
    const cursorDot = document.createElement("div");
    cursorDot.id = "custom-cursor";
    const cursorGlow = document.createElement("div");
    cursorGlow.id = "custom-cursor-glow";
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";
    });

    // Smooth physics loop for the outer glow ring
    function animateCursor() {
        // Linear interpolation (lerp) for smooth trailing delay
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        
        cursorGlow.style.left = glowX + "px";
        cursorGlow.style.top = glowY + "px";
        
        requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Expand & Morph cursor ring when hovering over interactive nodes
    const hoverables = document.querySelectorAll(
        "a, button, input, textarea, .filter-btn, .project-card, .btn-project-detail, .project-modal-close, .logo"
    );
    
    hoverables.forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursorDot.classList.add("hovered");
            cursorGlow.classList.add("hovered");
        });
        el.addEventListener("mouseleave", () => {
            cursorDot.classList.remove("hovered");
            cursorGlow.classList.remove("hovered");
        });
    });

    // -----------------------------------------------------------------
    // 2. MAGNETIC HOVER PHYSICS
    // -----------------------------------------------------------------
    const magneticElements = document.querySelectorAll(".btn-primary-glow, .btn-outline-glow, .logo, .footer-social-link");

    magneticElements.forEach(el => {
        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            // Calculate cursor offset relative to the center of the element
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Pull the element towards the cursor by 35% of the distance
            el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
            
            // Pull the outer glow ring inside the button to match
            cursorGlow.style.borderColor = "var(--accent-cyan)";
        });
        
        el.addEventListener("mouseleave", () => {
            el.style.transform = "translate(0px, 0px)";
        });
    });

    // -----------------------------------------------------------------
    // 3. HOLOGRAPHIC SCRAMBLE DECODER EFFECT
    // -----------------------------------------------------------------
    const scrambleElements = document.querySelectorAll(".logo-text, .section-title, .timeline-title, .badge-tag");

    function scrambleText(element) {
        const originalText = element.getAttribute("data-original") || element.textContent.trim();
        if (!element.getAttribute("data-original")) {
            element.setAttribute("data-original", originalText);
        }
        
        const chars = "$%?#*+={}-_[]0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let iteration = 0;
        clearInterval(element.scrambleInterval);

        element.scrambleInterval = setInterval(() => {
            element.textContent = originalText
                .split("")
                .map((char, index) => {
                    if (char === " ") return " ";
                    if (index < iteration) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");

            if (iteration >= originalText.length) {
                clearInterval(element.scrambleInterval);
                element.textContent = originalText;
            }
            iteration += 1 / 3;
        }, 30);
    }

    scrambleElements.forEach(el => {
        el.addEventListener("mouseenter", () => scrambleText(el));
    });

    // -----------------------------------------------------------------
    // 4. MOBILE NAVIGATION TOGGLE
    // -----------------------------------------------------------------
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.querySelector(".my_nav ul");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            const icon = navToggle.querySelector("i");
            if (icon) {
                if (navMenu.classList.contains("active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });

        // Close menu on nav link click (mobile)
        document.querySelectorAll(".my_nav a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                const icon = navToggle.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }

    // -----------------------------------------------------------------
    // 5. STICKY GLASS NAVBAR & SCROLL-TO-TOP ACTIVE LINK (SCROLLSPY)
    // -----------------------------------------------------------------
    const header = document.querySelector(".header");
    const sections = document.querySelectorAll("section, header, div.banner");
    const navLinks = document.querySelectorAll(".my_nav a");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // ScrollSpy Logic
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });

    // -----------------------------------------------------------------
    // 6. TYPEWRITER EFFECT
    // -----------------------------------------------------------------
    const typewriterElement = document.getElementById("typewriter");
    if (typewriterElement) {
        const roles = [
            "AI Engineer Intern",
            "GenAI Specialist",
            "Agentic Systems Orchestrator",
            "Computer Science Student"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 100;

        function type() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                delay = 50;
            } else {
                typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                delay = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                delay = 2000; // Pause at the end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 500; // Pause before typing next word
            }

            setTimeout(type, delay);
        }
        setTimeout(type, 1000);
    }

    // -----------------------------------------------------------------
    // 7. CLIENT-SIDE PROJECT FILTERING
    // -----------------------------------------------------------------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                    // Animation trigger
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // -----------------------------------------------------------------
    // 8. ANIMATING SKILLS PROGRESS BARS ON SCROLL
    // -----------------------------------------------------------------
    const skillBars = document.querySelectorAll(".skill-bar-fill");
    
    if ('IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const value = bar.getAttribute("data-value");
                    bar.style.width = value + "%";
                    skillsObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.1 });

        skillBars.forEach(bar => skillsObserver.observe(bar));
    } else {
        // Fallback for older browsers
        skillBars.forEach(bar => {
            const value = bar.getAttribute("data-value");
            bar.style.width = value + "%";
        });
    }

    // -----------------------------------------------------------------
    // 9. HERO CANVAS INTERACTIVE PARTICLES SYSTEM
    // -----------------------------------------------------------------
    const canvas = document.getElementById("hero-particles");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        let mouse = { x: null, y: null, radius: 100 };

        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            initParticles();
        }

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("mousemove", (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        window.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.6 - 0.3;
                this.speedY = Math.random() * 0.6 - 0.3;
                this.baseOpacity = Math.random() * 0.4 + 0.15;
                this.opacity = this.baseOpacity;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Border wrapping
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;

                // Mouse interaction
                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        this.opacity = 0.8;
                        // Light push away
                        let forceDirectionX = dx / distance;
                        let forceDirectionY = dy / distance;
                        let force = (mouse.radius - distance) / mouse.radius;
                        this.x -= forceDirectionX * force * 1.5;
                        this.y -= forceDirectionY * force * 1.5;
                    } else {
                        if (this.opacity > this.baseOpacity) {
                            this.opacity -= 0.02;
                        }
                    }
                } else {
                    if (this.opacity > this.baseOpacity) {
                        this.opacity -= 0.02;
                    }
                }
            }

            draw() {
                ctx.fillStyle = `rgba(0, 173, 181, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const count = Math.floor((canvas.width * canvas.height) / 9000);
            for (let i = 0; i < Math.min(count, 120); i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            let maxDistance = 110;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        let opacity = (1 - (distance / maxDistance)) * 0.12;
                        ctx.strokeStyle = `rgba(0, 173, 181, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            connectParticles();
            requestAnimationFrame(animate);
        }

        // Initialize particles
        resizeCanvas();
        animate();
    }

    // -----------------------------------------------------------------
    // 10. ADVANCED 3D PERSPECTIVE TILT & CURSOR GLARE EFFECT ON CARDS
    // -----------------------------------------------------------------
    const cards = document.querySelectorAll(".project-card");
    
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the card
            const y = e.clientY - rect.top;  // y coordinate inside the card
            
            // Calculate absolute percentages
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            
            // Set variables to drive radial background gradient
            card.style.setProperty("--mx", `${percentX}%`);
            card.style.setProperty("--my", `${percentY}%`);
            
            // Calculate tilt angle outputs (-10deg to 10deg)
            const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 10;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener("mouseleave", () => {
            // Smooth reset properties
            card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
            card.style.setProperty("--mx", "50%");
            card.style.setProperty("--my", "50%");
        });
    });

    // -----------------------------------------------------------------
    // 11. INTERACTIVE GLASS DETAILED MODAL SYSTEM (DATABASE MAPPING)
    // -----------------------------------------------------------------
    const projectDetailsDB = {
        aqi: {
            title: "Pearls AQI Predictor",
            category: "Machine Learning & MLOps",
            description: "A Lahore air-quality forecasting pipeline that predicts AQI and PM2.5 at 24, 48, and 72 hours, with automated data refresh and retraining.",
            image: "./project_Cards/aqi_card.svg",
            language: "Python",
            bullets: [
                "Used GitHub Actions and Hopsworks for hourly data ingestion and inference, plus daily retraining.",
                "Benchmarked models at three horizons; XGBoost’s published 24-hour test R² was 0.84.",
                "Built web and Streamlit dashboards and included SHAP feature explanations."
            ],
            github: "https://github.com/ranazain9/Pearls-AQI-Predictor"
        },
        navigator: {
            title: "AI Knowledge Navigator",
            category: "Agents & GenAI Orchestrator",
            description: "A highly complex, production-grade autonomous information crawler and task decomposition system designed to accelerate hackathon development. Orchestrates specialized multi-agent subroutines retrieving key data directly across StackOverflow, GitHub repositories, arXiv publications, and Kaggle datasets concurrently.",
            image: "./project_Cards/navigator_card.png",


            language: "Python",
            bullets: [
                "Configured multi-agent task structures using CrewAI for autonomous role assignments, scraping, and evaluation.",
                "Engineered RAG pipelines utilizing embeddings and direct semantic vector scoring to find relevant papers.",
                "Constructed high-end responsive dashboards via Streamlit to monitor team progress dynamically.",
                "Programmed automated code boilerplate compilers that output starter templates, speeding up prototyping workflows by 80%."
            ],
            github: "https://github.com/ranazain9/AI-Powered-Knowledge-Navigator-for-Hackathons-Research"
        },
        addiction: {
            title: "Digital Wellbeing AI Companion",
            category: "Reinforcement Learning & NLP",
            description: "An AI-powered digital wellness assistant that aims to reduce short-form video dopamine addiction loops. Instead of enforcing rigid blocks, it employs deep sentiment analysis and empathetic AI interventions to gently guide users toward mindful, screen-free activities.",
            image: "./project_Cards/addiction_card.png",


            language: "Python",
            bullets: [
                "Collaborated on reinforcement learning models designed to monitor behavior patterns and trigger soft-nudge agents.",
                "Authored stateful conversational pipelines delivering warm guidance and support in high-stress scrolling loops.",
                "Built digital health score cards inside a responsive client dashboard to display metrics dynamically.",
                "Configured attention-control parameters that prompt healthy, offline activities (e.g. CS50 puzzles, outdoor sports)."
            ],
            github: "https://github.com/ranazain9/AI-Powered-Anti-Short-Video-Addiction-Assistant"
        },
        blood: {
            title: "AI Blood Group Detection & smear classifier",
            category: "Deep Learning & Computer Vision",
            description: "An automated clinical diagnostic application combining image filtering pipelines with the advanced YOLOv8 object detection model. Classifies cellular agglutination patterns inside raw clinical smears to establish rapid blood group results, cutting standard laboratory processing times.",
            image: "./project_Cards/blood1.png",


            language: "Python",
            bullets: [
                "Trained customized deep YOLOv8 classification layers on high-resolution clinical smear microscopic slide snapshots.",
                "Configured custom OpenCV preprocessing matrices optimizing color balance, edge thresholds, and blood cells isolation.",
                "Engineered an end-to-end inference script feeding classifications directly to automated diagnostic reports.",
                "Designed a responsive dashboard for medical practitioners featuring model confidence ratings and visual overlays."
            ],
            github: "https://github.com/ranazain9/Blood-Group-Detection-By-Image-Processing"
        },
        ytbot: {
            title: "YouTube Transcript RAG chatbot",
            category: "Large Language Models & Vector DB",
            description: "A secure Retrieval-Augmented Generation chatbot allowing conversational interactions over video files. Extracting raw transcripts across multiple languages, it segments descriptions into dense vector embeddings stored inside high-speed indexing databases.",
            image: "./project_Cards/youtube_chatbot_card.png",


            language: "Python",
            bullets: [
                "Parsed long-form transcripts utilizing LangChain document chunking algorithms and recursive regex split boundaries.",
                "Engineered vector index architectures using local FAISS repositories and HuggingFace semantic models.",
                "Built localized query caches to speed up response rates and reduce API token overhead.",
                "Created resilient language fallback controllers to handle non-English video transcriptions securely."
            ],
            github: "https://github.com/ranazain9/Gen-AI/tree/main/youtube_chatbot"
        },
        emotion: {
            title: "EmotiChat Mood Bot",
            category: "Natural Language Processing (NLP)",
            description: "A smart NLP chatbot designed to gauge text emotion signals dynamically. It offers real-time emotional classifications, conversational responses, and playlists to improve user mental health.",
            image: "./project_Cards/emotichat_card.png",


            language: "Python",
            bullets: [
                "Trained sentiment model arrays detecting underlying anxiety, happiness, frustration, and sadness states.",
                "Configured third-party API hooks pulling customized songs and motivational quotes depending on diagnosed mood logs.",
                "Wrote clean asynchronous Flask/Python modules minimizing response lag during high-stress traffic spikes.",
                "Engineered a polished, dark-mode chatting interface featuring glassmorphic bubbles and typing bubbles."
            ],
            github: "https://github.com/ranazain9/EmotiChat-The-AI-Powered-Emotion-detector"
        }
    };

    const modalOverlay = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const detailButtons = document.querySelectorAll(".btn-project-detail");

    detailButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const projectId = btn.getAttribute("data-id");
            const data = projectDetailsDB[projectId];

            if (data && modalOverlay) {
                // Populate Modal Data
                document.getElementById("modal-img").src = data.image;


                document.getElementById("modal-stat-lang").innerText = data.language;
                document.getElementById("modal-title").innerText = data.title;
                document.getElementById("modal-category").innerText = data.category;
                document.getElementById("modal-desc").innerText = data.description;
                document.getElementById("modal-github-link").href = data.github;

                // Populate Bullets
                const bulletContainer = document.getElementById("modal-bullets");
                bulletContainer.innerHTML = "";
                data.bullets.forEach(bullet => {
                    const li = document.createElement("li");
                    li.innerText = bullet;
                    bulletContainer.appendChild(li);
                });

                // Show Modal
                modalOverlay.classList.add("active");
                document.body.style.overflow = "hidden"; // Disable background scrolling
            }
        });
    });

    if (modalClose && modalOverlay) {
        const closeModal = () => {
            modalOverlay.classList.remove("active");
            document.body.style.overflow = ""; // Re-enable scrolling
        };

        modalClose.addEventListener("click", closeModal);
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // -----------------------------------------------------------------
    // 12. PRESERVED & POLISHED EMAILJS CONTACT FORM SUBMIT HANDLER
    // -----------------------------------------------------------------
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status-toast");

    if (form && status) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            // Set sending visual feedback
            status.style.display = "block";
            status.className = "";
            status.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Sending message securely...";

            // Preserved exact Service ID and Template IDs
            emailjs.sendForm("service_8fccfhb", "template_wvk37ox", form)
                .then(() => {
                    // Success email thank you to user
                    return emailjs.sendForm("service_8fccfhb", "template_uyf8v5f", form);
                })
                .then(() => {
                    status.className = "success";
                    status.innerHTML = "<i class='fa-solid fa-circle-check'></i> Message sent successfully! I will reach back to you shortly.";
                    form.reset();

                    // Hide status after 6 seconds
                    setTimeout(() => {
                        status.style.display = "none";
                    }, 6000);
                })
                .catch((error) => {
                    status.className = "error";
                    status.innerHTML = "<i class='fa-solid fa-circle-xmark'></i> Failed to transmit message. Please contact r.zain20041@gmail.com directly.";
                    console.error("EmailJS Custom Form Transmit Error:", error);
                });
        });
    }
});
