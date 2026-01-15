// ==========================================
// COURSE STATE - with localStorage persistence
// ==========================================
const STORAGE_KEY = 'cyberSecurityTrainingState';

let currentSection = 0;
const totalSections = 11;
let completedSections = new Set();
let videoWatched = false;
let maxWatchPct = 0;
let visitedTabs = new Set(['t1']);
let scenarioProgress = 0;
let userAnswers = {};
let activeQuizQuestions = [];

// ==========================================
// STATE PERSISTENCE - Save/Load Progress
// ==========================================
function saveState() {
    const state = {
        currentSection: currentSection,
        completedSections: Array.from(completedSections),
        videoWatched: videoWatched,
        maxWatchPct: maxWatchPct,
        visitedTabs: Array.from(visitedTabs),
        scenarioProgress: scenarioProgress,
        timestamp: Date.now()
    };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        console.log('Progress saved:', state);
    } catch (e) {
        console.log('Could not save progress:', e);
    }
}

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const state = JSON.parse(saved);

            // Restore state
            currentSection = state.currentSection || 0;
            completedSections = new Set(state.completedSections || []);
            videoWatched = state.videoWatched || false;
            maxWatchPct = state.maxWatchPct || 0;
            visitedTabs = new Set(state.visitedTabs || ['t1']);
            scenarioProgress = state.scenarioProgress || 0;

            console.log('Progress restored from:', new Date(state.timestamp));
            return true;
        }
    } catch (e) {
        console.log('Could not load progress:', e);
    }
    return false;
}

function clearState() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        console.log('Progress cleared');
    } catch (e) {
        console.log('Could not clear progress:', e);
    }
}

