// ── Mobile Navigation Toggle ─────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// ── Threat Tabs ───────────────────────────────────────────────
const threatTabs = document.querySelectorAll('.threat-tab');
const threatPanels = document.querySelectorAll('.threat-panel');
const threatsSection = document.querySelector('.threats');

const threatBackgrounds = {
    'malware': 'malware',
    'phishing': 'phishing',
    'ransomware': 'ransomware',
    'ddos': 'ddos',
    'social': 'social'
};

threatTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        threatTabs.forEach(t => t.classList.remove('active'));
        threatPanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
        changeThreatBackground(tabId);
    });
});

function changeThreatBackground(threatType) {
    threatsSection.classList.remove('malware', 'phishing', 'ransomware', 'ddos', 'social');
    if (threatBackgrounds[threatType]) threatsSection.classList.add(threatBackgrounds[threatType]);
}

const initialActiveTab = document.querySelector('.threat-tab.active');
if (initialActiveTab) changeThreatBackground(initialActiveTab.getAttribute('data-tab'));

// ── Cyber Tips ────────────────────────────────────────────────
const cyberTips = [
    "Over 90% of successful cyberattacks start with a phishing email.",
    "Using two-factor authentication can prevent 99.9% of automated attacks.",
    "The average time to identify a breach in 2022 was 207 days.",
    "Strong, unique passwords are your first line of defense against hackers.",
    "Regular software updates patch security vulnerabilities that hackers exploit.",
    "Public Wi-Fi networks are often unsecured - use a VPN when connecting.",
    "Backup your data regularly to protect against ransomware attacks.",
    "Social engineering attacks manipulate human psychology, not technical systems."
];

let currentTipIndex = 0;
const cyberTipElement = document.getElementById('cyberTip');
const newTipButton = document.getElementById('newTip');

function showRandomTip() {
    let newIndex;
    do { newIndex = Math.floor(Math.random() * cyberTips.length); }
    while (newIndex === currentTipIndex && cyberTips.length > 1);
    currentTipIndex = newIndex;
    cyberTipElement.textContent = cyberTips[currentTipIndex];
}
newTipButton.addEventListener('click', showRandomTip);
showRandomTip();

