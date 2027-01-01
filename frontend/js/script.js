document.addEventListener('DOMContentLoaded', () => {

    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.querySelector('.nav-links');

    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburgerBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Projects: SHOW/HIDE DETAILS toggle
    document.querySelectorAll('.details-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            const isHidden = target.hasAttribute('hidden');
            isHidden ? target.removeAttribute('hidden') : target.setAttribute('hidden', '');
            btn.textContent = isHidden ? 'HIDE DETAILS' : 'SHOW DETAILS';
        });
    });

    // Certifications: data + render
    const certifications = [
        { title: "AI Fluency: Framework & Foundations", desc: "Collaborate with AI systems effectively, efficiently, ethically, and safely.", date: "Aug 2026", link: "https://verify.skilljar.com/c/s775jht7tdyh" },
        { title: "Claude 101", desc: "Use Claude for everyday work tasks, understand core features, find paths to advanced topics.", date: "Aug 2026", link: "https://verify.skilljar.com/c/pfvq4i4ikxfj" },
        { title: "Introduction to Claude Cowork", desc: "Work alongside Claude on real files: task loop, plugins, skills, file/research workflows.", date: "Aug 2026", link: "#" },
        { title: "AI Capabilities and Limitations", desc: "An introductory course about how AI works.", date: "Aug 2026", link: "https://verify.skilljar.com/c/k82soun5vswv" },
        { title: "AI Fluency for Students", desc: "Develop AI Fluency skills that enhance learning, career planning, academic success.", date: "Aug 2026", link: "https://verify.skilljar.com/c/uapk3sb5muzv" },
        { title: "AI Fluency for Small Businesses", desc: "Develop AI fluency to increase impact and efficiency while staying true to mission and values.", date: "Aug 2026", link: "https://verify.skilljar.com/c/nck8ito752o6" },
        { title: "AI Fluency for Educators", desc: "For faculty, instructional designers, and leaders applying AI Fluency to teaching/strategy.", date: "Aug 2026", link: "https://verify.skilljar.com/c/dvycc278m6a5" },
        { title: "Teaching AI Fluency", desc: "Teach and assess AI Fluency in instructor-led settings.", date: "Aug 2026", link: "https://verify.skilljar.com/c/gm66iddi46sy" },
        { title: "AI Fluency for Nonprofits", desc: "Develop AI fluency to increase organizational impact while staying true to mission and values.", date: "Aug 2026", link: "https://verify.skilljar.com/c/68iwufty86rj" },
        { title: "AI Fluency for Builders", desc: "Develop AI fluency to own the full arc from problem to shipped solution, with more impact.", date: "Aug 2026", link: "https://verify.skilljar.com/c/3aea762orgab" },
        { title: "Claude Code 101", desc: "Use Claude Code effectively in your daily development workflow.", date: "Aug 2026", link: "https://verify.skilljar.com/c/83pofu9caxjh" },
        { title: "Claude Code in Action", desc: "Integrate Claude Code into your development workflow.", date: "Aug 2026", link: "https://verify.skilljar.com/c/6fup3umpyfns" },
        { title: "Claude Platform 101", desc: "Build on the Claude Developer Platform from the ground up.", date: "Aug 2026", link: "https://verify.skilljar.com/c/pgoheyk7qe4z" },
    ];

    const certGrid = document.getElementById('cert-grid');
    const toggleBtn = document.getElementById('cert-toggle-btn');

    const initialShow = 10;
    let expanded = false; // tracks whether we're showing all or just the first 10

    function renderCard(cert) {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.innerHTML = `
            <p class="cert-title">${cert.title}</p>
            <p class="cert-desc">${cert.desc}</p>
            <div class="cert-footer">
                <span class="cert-date">${cert.date}</span>
                <a href="${cert.link}" class="cert-verify" target="_blank" rel="noopener">Verify ↗</a>
            </div>
        `;
        return card;
    }

    function renderCerts() {
        certGrid.innerHTML = ''; // clear grid before re-rendering

        const certsToShow = expanded ? certifications : certifications.slice(0, initialShow);
        certsToShow.forEach(cert => certGrid.appendChild(renderCard(cert)));

        const remaining = certifications.length - initialShow;

        if (remaining <= 0) {
            toggleBtn.style.display = 'none'; // hide button if 10 or fewer certs total
        } else {
            toggleBtn.textContent = expanded ? 'Show less' : `Show ${remaining} more`;
        }
    }

    toggleBtn.addEventListener('click', () => {
        expanded = !expanded;
        renderCerts();
    });

    renderCerts(); // initial render on page load

    // Axiomat AI widget
    const axiomatTrigger = document.getElementById('axiomatTrigger');
    const axiomatPanel = document.getElementById('axiomatPanel');
    const axiomatReset = document.getElementById('axiomatReset');
    const axiomatClose = document.getElementById('axiomatClose');
    const axiomatBody = document.getElementById('axiomatBody');
    const axiomatForm = document.getElementById('axiomatForm');
    const axiomatInput = document.getElementById('axiomatInput');
    const initialChatNodes = new Set(axiomatBody.children);
    const activeChatRequests = new Set();
    let chatGeneration = 0;
    let isFirstMessage = true;

    axiomatTrigger.addEventListener('click', () => {
        axiomatPanel.hidden = !axiomatPanel.hidden;
        if (!axiomatPanel.hidden) {
            axiomatTrigger.style.display = 'none';
            document.body.style.overflow = 'hidden';
        }
    });

    axiomatClose.addEventListener('click', () => {
        axiomatPanel.hidden = true;
        axiomatTrigger.style.display = 'flex';
        document.body.style.overflow = '';
    });

    axiomatReset.addEventListener('click', () => {
        chatGeneration += 1;
        isFirstMessage = true;
        activeChatRequests.forEach(controller => controller.abort());
        activeChatRequests.clear();
        Array.from(axiomatBody.children).forEach(child => {
            if (!initialChatNodes.has(child)) child.remove();
        });
        axiomatInput.value = '';
        axiomatInput.style.height = 'auto';
        axiomatBody.scrollTop = 0;
    });

    function addMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = sender === 'user' ? 'axiomat-msg axiomat-msg-user' : 'axiomat-msg axiomat-msg-bot';
        msg.textContent = text;
        axiomatBody.appendChild(msg);
        axiomatBody.scrollTop = axiomatBody.scrollHeight;
        return msg; // now returns the created element so we can remove it later
    }

    async function sendMessage(text) {
        if (!text.trim()) return;
        const firstMessage = isFirstMessage;
        isFirstMessage = false;
        const requestGeneration = chatGeneration;
        const controller = new AbortController();
        activeChatRequests.add(controller);
        addMessage(text, 'user');
        axiomatInput.value = '';
        axiomatInput.style.height = 'auto';

        const thinkingMsg = addMessage('Axiomat AI is thinking...', 'bot');
        thinkingMsg.classList.add('axiomat-thinking'); // so we can style it differently if we want

        try {
            const response = await fetch('https://aremu-portfolio.onrender.com/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, is_first_message: firstMessage }),
                signal: controller.signal,
            });

            const data = await response.json();
            if (requestGeneration !== chatGeneration) return;
            thinkingMsg.remove(); // remove "thinking..." bubble
            addMessage(data.reply, 'bot');
        } catch (error) {
            if (requestGeneration !== chatGeneration) return;
            console.error('Axiomat AI request failed:', error);
            thinkingMsg.remove();
            addMessage("Sorry, I'm having trouble connecting right now. Please try again.", 'bot');
        } finally {
            activeChatRequests.delete(controller);
        }
    }

    axiomatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendMessage(axiomatInput.value);
    });

    axiomatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(axiomatInput.value);
        }
    });

    axiomatInput.addEventListener('input', () => {
        axiomatInput.style.height = 'auto';
        axiomatInput.style.height = Math.min(axiomatInput.scrollHeight, 130) + 'px';
    });

    document.querySelectorAll('.axiomat-prompt-btn').forEach(btn => {
        btn.addEventListener('click', () => sendMessage(btn.textContent));
    });

    // Open the Axiomat AI panel from the nav link and Hero button too
    function openAxiomatPanel() {
        axiomatPanel.hidden = false;
        axiomatTrigger.style.display = 'none';
        document.body.style.overflow = 'hidden';
    }

    document.getElementById('navAxiomatBtn').addEventListener('click', (e) => {
        e.preventDefault();
        openAxiomatPanel();
    });

    document.getElementById('heroAxiomatBtn').addEventListener('click', (e) => {
        e.preventDefault();
        openAxiomatPanel();
    });

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const currentScrollY = window.scrollY;

        // existing transparent-on-scroll logic
        if (currentScrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // new: hide on scroll down, show on scroll up (mobile only, handled by CSS media query above)
        if (currentScrollY > lastScrollY && currentScrollY > 80) {
            navbar.classList.add('nav-hidden'); // scrolling down
        } else {
            navbar.classList.remove('nav-hidden'); // scrolling up
        }

        lastScrollY = currentScrollY;
    });

});