// ==========================================
// QUESTION BANK (15 Questions for variety)
// ==========================================
const questionBank = [
    {
        id: 1,
        text: "What is the MOST important characteristic of a strong password?",
        choices: [
            { text: "Contains special characters like @#$%", correct: false },
            { text: "Is at least 16 characters long", correct: true },
            { text: "Includes your birth year", correct: false },
            { text: "Uses a dictionary word with numbers", correct: false }
        ],
        rightFeedback: "Password length is the most important factor. A longer password exponentially increases the time needed to crack it.",
        wrongFeedback: "While complexity helps, length is the most critical factor for password security. Aim for 16+ characters."
    },
    {
        id: 2,
        text: "Which of the following is a RED FLAG in a phishing email?",
        choices: [
            { text: "Email from a known colleague about a scheduled meeting", correct: false },
            { text: "Urgent request to click a link and verify your password immediately", correct: true },
            { text: "Newsletter from a subscribed service", correct: false },
            { text: "Email with a company signature and contact information", correct: false }
        ],
        rightFeedback: "Urgent language demanding immediate action and password verification are classic phishing tactics.",
        wrongFeedback: "Phishing emails often create urgency and ask for credentials. Legitimate organizations rarely ask for passwords via email."
    },
    {
        id: 3,
        text: "What does MFA (Multi-Factor Authentication) provide?",
        choices: [
            { text: "A stronger encryption algorithm", correct: false },
            { text: "An additional layer of security beyond just a password", correct: true },
            { text: "Automatic virus scanning", correct: false },
            { text: "A way to remember passwords", correct: false }
        ],
        rightFeedback: "MFA requires multiple forms of verification (something you know + something you have/are), making unauthorized access much harder.",
        wrongFeedback: "MFA adds additional verification steps beyond passwords, such as a code from your phone or biometrics."
    },
    {
        id: 4,
        text: "What should you do if you receive an unexpected email attachment from a colleague?",
        choices: [
            { text: "Open it immediately since it's from a colleague", correct: false },
            { text: "Forward it to your entire team to see if they know about it", correct: false },
            { text: "Verify with the colleague through a different channel before opening", correct: true },
            { text: "Delete it without reading", correct: false }
        ],
        rightFeedback: "Always verify unexpected attachments through a separate communication channel (phone, in-person) before opening.",
        wrongFeedback: "Colleague accounts can be compromised. Verify unexpected attachments through a different channel before opening."
    },
    {
        id: 5,
        text: "Which type of malware encrypts files and demands payment?",
        choices: [
            { text: "Spyware", correct: false },
            { text: "Ransomware", correct: true },
            { text: "Adware", correct: false },
            { text: "Worm", correct: false }
        ],
        rightFeedback: "Ransomware encrypts your files and demands a ransom payment for the decryption key. Never pay the ransom!",
        wrongFeedback: "Ransomware specifically encrypts files and demands payment. Spyware steals data, adware shows ads, worms spread automatically."
    },
    {
        id: 6,
        text: "What is 'tailgating' in the context of social engineering?",
        choices: [
            { text: "Following someone's car too closely", correct: false },
            { text: "Following an authorized person into a restricted area without credentials", correct: true },
            { text: "Sending multiple phishing emails in sequence", correct: false },
            { text: "Tracking someone's browsing history", correct: false }
        ],
        rightFeedback: "Tailgating (or piggybacking) is when an unauthorized person follows an authorized person into a secure area.",
        wrongFeedback: "In security, tailgating means following someone into a restricted area without proper authorization."
    },
    {
        id: 7,
        text: "What does the padlock icon in a browser's address bar indicate?",
        choices: [
            { text: "The website is 100% safe and trustworthy", correct: false },
            { text: "The connection between your browser and the website is encrypted", correct: true },
            { text: "The website has been verified by the government", correct: false },
            { text: "Your antivirus is protecting you", correct: false }
        ],
        rightFeedback: "The padlock indicates an encrypted HTTPS connection. It does NOT guarantee the site itself is legitimate or safe.",
        wrongFeedback: "The padlock means the connection is encrypted (HTTPS), but doesn't guarantee the website is legitimate or safe."
    },
    {
        id: 8,
        text: "What is the FIRST thing you should do if you suspect a security incident?",
        choices: [
            { text: "Turn off your computer immediately", correct: false },
            { text: "Delete any suspicious files to remove the threat", correct: false },
            { text: "Report it to IT security and document what you observed", correct: true },
            { text: "Try to fix it yourself before telling anyone", correct: false }
        ],
        rightFeedback: "Report immediately and document observations. Preserving evidence and getting expert help is critical.",
        wrongFeedback: "Report incidents immediately! Don't delete evidence or try to fix things yourself - this can make investigation harder."
    },
    {
        id: 9,
        text: "Which of the CIA triad principles ensures data hasn't been tampered with?",
        choices: [
            { text: "Confidentiality", correct: false },
            { text: "Integrity", correct: true },
            { text: "Availability", correct: false },
            { text: "Authentication", correct: false }
        ],
        rightFeedback: "Integrity ensures data remains accurate and unmodified. Unauthorized changes should be detectable.",
        wrongFeedback: "Integrity means data hasn't been tampered with. Confidentiality is about access control, availability is about uptime."
    },
    {
        id: 10,
        text: "A caller claims to be from IT and asks for your password to 'fix an issue.' What should you do?",
        choices: [
            { text: "Provide the password since IT needs it to help you", correct: false },
            { text: "Give them a hint to your password instead", correct: false },
            { text: "Refuse and report the call - legitimate IT never asks for passwords", correct: true },
            { text: "Ask them to send an email first, then provide the password", correct: false }
        ],
        rightFeedback: "Legitimate IT staff will NEVER ask for your password. This is a social engineering attack.",
        wrongFeedback: "Never share your password with anyone, including IT. Real IT can reset passwords without knowing yours."
    },
    {
        id: 11,
        text: "What is 'spear phishing'?",
        choices: [
            { text: "Mass phishing emails sent to thousands of people", correct: false },
            { text: "Targeted phishing attacks aimed at specific individuals", correct: true },
            { text: "Phishing through text messages", correct: false },
            { text: "Phishing using fake websites only", correct: false }
        ],
        rightFeedback: "Spear phishing targets specific individuals using personalized information to increase effectiveness.",
        wrongFeedback: "Spear phishing is targeted at specific individuals, unlike regular phishing which is sent broadly."
    },
    {
        id: 12,
        text: "How should sensitive documents be disposed of?",
        choices: [
            { text: "Thrown in the regular trash", correct: false },
            { text: "Recycled with other papers", correct: false },
            { text: "Shredded or securely destroyed", correct: true },
            { text: "Left on your desk for cleaning staff to handle", correct: false }
        ],
        rightFeedback: "Sensitive documents must be shredded or securely destroyed to prevent unauthorized access.",
        wrongFeedback: "Sensitive documents should always be shredded or securely destroyed, never thrown in regular trash."
    },
    {
        id: 13,
        text: "What is the principle of 'least privilege'?",
        choices: [
            { text: "Giving everyone the same access level for fairness", correct: false },
            { text: "Users should only have the minimum access needed for their job", correct: true },
            { text: "Removing all admin privileges from users", correct: false },
            { text: "Requiring supervisor approval for all actions", correct: false }
        ],
        rightFeedback: "Least privilege means users only get the minimum access necessary to perform their duties.",
        wrongFeedback: "Least privilege limits access to only what's necessary for job functions, reducing potential damage from compromise."
    },
    {
        id: 14,
        text: "You find a USB drive in the parking lot. What should you do?",
        choices: [
            { text: "Plug it into your computer to see who it belongs to", correct: false },
            { text: "Give it to a colleague to check on their computer", correct: false },
            { text: "Turn it in to IT security without plugging it in", correct: true },
            { text: "Throw it away since it's probably empty", correct: false }
        ],
        rightFeedback: "Unknown USB drives can contain malware. Turn them in to IT security - never plug them in!",
        wrongFeedback: "Unknown USB drives are a common attack vector (baiting). Never plug them in - report to IT security."
    },
    {
        id: 15,
        text: "What does 'defense in depth' mean?",
        choices: [
            { text: "Having the strongest possible single security measure", correct: false },
            { text: "Multiple layers of security controls that protect each other", correct: true },
            { text: "Deep scanning of all files for viruses", correct: false },
            { text: "Having a deeply hidden backup location", correct: false }
        ],
        rightFeedback: "Defense in depth uses multiple security layers so if one fails, others still protect the system.",
        wrongFeedback: "Defense in depth means layered security - multiple controls so that if one fails, others remain."
    }
];

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Try to restore previous session
    const restored = loadState();

    createBubbles();
    setupVideo();
    initQuiz();

    if (restored) {
        restoreUI();
    }

    updateProgress();

    // Auto-save on visibility change (tab switch, minimize)
    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'hidden') {
            saveState();
        }
    });

    // Auto-save periodically (every 30 seconds)
    setInterval(saveState, 30000);

    // Save before page unload
    window.addEventListener('beforeunload', saveState);
});