// ── Quiz Questions ────────────────────────────────────────────
function shuffleArray(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const originalQuestions = [
    { question: "What is the primary goal of cybersecurity?", options: ["To protect systems, networks, and data from digital attacks", "To make computers run faster", "To create new software applications", "To monitor employee internet usage"], correct: 0 },
    { question: "Which of these is NOT a common type of malware?", options: ["Firewall", "Virus", "Trojan", "Worm"], correct: 0 },
    { question: "What does 'phishing' refer to in cybersecurity?", options: ["A method of catching fish using digital technology", "A type of social engineering attack using deceptive emails", "A way to speed up internet connections", "A technique for organizing computer files"], correct: 1 },
    { question: "Why is two-factor authentication important?", options: ["It makes logging in twice as fast", "It adds an extra layer of security beyond just a password", "It's required by all websites", "It prevents computers from overheating"], correct: 1 },
    { question: "What should you do if you receive a suspicious email?", options: ["Open any attachments to see what they contain", "Reply and ask for more information", "Delete it without clicking any links or attachments", "Forward it to all your contacts to warn them"], correct: 2 }
];

const emojiQuestions = [
    { question: "Guess the cybersecurity term: 😮‍💨 + ber + 🐂 + e", correctAnswer: "Cyber Bully", wrongAnswers: ["Cyber Security", "Cyber Attack", "Cyber Crime"] },
    { question: "Guess the cybersecurity term: 🔥 + 🧱", correctAnswer: "Firewall", wrongAnswers: ["Heat Shield", "Brick Security", "Burn Protection"] },
    { question: "Guess the cybersecurity term: 🚤 + 🥅", correctAnswer: "Botnet", wrongAnswers: ["Boat Net", "Network Ship", "Fishing Net"] },
    { question: "Guess the cybersecurity term: 🌑 + 🕸", correctAnswer: "Dark Web", wrongAnswers: ["Night Spider", "Black Net", "Shadow Network"] },
    { question: "Guess the cybersecurity term: 123 + tall", correctAnswer: "Digital ", wrongAnswers: ["Password Steps", "Number Trail", "Code Path"] },
    { question: "Guess the cybersecurity term: 🐜 + e + virus", correctAnswer: "Antivirus", wrongAnswers: ["Ant Software", "Bug Protection", "Insect Security"] }
];

const shuffledEmojiQuestions = emojiQuestions.map(q => {
    const allOptions = shuffleArray([q.correctAnswer, ...q.wrongAnswers]);
    return { question: q.question, options: allOptions, correct: allOptions.indexOf(q.correctAnswer) };
});

const quizQuestions = [...originalQuestions, ...shuffledEmojiQuestions];

// ── Quiz Modal (new starfield design) ────────────────────────
const quizModal = document.getElementById('quizModal');
const quizCloseBtn = document.getElementById('quizCloseBtn');
const quizContainer = document.getElementById('quizContainer');
const quizResult = document.getElementById('quizResult');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextQuestionBtn = document.getElementById('nextQuestion');
const scoreText = document.getElementById('scoreText');
const restartQuizBtn = document.getElementById('restartQuiz');
const quizProgressFill = document.getElementById('quizProgressFill');
const quizProgressLabel = document.getElementById('quizProgressLabel');
const quizScoreFill = document.getElementById('quizScoreFill');
const quizResultIcon = document.getElementById('quizResultIcon');

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let answered = false;

// open modal
const startLearningBtn = document.getElementById('startLearning');
const quizMeBtn = document.getElementById('quizMe');

startLearningBtn.addEventListener('click', () => { window.location.href = '#fundamentals'; });
quizMeBtn.addEventListener('click', () => { startQuiz(); openQuizModal(); });

function openQuizModal() { quizModal.style.display = 'block'; document.body.style.overflow = 'hidden'; startQuizCanvas(); }
function closeQuizModal() { quizModal.style.display = 'none'; document.body.style.overflow = 'auto'; stopQuizCanvas(); }

quizCloseBtn.addEventListener('click', closeQuizModal);
quizModal.addEventListener('click', e => { if (e.target === quizModal) closeQuizModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && quizModal.style.display === 'block') closeQuizModal(); });

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = null;
    answered = false;
    quizContainer.style.display = 'block';
    quizResult.style.display = 'none';
    showQuestion();
}

function updateProgress() {
    const pct = (currentQuestion / quizQuestions.length) * 100;
    quizProgressFill.style.width = pct + '%';
    quizProgressLabel.textContent = 'Q ' + (currentQuestion + 1) + ' / ' + quizQuestions.length;
}

function showQuestion() {
    answered = false;
    selectedOption = null;
    updateProgress();

    const q = quizQuestions[currentQuestion];
    questionElement.textContent = q.question;

    optionsElement.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.textContent = opt;
        btn.addEventListener('click', () => selectOption(idx, btn));
        optionsElement.appendChild(btn);
    });

    nextQuestionBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'See Results 🏁' : 'Next Question →';
}

function selectOption(index, btn) {
    if (answered) return;
    answered = true;
    selectedOption = index;

    const correct = quizQuestions[currentQuestion].correct;
    const allBtns = optionsElement.querySelectorAll('.option');

    allBtns.forEach((b, i) => {
        b.classList.remove('selected');
        if (i === correct) b.classList.add('correct-answer');
        if (i === index && i !== correct) b.classList.add('wrong-answer');
    });

    if (index === correct) score++;
}

