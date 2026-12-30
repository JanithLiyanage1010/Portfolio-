document.addEventListener("DOMContentLoaded", () => {
    populateData();
    initScrollSpy();
    initRevealAnimations();
});

function populateData() {
    // Populate Hero Text
    document.getElementById("hero-name").textContent = portfolioData.personal.name;
    document.getElementById("hero-title").textContent = portfolioData.personal.title;
    document.getElementById("hero-subtitle").textContent = portfolioData.personal.subtitle;

    // Populate About
    document.getElementById("about-text").textContent = portfolioData.personal.about;

    // Populate Skills
    const skillsContainer = document.getElementById("skills-container");
    for (const [category, skillsList] of Object.entries(portfolioData.skills)) {
        const catDiv = document.createElement("div");
        catDiv.className = "skill-category reveal";
        catDiv.innerHTML = `<h3>${category}</h3><div class="skills-grid">` + 
            skillsList.map(skill => `<span class="skill-tag">${skill}</span>`).join("") +
            `</div>`;
        skillsContainer.appendChild(catDiv);
    }

    // Populate Education
    const educationContainer = document.getElementById("education-timeline");
    portfolioData.education.forEach(edu => {
        const item = document.createElement("div");
        item.className = "timeline-item reveal";
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-year">${edu.year}</span>
                <h3>${edu.title}</h3>
                <h4>${edu.institution}</h4>
                <p>${edu.subjects}</p>
                <span class="status-badge">${edu.status}</span>
            </div>
        `;
        educationContainer.appendChild(item);
    });

    // Populate Experience
    const expContainer = document.getElementById("experience-timeline");
    portfolioData.experience.forEach(exp => {
        const item = document.createElement("div");
        item.className = "timeline-item reveal";
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-year">${exp.duration}</span>
                <h3>${exp.role}</h3>
                <h4>${exp.company}</h4>
                <p><strong>Responsibilities:</strong> ${exp.responsibilities}</p>
                <p><strong>Achievements:</strong> ${exp.achievements}</p>
                <div class="tech-tags">
                    ${exp.technologies.map(t => `<span>${t}</span>`).join("")}
                </div>
            </div>
        `;
        expContainer.appendChild(item);
    });

    // Populate Projects
    const projectsContainer = document.getElementById("projects-grid");
    if (projectsContainer && portfolioData.projects) {
        portfolioData.projects.forEach((proj, index) => {
            const isFeatured = index < 3 || proj.featured;
            const card = document.createElement("div");
            card.className = `project-card reveal ${isFeatured ? 'featured-card' : ''}`;
            
            const projectCategories = proj.categories ? proj.categories.join(",") : (proj.category || "");
            card.setAttribute("data-category", projectCategories);

            let typeBadgeClass = "badge-personal";
            if (proj.type === "Professional Work") {
                typeBadgeClass = "badge-pro";
            } else if (proj.type === "Portfolio Project") {
                typeBadgeClass = "badge-portfolio";
            }

            card.innerHTML = `
                <div class="project-image-wrapper">
                    <div class="project-image" style="background-image: url('${proj.image}')"></div>
                    <div class="project-image-overlay"></div>
                    <div class="project-badges">
                        ${isFeatured ? '<span class="badge badge-featured"><i class="fas fa-star"></i> Featured</span>' : ''}
                        <span class="badge ${typeBadgeClass}">${proj.type || 'Project'}</span>
                        <span class="badge badge-cat">${proj.category}</span>
                    </div>
                </div>
                <div class="project-info">
                    <h3>${proj.title}</h3>
                    <p>${proj.description}</p>
                    <div class="tech-tags">
                        ${proj.technologies.map(t => `<span>${t}</span>`).join("")}
                    </div>
                    <div class="project-links">
                        <a href="${proj.github}" class="btn-sm"><i class="fab fa-github"></i> Code</a>
                        <a href="${proj.demo}" class="btn-sm btn-primary"><i class="fas fa-external-link-alt"></i> View Project</a>
                    </div>
                </div>
            `;
            projectsContainer.appendChild(card);
        });

        initProjectFilters();
    }

    // Populate Services / What I do
    const servicesContainer = document.getElementById("services-grid");
    portfolioData.services.forEach(serv => {
        const card = document.createElement("div");
        card.className = "service-card reveal";
        card.innerHTML = `
            <i class="fas ${serv.icon} service-icon"></i>
            <h3>${serv.title}</h3>
            <p>${serv.description}</p>
        `;
        servicesContainer.appendChild(card);
    });

    // Populate Certifications
    const certContainer = document.getElementById("certs-grid");
    portfolioData.certificates.forEach(cert => {
        const card = document.createElement("div");
        card.className = "cert-card reveal";
        card.innerHTML = `
            <div class="cert-image" style="background-image: url('${cert.image}')"></div>
            <div class="cert-info">
                <h3>${cert.name}</h3>
                <p>${cert.issuer} - ${cert.date}</p>
                <p><small>ID: ${cert.credentialId}</small></p>
                <a href="${cert.link}" class="btn-sm">Verify <i class="fas fa-check-circle"></i></a>
            </div>
        `;
        certContainer.appendChild(card);
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar a");

    window.addEventListener("scroll", () => {
        let current = "";
        const scrollY = window.pageYOffset;
        
        // Navbar glass effect
        const navbar = document.querySelector(".navbar");
        if (scrollY > 100) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
        
        // Progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("myBar").style.width = scrolled + "%";
    });
}

function initRevealAnimations() {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardCategories = card.getAttribute("data-category") || "";
                if (filter === "all" || cardCategories.toLowerCase().includes(filter.toLowerCase())) {
                    card.style.display = "flex";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0) scale(1)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(15px) scale(0.96)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300);
                }
            });
        });
    });
}