function restoreUI() {
    // Unlock completed sections
    completedSections.forEach(idx => {
        const navBtns = document.querySelectorAll('.nav-btn');
        if (navBtns[idx]) {
            navBtns[idx].classList.add('completed');
            navBtns[idx].classList.remove('locked');
        }
        // Unlock next section too
        if (navBtns[idx + 1]) {
            navBtns[idx + 1].classList.remove('locked');
        }
    });

    // Restore video progress
    if (maxWatchPct > 0) {
        document.getElementById('watchedBar').style.width = maxWatchPct + '%';
        document.getElementById('watchPct').textContent = Math.floor(maxWatchPct) + '% watched';
    }

    if (videoWatched) {
        document.getElementById('completeBadge').classList.add('visible');
        document.getElementById('continueBtn0').disabled = false;
    }

    // Restore visited tabs
    visitedTabs.forEach(tabId => {
        const tabBtn = document.querySelector(`[data-tab="${tabId}"]`);
        if (tabBtn) tabBtn.classList.add('visited');
    });

    if (visitedTabs.size >= 4) {
        document.getElementById('continueBtn1').disabled = false;
    }

    // Restore scenario progress
    if (scenarioProgress > 0) {
        for (let i = 2; i <= scenarioProgress + 1 && i <= 3; i++) {
            const dec = document.getElementById('dec' + i);
            if (dec) dec.style.display = 'block';
        }
    }
    if (scenarioProgress >= 3) {
        document.getElementById('continueBtn9').disabled = false;
    }

    // Navigate to saved section
    if (currentSection > 0) {
        goToSection(currentSection, true);
    }

    console.log('UI restored to section', currentSection);
}