nextQuestionBtn.addEventListener('click', () => {
    if (!answered) {
        // flash the button to hint user must pick
        nextQuestionBtn.style.opacity = '.4';
        setTimeout(() => { nextQuestionBtn.style.opacity = '1'; }, 300);
        return;
    }
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizContainer.style.display = 'none';
    quizResult.style.display = 'block';

    quizProgressFill.style.width = '100%';
    quizProgressLabel.textContent = 'Complete!';

    const pct = Math.round((score / quizQuestions.length) * 100);

    // animate score bar
    setTimeout(() => { quizScoreFill.style.width = pct + '%'; }, 100);

    let emoji = '😬', msg = '';
    if (pct >= 80) { emoji = '🏆'; msg = 'Excellent! You have strong cybersecurity knowledge.'; }
    else if (pct >= 60) { emoji = '👍'; msg = 'Good job! You have a solid understanding of the basics.'; }
    else { emoji = '📚'; msg = 'Keep learning! Review the material and try again.'; }

    quizResultIcon.textContent = emoji;
    scoreText.textContent = `You scored ${score} / ${quizQuestions.length} (${pct}%) — ${msg}`;
}

restartQuizBtn.addEventListener('click', () => { startQuiz(); });

// ── Quiz background canvas (always-on starfield in modal) ─────
let quizCanvasRAF = null;
let quizStars = [];

function startQuizCanvas() {
    const canvas = document.getElementById('quizBgCanvas');
    if (!canvas) return;
    const card = canvas.parentElement;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = card.offsetWidth;
        canvas.height = card.offsetHeight;
    }
    resize();

    // spawn stars
    quizStars = [];
    for (let i = 0; i < 80; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 0.03 + Math.random() * 0.15;
        quizStars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 0.3 + Math.random() * 1.1,
            alpha: Math.random() * 0.6 + 0.1,
            da: (Math.random() - 0.5) * 0.008,
            tw: 0.2 + Math.random() * 0.7,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
        });
    }

    function loop() {
        quizCanvasRAF = requestAnimationFrame(loop);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const s of quizStars) {
            s.x = (s.x + s.vx + canvas.width) % canvas.width;
            s.y = (s.y + s.vy + canvas.height) % canvas.height;
            s.alpha += s.da;
            if (s.alpha > s.tw) s.da = -Math.abs(s.da);
            if (s.alpha < 0.05) s.da = Math.abs(s.da);

            ctx.save();
            ctx.globalAlpha = s.alpha;
            if (s.r > 0.85) {
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = s.r * 0.35;
                ctx.beginPath();
                ctx.moveTo(s.x - s.r * 2, s.y); ctx.lineTo(s.x + s.r * 2, s.y);
                ctx.moveTo(s.x, s.y - s.r * 2); ctx.lineTo(s.x, s.y + s.r * 2);
                ctx.stroke();
            }
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.shadowBlur = s.r * 4;
            ctx.shadowColor = 'rgba(255,255,255,0.7)';
            ctx.fill();
            ctx.restore();
        }
    }
    loop();
}

function stopQuizCanvas() {
    if (quizCanvasRAF) { cancelAnimationFrame(quizCanvasRAF); quizCanvasRAF = null; }
    const canvas = document.getElementById('quizBgCanvas');
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
}

// ── Password Puzzle ───────────────────────────────────────────
const passwordDisplay = document.getElementById('passwordDisplay');
const clueInputs = document.querySelectorAll('.clue-input');
const checkPasswordBtn = document.getElementById('checkPassword');
const resetPuzzleBtn = document.getElementById('resetPuzzle');
const showHintBtn = document.getElementById('showHint');
const puzzleFeedback = document.getElementById('puzzleFeedback');
const puzzleHint = document.getElementById('puzzleHint');

const correctPassword = ['A', 'F', '&', '9', '@', 'G', 'T'];

