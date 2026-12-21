
/* =================================
   SUDAKAR PORTFOLIO - JAVASCRIPT
================================= */

// 1. MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

        const isOpen = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a navigation link
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 2. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .hero-content, .hero-visual, " +
    ".about-container, .skill-card, .project-card, " +
    ".education-card, .certificate-card, .journey-item, .contact-container"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("show");
    });
}


// 3. ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});


// 4. CONTACT FORM (EmailJS)
const EMAILJS_CONFIG = {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
};

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let isSubmitting = false;

    const hasValidEmailJsConfig = () => (
        EMAILJS_CONFIG.publicKey &&
        EMAILJS_CONFIG.serviceId &&
        EMAILJS_CONFIG.templateId &&
        !EMAILJS_CONFIG.publicKey.startsWith("YOUR_") &&
        !EMAILJS_CONFIG.serviceId.startsWith("YOUR_") &&
        !EMAILJS_CONFIG.templateId.startsWith("YOUR_")
    );

    if (typeof emailjs !== "undefined" && hasValidEmailJsConfig()) {
        emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }

    const showFormStatus = (text, isError = false) => {
        formMessage.textContent = text;
        formMessage.style.color = isError ? "#dc2626" : "#15803d";
    };

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const nameInput = contactForm.elements["name"];
        const emailInput = contactForm.elements["email"];
        const subjectInput = contactForm.elements["subject"];
        const messageInput = contactForm.elements["message"];

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const subject = subjectInput ? subjectInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!name || !email || !subject || !message) {
            showFormStatus("Please fill in all required fields.", true);
            return;
        }

        if (!emailPattern.test(email)) {
            showFormStatus("Please enter a valid email address.", true);
            if (emailInput) emailInput.focus();
            return;
        }

        if (typeof emailjs === "undefined") {
            showFormStatus(
                "Email service could not be loaded. Please check your internet connection and try again.",
                true
            );
            return;
        }

        if (!hasValidEmailJsConfig()) {
            showFormStatus(
                "EmailJS is not configured yet. Please add your Public Key, Service ID, and Template ID in script.js.",
                true
            );
            return;
        }

        isSubmitting = true;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
        }
        formMessage.textContent = "";

        try {
            await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                from_name: name,
                from_email: email,
                reply_to: email,
                subject: subject,
                message: message,
                to_email: "psudakarpsudakar@gmail.com"
            });

            showFormStatus("Thank you! Your message has been sent successfully.");
            contactForm.reset();
        } catch (error) {
            console.error("EmailJS send failed:", error);
            showFormStatus(
                "Sorry, something went wrong while sending your message. Please try again later.",
                true
            );
        } finally {
            isSubmitting = false;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = defaultBtnHtml;
            }
        }
    });
}


// 5. SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId && targetId.length > 1) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});


// 6. CERTIFICATE PREVIEW MODAL
const certCards = document.querySelectorAll(".certificate-card");
const certModal = document.getElementById("cert-modal");
const certModalBackdrop = document.getElementById("cert-modal-backdrop");
const certModalClose = document.getElementById("cert-modal-close");
const certModalTitle = document.getElementById("cert-modal-title");
const certModalIssuer = document.getElementById("cert-modal-issuer");
const certModalDate = document.getElementById("cert-modal-date");
const certModalFrame = document.getElementById("cert-modal-frame");
const certModalStage = document.getElementById("cert-modal-stage");
const certModalBody = document.getElementById("cert-modal-body");
const certOpenTab = document.getElementById("cert-open-tab");
const certZoomIn = document.getElementById("cert-zoom-in");
const certZoomOut = document.getElementById("cert-zoom-out");
const certZoomReset = document.getElementById("cert-zoom-reset");
const certZoomLevel = document.getElementById("cert-zoom-level");

if (certModal && certModalFrame && certCards.length > 0) {
    let currentZoom = 1;
    let lastFocusedCard = null;

    const applyZoom = (zoom) => {
        currentZoom = Math.min(2.5, Math.max(0.75, Number(zoom.toFixed(2))));
        const pct = Math.round(currentZoom * 100);

        if (certModalStage) {
            certModalStage.style.width = `${pct}%`;
            certModalStage.style.height = `${pct}%`;
        }

        if (certZoomLevel) {
            certZoomLevel.textContent = `${pct}%`;
        }
    };

    const openCertModal = (card) => {
        const title = card.dataset.certTitle || "Certificate";
        const issuer = card.dataset.certIssuer || "";
        const date = card.dataset.certDate || "";
        const pdfUrl = card.dataset.certPdf || "";

        lastFocusedCard = card;

        if (certModalTitle) certModalTitle.textContent = title;
        if (certModalIssuer) certModalIssuer.textContent = issuer;
        if (certModalDate) certModalDate.textContent = date ? `Issued: ${date}` : "";
        if (certOpenTab) certOpenTab.href = pdfUrl;

        applyZoom(1);
        if (certModalBody) {
            certModalBody.scrollTop = 0;
            certModalBody.scrollLeft = 0;
        }

        certModalFrame.src = `${pdfUrl}#view=FitH`;
        certModal.classList.add("open");
        certModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (certModalClose) {
            certModalClose.focus();
        }
    };

    const closeCertModal = () => {
        certModal.classList.remove("open");
        certModal.setAttribute("aria-hidden", "true");
        certModalFrame.src = "";
        document.body.style.overflow = "";

        if (lastFocusedCard) {
            lastFocusedCard.focus();
            lastFocusedCard = null;
        }
    };

    certCards.forEach((card) => {
        card.addEventListener("click", () => {
            openCertModal(card);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openCertModal(card);
            }
        });
    });

    if (certModalClose) {
        certModalClose.addEventListener("click", closeCertModal);
    }

    if (certModalBackdrop) {
        certModalBackdrop.addEventListener("click", closeCertModal);
    }

    if (certZoomIn) {
        certZoomIn.addEventListener("click", () => applyZoom(currentZoom + 0.25));
    }

    if (certZoomOut) {
        certZoomOut.addEventListener("click", () => applyZoom(currentZoom - 0.25));
    }

    if (certZoomReset) {
        certZoomReset.addEventListener("click", () => applyZoom(1));
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && certModal.classList.contains("open")) {
            closeCertModal();
        }
    });
}


// 7. PROJECTS INTERACTIVE SELECTOR
const projectTabBtns = document.querySelectorAll(".project-tab-btn");
const projectCards = document.querySelectorAll(".projects-container.project-single-view .project-card");

if (projectTabBtns.length > 0 && projectCards.length > 0) {
    const selectProject = (targetId) => {
        projectTabBtns.forEach((btn) => {
            const isMatch = btn.dataset.projectTarget === targetId;
            btn.classList.toggle("active", isMatch);
            btn.setAttribute("aria-selected", isMatch ? "true" : "false");
        });

        projectCards.forEach((card) => {
            const isMatch = card.id === targetId;
            card.classList.toggle("active", isMatch);
            if (isMatch) {
                card.removeAttribute("hidden");
                card.classList.add("show");
            } else {
                card.setAttribute("hidden", "");
            }
        });
    };

    projectTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.projectTarget;
            if (targetId) {
                selectProject(targetId);
            }
        });
    });
}


// 8. CONSOLE MESSAGE
console.log("Sudakar's Portfolio Loaded Successfully!");