function createBubbles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 15 + 5;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDelay = Math.random() * 10 + 's';
        bubble.style.animationDuration = (8 + Math.random() * 8) + 's';
        container.appendChild(bubble);
    }
}

// ==========================================
// VIDEO FUNCTIONALITY - 90% Required
// ==========================================
function setupVideo() {
    const uploadZone = document.getElementById('uploadZone');
    const videoInput = document.getElementById('videoInput');
    const video = document.getElementById('courseVideo');

    // Check if pre-packaged video loads successfully
    video.addEventListener('loadedmetadata', () => {
        document.getElementById('totalTime').textContent = formatTime(video.duration);
        video.style.display = 'block';
        uploadZone.style.display = 'none';

        // Restore video position if we have saved progress
        if (maxWatchPct > 0 && video.duration) {
            // Set the current time to slightly before max watched (so user can continue)
            const savedTime = (maxWatchPct / 100) * video.duration;
            video.currentTime = Math.max(0, savedTime - 5); // 5 seconds before max
        }
    });

    // If video fails to load, show upload zone as fallback
    video.addEventListener('error', () => {
        video.style.display = 'none';
        uploadZone.style.display = 'block';
    });

    // Fallback upload handlers
    uploadZone.addEventListener('click', () => videoInput.click());

    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files[0]?.type.startsWith('video/')) {
            loadVideo(e.dataTransfer.files[0]);
        }
    });

    videoInput.addEventListener('change', (e) => {
        if (e.target.files[0]) loadVideo(e.target.files[0]);
    });

    video.addEventListener('timeupdate', () => {
        const currentPct = (video.currentTime / video.duration) * 100;
        document.getElementById('currentBar').style.width = currentPct + '%';
        document.getElementById('currentTime').textContent = formatTime(video.currentTime);

        if (currentPct > maxWatchPct) {
            maxWatchPct = currentPct;
            document.getElementById('watchedBar').style.width = maxWatchPct + '%';
            saveState(); // Save progress
        }

        document.getElementById('watchPct').textContent = Math.floor(maxWatchPct) + '% watched';

        // 90% threshold completion
        if (maxWatchPct >= 90 && !videoWatched) {
            videoWatched = true;
            document.getElementById('completeBadge').classList.add('visible');
            document.getElementById('continueBtn0').disabled = false;
            markComplete(0);
            sendXAPI('completed', 'video');
            saveState();
        }
    });

    video.addEventListener('play', () => sendXAPI('played', 'video'));

    // PREVENT SKIPPING AHEAD - User cannot skip past their max watched position
    video.addEventListener('seeking', () => {
        const seekPct = (video.currentTime / video.duration) * 100;
        if (seekPct > maxWatchPct + 1) {
            video.currentTime = (maxWatchPct / 100) * video.duration;
        }
    });

    // Progress bar click - only allow clicking to watched portions
    document.getElementById('videoTrack').addEventListener('click', (e) => {
        if (!video.duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const clickPct = ((e.clientX - rect.left) / rect.width) * 100;
        if (clickPct <= maxWatchPct) {
            video.currentTime = (clickPct / 100) * video.duration;
        }
    });
}

function loadVideo(file) {
    const video = document.getElementById('courseVideo');
    document.getElementById('uploadZone').style.display = 'none';
    video.src = URL.createObjectURL(file);
    video.style.display = 'block';
    video.controls = true;
}

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}