clueInputs.forEach(input => {
    input.addEventListener('input', function () {
        const index = parseInt(this.dataset.index);
        const value = this.value.toUpperCase();
        const passwordChars = passwordDisplay.querySelectorAll('.password-char');
        if (value) { passwordChars[index].textContent = value; passwordChars[index].classList.add('filled'); }
        else { passwordChars[index].textContent = '_'; passwordChars[index].classList.remove('filled'); }
        if (value && index < clueInputs.length - 1) clueInputs[index + 1].focus();
    });
    input.addEventListener('keydown', function (e) {
        if (this.value.length >= 1 && e.key !== 'Backspace' && e.key !== 'Delete') e.preventDefault();
    });
});

checkPasswordBtn.addEventListener('click', function () {
    let userPassword = [];
    let allFilled = true;
    clueInputs.forEach((input, index) => {
        userPassword[index] = input.value.toUpperCase();
        if (!input.value) allFilled = false;
    });

    if (!allFilled) {
        puzzleFeedback.textContent = "Please fill in all the clues before checking!";
        puzzleFeedback.className = "puzzle-feedback error";
        return;
    }

    let correctCount = 0;
    userPassword.forEach((char, index) => {
        if (char === correctPassword[index]) {
            correctCount++;
            clueInputs[index].classList.add('correct');
            clueInputs[index].classList.remove('incorrect');
        } else {
            clueInputs[index].classList.add('incorrect');
            clueInputs[index].classList.remove('correct');
        }
    });

    if (correctCount === correctPassword.length) {
        puzzleFeedback.textContent = "Congratulations! You've cracked the password! 🎉";
        puzzleFeedback.className = "puzzle-feedback success";
        passwordDisplay.classList.add('success');
        setTimeout(() => passwordDisplay.classList.remove('success'), 2000);
    } else {
        puzzleFeedback.textContent = `You have ${correctCount} out of 7 correct. Keep trying!`;
        puzzleFeedback.className = "puzzle-feedback error";
    }
});

resetPuzzleBtn.addEventListener('click', function () {
    clueInputs.forEach(input => { input.value = ''; input.classList.remove('correct', 'incorrect'); });
    const passwordChars = passwordDisplay.querySelectorAll('.password-char');
    passwordChars.forEach(char => { char.textContent = '_'; char.classList.remove('filled'); });
    puzzleFeedback.textContent = "Enter your answers above and click 'Check Password' to verify!";
    puzzleFeedback.className = "puzzle-feedback";
    puzzleHint.style.display = 'none';
});

showHintBtn.addEventListener('click', function () {
    puzzleHint.style.display = puzzleHint.style.display === 'none' ? 'block' : 'none';
});

// ── Smooth Scrolling ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' });
    });
});

// ── Scroll-reveal animation ───────────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('animate-in'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.principle-card:not(.star-card), .protection-item:not(.star-card), .role-card, .resource-category, .clue-item, .career-card:not(.star-card)').forEach(el => observer.observe(el));

// ── Habit Overlay ─────────────────────────────────────────────
const habitCards = document.querySelectorAll('.habit-card');
const habitOverlay = document.getElementById('habitOverlay');
const habitImageContainer = document.getElementById('habitImageContainer');

const habitImages = {
    'keep-secure': 'keep_secure.png',
    'account': 'account.png',
    'apply-data': 'applydata.png',
    'protection': 'protection.png',
    'cyber': 'cyber.png',
    'network': 'network.png',
    'security': 'security.png'
};

habitCards.forEach(card => {
    card.addEventListener('click', () => showHabitOverlay(card.getAttribute('data-habit')));
});

function showHabitOverlay(habitType) {
    const imageUrl = habitImages[habitType];
    if (!imageUrl) return;
    habitImageContainer.innerHTML = `
        <img src="${imageUrl}" alt="${habitType}">
        <a href="#small-habits" class="back-button" id="backToHabits"><span>←</span> Back to Small Habits</a>`;
    document.getElementById('backToHabits').addEventListener('click', (e) => {
        e.preventDefault(); closeHabitOverlay();
        const s = document.getElementById('small-habits');
        if (s) window.scrollTo({ top: s.offsetTop - 80, behavior: 'smooth' });
    });
    habitOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
function closeHabitOverlay() { habitOverlay.style.display = 'none'; document.body.style.overflow = 'auto'; }
habitOverlay.addEventListener('click', e => { if (e.target === habitOverlay) closeHabitOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && habitOverlay.style.display === 'block') closeHabitOverlay(); });

// ── Fundamentals Overlay ──────────────────────────────────────
const principleCards = document.querySelectorAll('.principle-card');
const fundamentalsOverlay = document.getElementById('fundamentalsOverlay');

const fundamentalsImages = {
    'confidentiality': 'confidentiality.png',
    'integrity': 'integrity.png',
    'availability': 'availability.png',
    'vpn': 'vpn.png'
};

principleCards.forEach(card => {
    card.addEventListener('click', () => showFundamentalsOverlay(card.getAttribute('data-principle')));
});

function showFundamentalsOverlay(principle) {
    const imageUrl = fundamentalsImages[principle];
    if (!imageUrl) return;
    fundamentalsOverlay.innerHTML = `
        <div class="principle-content">
            <a href="#fundamentals" class="back-button" id="backToFundamentals"><span>←</span> Back to Cyber Security Fundamentals</a>
            <div id="fundamentalsImageContainer"><img src="${imageUrl}" alt="${principle}" class="full-screen-image"></div>
        </div>`;
    document.getElementById('backToFundamentals').addEventListener('click', (e) => {
        e.preventDefault(); closeFundamentalsOverlay();
        const s = document.getElementById('fundamentals');
        if (s) window.scrollTo({ top: s.offsetTop - 80, behavior: 'smooth' });
    });
    fundamentalsOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
function closeFundamentalsOverlay() { fundamentalsOverlay.style.display = 'none'; document.body.style.overflow = 'auto'; }
fundamentalsOverlay.addEventListener('click', e => { if (e.target === fundamentalsOverlay) closeFundamentalsOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && fundamentalsOverlay.style.display === 'block') closeFundamentalsOverlay(); });

// ── Protection Overlay ────────────────────────────────────────
const protectionItems = document.querySelectorAll('.protection-item');
const protectionOverlay = document.getElementById('protectionOverlay');

const protectionImages = {
    'passwords': 'passwords.png',
    'updates': 'updates.png',
    'email': 'email.png',
    'backup': 'backup.png',
    'cloud': 'cloud.png',
    'antivirus': 'antivirus.png'
};

protectionItems.forEach(item => {
    item.addEventListener('click', () => showProtectionOverlay(item.getAttribute('data-protection')));
});

function showProtectionOverlay(protection) {
    const imageUrl = protectionImages[protection];
    if (!imageUrl) return;
    protectionOverlay.innerHTML = `
        <div class="principle-content">
            <a href="#protection" class="back-button" id="backToProtection"><span>←</span> Back to Cyber Protection Basics</a>
            <div id="protectionImageContainer"><img src="${imageUrl}" alt="${protection}" class="full-screen-image"></div>
        </div>`;
    document.getElementById('backToProtection').addEventListener('click', (e) => {
        e.preventDefault(); closeProtectionOverlay();
        const s = document.getElementById('protection');
        if (s) window.scrollTo({ top: s.offsetTop - 80, behavior: 'smooth' });
    });
    protectionOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
function closeProtectionOverlay() { protectionOverlay.style.display = 'none'; document.body.style.overflow = 'auto'; }
protectionOverlay.addEventListener('click', e => { if (e.target === protectionOverlay) closeProtectionOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && protectionOverlay.style.display === 'block') closeProtectionOverlay(); });

// ── Careers Overlay ───────────────────────────────────────────
const careerCards = document.querySelectorAll('.career-card');
const careersOverlay = document.createElement('div');
careersOverlay.id = 'careersOverlay';
careersOverlay.className = 'careers-overlay';
document.body.appendChild(careersOverlay);