// ==========================================
// NAVIGATION
// ==========================================
function goToSection(idx, skipSave = false) {
    // Enforce video completion for section 1+
    if (idx === 1 && !videoWatched) {
        alert('Please watch at least 90% of the video to continue.');
        return;
    }

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById('section' + idx).classList.add('active');
    document.querySelectorAll('.nav-btn')[idx].classList.add('active');
    document.querySelectorAll('.nav-btn')[idx].classList.remove('locked');

    currentSection = idx;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!skipSave) {
        saveState();
    }
}

function markComplete(idx) {
    completedSections.add(idx);
    document.querySelectorAll('.nav-btn')[idx].classList.add('completed');
    if (idx < totalSections - 1) {
        document.querySelectorAll('.nav-btn')[idx + 1].classList.remove('locked');
    }
    updateProgress();
    saveState();
}

function updateProgress() {
    const pct = Math.round((completedSections.size / totalSections) * 100);
    document.getElementById('progressPct').textContent = pct + '%';
    document.getElementById('progressBar').style.width = pct + '%';
}

// Nav button clicks
document.querySelectorAll('.nav-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => {
        if (!btn.classList.contains('locked')) goToSection(i);
    });
});

// ==========================================
// TABS - All must be visited
// ==========================================
function switchTab(btn, tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
    btn.classList.add('visited');

    visitedTabs.add(tabId);
    saveState();

    if (visitedTabs.size >= 4) {
        document.getElementById('continueBtn1').disabled = false;
        markComplete(1);
    }
}

// ==========================================
// ACCORDION
// ==========================================
function toggleAccordion(header) {
    header.parentElement.classList.toggle('open');
}

// ==========================================
// SCENARIO
// ==========================================
const scenarioFeedback = {
    1: {
        correct: "CORRECT: Immediate reporting ensures IT can investigate while evidence is fresh and take steps to prevent further damage.",
        wrong: "INCORRECT: Waiting allows potential attackers more time to cause damage. Always report suspicious activity immediately.",
        partial: "PARTIALLY CORRECT: While a virus scan is good, you should report first. IT security needs to know immediately."
    },
    2: {
        correct: "CORRECT: Checking email headers reveals the true sender, and reviewing your sent folder shows if your account sent unauthorized messages.",
        wrong: "INCORRECT: Replying or deleting could destroy evidence and won't help determine if your account was compromised."
    },
    3: {
        correct: "CORRECT: A completely new strong password, MFA, and activity review is the comprehensive approach to securing a compromised account.",
        wrong: "INCORRECT: Similar passwords can be easily guessed if the old one was known. MFA alone isn't sufficient if the password remains compromised."
    }
};

function handleDecision(point, el, result) {
    const choices = el.parentElement.querySelectorAll('.decision-choice');
    choices.forEach(c => c.classList.remove('chosen', 'right', 'wrong'));

    el.classList.add('chosen');
    el.classList.add(result === 'correct' || result === 'partial' ? 'right' : 'wrong');

    const resultBox = document.getElementById('result' + point);
    resultBox.textContent = scenarioFeedback[point][result] || scenarioFeedback[point].wrong;
    resultBox.className = 'decision-result visible ' + (result === 'correct' || result === 'partial' ? 'right' : 'wrong');

    if (result === 'correct' || result === 'partial') {
        scenarioProgress++;
        saveState();

        if (point < 3) {
            setTimeout(() => {
                document.getElementById('dec' + (point + 1)).style.display = 'block';
                document.getElementById('dec' + (point + 1)).scrollIntoView({ behavior: 'smooth' });
            }, 800);
        }
        if (scenarioProgress >= 3) {
            document.getElementById('continueBtn9').disabled = false;
        }
    }
}

// ==========================================
// QUIZ - Randomized Questions & Answers
// ==========================================
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function initQuiz() {
    // Randomly select 5 questions from the bank
    activeQuizQuestions = shuffle(questionBank).slice(0, 5);

    // Shuffle the answer choices for each question
    activeQuizQuestions.forEach(q => {
        q.shuffledChoices = shuffle(q.choices);
    });

    renderQuiz();
}