const careerImages = {
    'security-analyst': 'security_analyst.png',
    'ethical-hacker': 'ethical_hacker.png',
    'security-architect': 'security_architect.png',
    'incident-responder': 'incident_responder.png',
    'forensic-analyst': 'forensic_analyst.png',
    'security-consultant': 'security_consultant.png'
};

careerCards.forEach(card => {
    card.addEventListener('click', () => showCareersOverlay(card.getAttribute('data-career')));
});

function showCareersOverlay(careerType) {
    const imageUrl = careerImages[careerType];
    if (!imageUrl) return;
    careersOverlay.innerHTML = `
        <div class="careers-content">
            <a href="#careers" class="back-button" id="backToCareers"><span>←</span> Back to Cyber Security Careers</a>
            <div id="careersImageContainer"><img src="${imageUrl}" alt="${careerType}"></div>
        </div>`;
    document.getElementById('backToCareers').addEventListener('click', (e) => {
        e.preventDefault(); closeCareersOverlay();
        const s = document.getElementById('careers');
        if (s) window.scrollTo({ top: s.offsetTop - 80, behavior: 'smooth' });
    });
    careersOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
function closeCareersOverlay() { careersOverlay.style.display = 'none'; document.body.style.overflow = 'auto'; }
careersOverlay.addEventListener('click', e => { if (e.target === careersOverlay) closeCareersOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && careersOverlay.style.display === 'block') closeCareersOverlay(); });

// ── Marquee (scroll hide/show) ────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    const marqueeContainer = document.querySelector('.cyber-marquee-container');
    const marqueeContent = document.querySelector('.marquee-content');
    const alertItems = document.querySelectorAll('.alert-item');

    let lastScrollY = window.scrollY;
    let ticking = false;
    const scrollThreshold = 100;
    let isHidden = false;

    function handleScroll() {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY;
        if (scrollDelta > 0 && currentScrollY > scrollThreshold && !isHidden) {
            marqueeContainer.classList.add('hidden'); isHidden = true;
        } else if (scrollDelta < 0 && isHidden) {
            marqueeContainer.classList.remove('hidden'); isHidden = false;
        } else if (currentScrollY <= scrollThreshold && isHidden) {
            marqueeContainer.classList.remove('hidden'); isHidden = false;
        }
        lastScrollY = currentScrollY; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(handleScroll); ticking = true; } });

    // glow effects on alert items
    alertItems.forEach(item => {
        if (item.textContent.includes('ALERT')) item.style.boxShadow = '0 0 6px rgba(255,42,109,.4)';
        else if (item.textContent.includes('WARNING')) item.style.boxShadow = '0 0 6px rgba(255,165,0,.4)';
        else if (item.textContent.includes('TIP') || item.textContent.includes('BEST PRACTICE')) item.style.boxShadow = '0 0 6px rgba(0,255,255,.4)';
    });

    // pause on hover
    marqueeContent.addEventListener('mouseenter', function () { if (!isHidden) this.style.animationPlayState = 'paused'; });
    marqueeContent.addEventListener('mouseleave', function () { if (!isHidden) this.style.animationPlayState = 'running'; });

    // resize
    let resizeTimeout;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const contentWidth = marqueeContent.scrollWidth;
            const containerWidth = document.querySelector('.cyber-marquee').offsetWidth;
            const totalDistance = contentWidth / 2;
            const baseSpeed = 20;
            const optimalSpeed = (totalDistance / containerWidth) * baseSpeed;
            const finalSpeed = Math.max(15, Math.min(optimalSpeed, 25));
            marqueeContent.style.animationDuration = `${finalSpeed}s`;
        }, 250);
    });
});

// ── Password Strength Checker ─────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    const passwordInput = document.getElementById('passwordInput');
    const togglePassword = document.getElementById('togglePassword');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    const feedbackList = document.getElementById('feedbackList');
    const checkPasswordBtn = document.getElementById('checkPasswordBtn');

    if (!passwordInput || !checkPasswordBtn) return;

    const requirements = [
        { text: 'At least 12 characters', regex: /.{12,}/ },
        { text: 'Contains lowercase letters', regex: /[a-z]/ },
        { text: 'Contains uppercase letters', regex: /[A-Z]/ },
        { text: 'Contains numbers', regex: /[0-9]/ },
        { text: 'Contains special characters', regex: /[^A-Za-z0-9]/ }
    ];

    checkPasswordBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const passwordSection = document.getElementById('password-checker');
        if (passwordSection) {
            window.scrollTo({ top: passwordSection.offsetTop - 80, behavior: 'smooth' });
            setTimeout(() => { passwordInput.focus(); }, 800);
        }
    });

    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.textContent = type === 'password' ? '👁️' : '🔒';
        });
    }

    passwordInput.addEventListener('input', function () {
        const password = this.value;
        if (password.length === 0) {
            if (strengthFill) strengthFill.className = 'strength-fill';
            if (strengthText) { strengthText.textContent = 'Enter a password'; strengthText.className = 'strength-text'; }
            if (feedbackList) feedbackList.innerHTML = '<p class="feedback-placeholder">Password requirements will appear here</p>';
            return;
        }
        let score = 0;
        const feedbackItems = [];
        requirements.forEach(req => {
            const isValid = req.regex.test(password);
            if (isValid) score++;
            feedbackItems.push(`<div class="feedback-item ${isValid ? 'valid' : 'invalid'}"><span class="feedback-icon">${isValid ? '✓' : '✗'}</span><span>${req.text}</span></div>`);
        });
        if (strengthFill) strengthFill.className = `strength-fill strength-${score}`;
        let strengthLevel, strengthClass;
        if (score <= 1) { strengthLevel = 'Very Weak'; strengthClass = 'text-weak'; }
        else if (score <= 2) { strengthLevel = 'Weak'; strengthClass = 'text-weak'; }
        else if (score <= 3) { strengthLevel = 'Fair'; strengthClass = 'text-fair'; }
        else if (score === 4) { strengthLevel = 'Good'; strengthClass = 'text-good'; }
        else { strengthLevel = 'Strong'; strengthClass = 'text-strong'; }
        if (strengthText) { strengthText.textContent = strengthLevel; strengthText.className = `strength-text ${strengthClass}`; }
        if (feedbackList) feedbackList.innerHTML = feedbackItems.join('');
    });
});

// ── Hero init ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    const heroSection = document.getElementById('home');
    if (heroSection) heroSection.style.opacity = '1';
    console.log('CyberSecurity 101 Website Fully Loaded!');
});