function renderQuiz() {
    const area = document.getElementById('quizArea');
    area.innerHTML = '';
    userAnswers = {};

    const letters = ['A', 'B', 'C', 'D'];

    activeQuizQuestions.forEach((q, qi) => {
        let choicesHtml = '';
        q.shuffledChoices.forEach((c, ci) => {
            choicesHtml += `
                <div class="quiz-option" data-q="${qi}" data-c="${ci}" onclick="selectAnswer(${qi},${ci})">
                    <span class="option-marker">${letters[ci]}</span>
                    <span>${c.text}</span>
                </div>
            `;
        });

        area.innerHTML += `
            <div class="quiz-question-card" id="qcard${qi}">
                <div class="quiz-q-number">Question ${qi + 1} of 5</div>
                <div class="quiz-q-text">${q.text}</div>
                <div class="quiz-options-list">${choicesHtml}</div>
                <div class="quiz-feedback-box" id="qfb${qi}"></div>
            </div>
        `;
    });

    document.getElementById('quizResults').classList.remove('visible');
    document.getElementById('quizBtns').style.display = 'flex';
}

function selectAnswer(qi, ci) {
    const opts = document.querySelectorAll(`[data-q="${qi}"]`);
    opts.forEach(o => o.classList.remove('picked'));
    opts[ci].classList.add('picked');
    userAnswers[qi] = ci;
}

function submitQuiz() {
    let correct = 0;

    activeQuizQuestions.forEach((q, qi) => {
        const opts = document.querySelectorAll(`[data-q="${qi}"]`);
        const fb = document.getElementById('qfb' + qi);
        const selected = userAnswers[qi];

        opts.forEach(o => o.classList.add('locked'));

        const correctIdx = q.shuffledChoices.findIndex(c => c.correct);

        if (selected !== undefined) {
            if (q.shuffledChoices[selected].correct) {
                correct++;
                opts[selected].classList.add('right');
                fb.className = 'quiz-feedback-box visible right';
                fb.textContent = q.rightFeedback;
            } else {
                opts[selected].classList.add('wrong');
                opts[correctIdx].classList.add('right');
                fb.className = 'quiz-feedback-box visible wrong';
                fb.textContent = q.wrongFeedback;
            }
        } else {
            opts[correctIdx].classList.add('right');
            fb.className = 'quiz-feedback-box visible wrong';
            fb.textContent = 'No answer selected. ' + q.wrongFeedback;
        }
    });

    const score = Math.round((correct / 5) * 100);
    const passed = score >= 80;

    document.getElementById('finalScore').textContent = score + '%';
    document.getElementById('finalScore').className = 'quiz-final-score ' + (passed ? 'pass' : 'fail');
    document.getElementById('resultMessage').textContent = passed
        ? `Congratulations! You passed with ${correct}/5 correct answers!`
        : `You scored ${correct}/5. You need 4/5 (80%) to pass. Please try again.`;

    document.getElementById('quizBtns').style.display = 'none';
    document.getElementById('quizResults').classList.add('visible');

    if (passed) {
        document.getElementById('finishBtn').style.display = 'inline-block';
        markComplete(10);
        sendXAPI('passed', 'quiz', { score });
    } else {
        sendXAPI('failed', 'quiz', { score });
    }
}

function resetQuiz() {
    // Reset scenario for quiz retake
    scenarioProgress = 0;

    // Re-randomize questions AND answer order
    initQuiz();
}

function finishCourse() {
    // Get final quiz score for cmi5 reporting
    const scoreEl = document.getElementById('finalScore');
    const scoreText = scoreEl.textContent;
    const score = parseInt(scoreText);
    const passed = score >= 80;

    // Send cmi5 completion statements
    completeCmi5(passed, score);

    sendXAPI('completed', 'course');

    // Clear saved state on successful completion
    clearState();

    alert('Congratulations! You have successfully completed the Cybersecurity Awareness Training!\n\nYour completion has been recorded.');
}