// ═══════════════════════════════════════════════════════════════
//  ★  STAR-CARD ENGINE
//  Auto-attaches to every .star-card that has canvas.sc-stars
// ═══════════════════════════════════════════════════════════════
(function initStarCards() {

    class StarField {
        constructor(canvas, card) {
            this.canvas = canvas;
            this.card = card;
            this.ctx = canvas.getContext('2d');
            this.stars = [];
            this.mouse = { x: -9999, y: -9999 };
            this.hovering = false;
            this.animId = null;
            this._resize();
            this._spawn();
            this._bind();
        }

        _resize() {
            const r = this.card.getBoundingClientRect();
            this.canvas.width = r.width || 260;
            this.canvas.height = r.height || 120;
        }

        _spawn() {
            this.stars = [];
            for (let i = 0; i < 62; i++) this.stars.push(this._makeStar());
        }

        _makeStar() {
            const w = this.canvas.width, h = this.canvas.height;
            const a = Math.random() * Math.PI * 2;
            const spd = 0.04 + Math.random() * 0.20;
            return {
                x: Math.random() * w, y: Math.random() * h,
                ox: 0, oy: 0,
                r: 0.35 + Math.random() * 1.15,
                a: Math.random(),
                da: (Math.random() - 0.5) * 0.013,
                vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
                tw: 0.25 + Math.random() * 0.75,
            };
        }

        _bind() {
            this.card.addEventListener('mouseenter', () => {
                this.hovering = true;
                if (!this.animId) this._loop();
            });
            this.card.addEventListener('mouseleave', () => {
                this.hovering = false;
                this.mouse.x = -9999; this.mouse.y = -9999;
            });
            this.card.addEventListener('mousemove', e => {
                const r = this.card.getBoundingClientRect();
                this.mouse.x = e.clientX - r.left;
                this.mouse.y = e.clientY - r.top;
            });
        }

        _loop() {
            this.animId = requestAnimationFrame(() => this._loop());
            this._update();
            this._draw();
            if (!this.hovering && this.stars.every(s => s.a <= 0.01)) {
                cancelAnimationFrame(this.animId);
                this.animId = null;
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            }
        }

        _update() {
            const W = this.canvas.width, H = this.canvas.height, REPEL = 58;
            for (const s of this.stars) {
                s.x = (s.x + s.vx + W) % W;
                s.y = (s.y + s.vy + H) % H;
                s.a += s.da;
                if (s.a > s.tw) s.da = -Math.abs(s.da);
                if (s.a < 0.04) s.da = Math.abs(s.da);
                if (this.hovering) {
                    const dx = (s.x + s.ox) - this.mouse.x;
                    const dy = (s.y + s.oy) - this.mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < REPEL && dist > 0) {
                        const f = (REPEL - dist) / REPEL;
                        s.ox += (dx / dist) * f * 1.1;
                        s.oy += (dy / dist) * f * 1.1;
                    }
                    s.ox *= 0.87; s.oy *= 0.87;
                    s.a = Math.min(s.a + 0.045, s.tw);
                } else {
                    s.ox *= 0.84; s.oy *= 0.84;
                    s.a -= 0.016;
                    if (s.a < 0) s.a = 0;
                }
            }
        }

        _draw() {
            const ctx = this.ctx;
            ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            for (const s of this.stars) {
                if (s.a <= 0) continue;
                const px = s.x + s.ox, py = s.y + s.oy;
                ctx.save();
                ctx.globalAlpha = s.a;
                if (s.r > 0.85) {
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = s.r * 0.38;
                    ctx.shadowBlur = 0;
                    ctx.beginPath();
                    ctx.moveTo(px - s.r * 2, py); ctx.lineTo(px + s.r * 2, py);
                    ctx.moveTo(px, py - s.r * 2); ctx.lineTo(px, py + s.r * 2);
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.arc(px, py, s.r, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.shadowBlur = s.r * 5;
                ctx.shadowColor = 'rgba(255,255,255,0.75)';
                ctx.fill();
                ctx.restore();
            }
        }
    }

    // Password cards get always-on persistent stars
    const ALWAYS_ON = ['pw-input-card', 'pw-feedback-card'];

    function attach() {
        document.querySelectorAll('.star-card').forEach(card => {
            if (card._scInit) return;
            card._scInit = true;
            let canvas = card.querySelector('canvas.sc-stars');
            if (!canvas) {
                canvas = document.createElement('canvas');
                canvas.className = 'sc-stars';
                card.prepend(canvas);
            }
            const sf = new StarField(canvas, card);
            // Always-on cards: start immediately & never auto-stop
            if (ALWAYS_ON.some(cls => card.classList.contains(cls))) {
                sf.hovering = true;
                if (!sf.animId) sf._loop();
                // patch _loop stop condition so it never exits
                const origLoop = sf._loop.bind(sf);
                sf._loop = function () {
                    sf.animId = requestAnimationFrame(() => sf._loop());  
                    sf._update();
                    sf._draw();
                };
            }
        });
    }

    attach();
    new MutationObserver(attach).observe(document.body, { childList: true, subtree: true });

    window.addEventListener('resize', () => {
        document.querySelectorAll('.star-card').forEach(card => {
            const c = card.querySelector('canvas.sc-stars');
            if (!c) return;
            const r = card.getBoundingClientRect();
            c.width = r.width; c.height = r.height;
        });
    }, { passive: true });

})();