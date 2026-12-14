const tips = {
    phishing: [
        "Check the sender's email address.",
        "Avoid clicking suspicious links.",
        "Never share personal information through unknown emails.",
        "Be careful with urgent or threatening messages."
    ],

    password: [
        "Use long and unique passwords.",
        "Never reuse the same password everywhere.",
        "Enable two-factor authentication.",
        "Never share your password."
    ],

    browsing: [
        "Use HTTPS websites.",
        "Avoid downloading files from unknown sources.",
        "Keep your browser updated.",
        "Be careful with suspicious pop-ups."
    ],

    privacy: [
        "Limit the personal information you share online.",
        "Review your privacy settings.",
        "Avoid sharing sensitive information publicly.",
        "Use multi-factor authentication."
    ]
};

// Display security tips
function showTips(category) {
    const result = document.getElementById("tips-result");

    if (!result || !tips[category]) return;

    result.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = category.toUpperCase() + " SECURITY TIPS";
    result.appendChild(title);

    const list = document.createElement("ul");

    tips[category].forEach(tip => {
        const item = document.createElement("li");
        item.textContent = tip;
        list.appendChild(item);
    });

    result.appendChild(list);
}

// Quiz questions - 18 Questions
const questions = [
    {
        question: "What is phishing?",
        answers: [
            "A type of computer",
            "A fraudulent attempt to steal information",
            "A programming language"
        ],
        correct: 1
    },
    {
        question: "Which password is safer?",
        answers: [
            "123456",
            "password",
            "T9#mP2!vL8"
        ],
        correct: 2
    },
    {
        question: "What should you do with a suspicious link?",
        answers: [
            "Click immediately",
            "Share it with friends",
            "Avoid clicking and verify it"
        ],
        correct: 2
    },
    {
        question: "What does HTTPS indicate?",
        answers: [
            "A secure connection",
            "A dangerous website",
            "A computer virus"
        ],
        correct: 0
    },
    {
        question: "What is malware?",
        answers: [
            "A security update",
            "Malicious software",
            "A web browser"
        ],
        correct: 1
    },
    {
        question: "What is the purpose of a firewall?",
        answers: [
            "To increase screen brightness",
            "To create passwords",
            "To monitor and control network traffic"
        ],
        correct: 2
    },
    {
        question: "What does antivirus software do?",
        answers: [
            "Detects and helps remove malicious software",
            "Improves internet speed",
            "Creates websites"
        ],
        correct: 0
    },
    {
        question: "What is two-factor authentication (2FA)?",
        answers: [
            "Using two computers",
            "An extra layer of account security",
            "Sharing two passwords"
        ],
        correct: 1
    },
    {
        question: "What should you do if you receive an unexpected attachment?",
        answers: [
            "Open it immediately",
            "Forward it to everyone",
            "Verify the sender before opening it"
        ],
        correct: 2
    },
    {
        question: "What is a computer virus?",
        answers: [
            "A type of malicious program",
            "A computer component",
            "An operating system"
        ],
        correct: 0
    },
    {
        question: "Why are software updates important?",
        answers: [
            "They delete all files",
            "They fix bugs and security vulnerabilities",
            "They disable the internet"
        ],
        correct: 1
    },
    {
        question: "What is a VPN?",
        answers: [
            "A type of antivirus",
            "A programming language",
            "A tool that creates an encrypted network connection"
        ],
        correct: 2
    },
    {
        question: "What is social engineering?",
        answers: [
            "Manipulating people to reveal information",
            "Building social media websites",
            "Repairing computers"
        ],
        correct: 0
    },
    {
        question: "What should you do when using public Wi-Fi?",
        answers: [
            "Share your passwords",
            "Avoid sensitive activities on untrusted networks",
            "Disable all security settings"
        ],
        correct: 1
    },
    {
        question: "What is ransomware?",
        answers: [
            "A type of web browser",
            "A password manager",
            "Malware that locks or encrypts data and demands payment"
        ],
        correct: 2
    },
    {
        question: "What is the principle of least privilege?",
        answers: [
            "Giving users only the access they need",
            "Giving everyone administrator access",
            "Sharing all account passwords"
        ],
        correct: 0
    },
    {
        question: "Why should you back up your data?",
        answers: [
            "To make files public",
            "To recover data if it is lost or damaged",
            "To remove security updates"
        ],
        correct: 1
    },
    {
        question: "What is the best way to protect personal information online?",
        answers: [
            "Share everything publicly",
            "Use the same password everywhere",
            "Limit what you share and review privacy settings"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let totalScore = 0;
let answered = false;

// Load question
function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("feedback").textContent = "";
    document.getElementById("feedback").className = "";

    const answersContainer = document.getElementById("answers");
    answersContainer.innerHTML = "";

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");

        btn.textContent = answer;
        btn.className = "answer-btn";

        btn.onclick = () => checkAnswer(index);

        answersContainer.appendChild(btn);
    });

    document.getElementById("next-question").style.display =
        "none";
}

// Check answer
function checkAnswer(index) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    const feedback = document.getElementById("feedback");

    const buttons =
        document.querySelectorAll(".answer-btn");

    buttons.forEach((btn, i) => {
        btn.disabled = true;

        if (i === q.correct) {
            btn.classList.add("correct");
        } else if (i === index) {
            btn.classList.add("wrong");
        }
    });

    if (index === q.correct) {
        totalScore++;

        feedback.textContent =
            "Correct! Well done.";

        feedback.className = "correct-feedback";

    } else {
        feedback.textContent =
            "Incorrect! Correct answer: " +
            q.answers[q.correct];

        feedback.className = "wrong-feedback";
    }

    document.getElementById("score").textContent =
        "Score: " + totalScore;

    document.getElementById("next-question").style.display =
        "block";
}

// Next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showFinalResult();
    }
}

// Final result
function showFinalResult() {
    const percentage = Math.round(
        (totalScore / questions.length) * 100
    );

    document.getElementById("question").textContent =
        "Quiz Completed!";

    document.getElementById("answers").innerHTML = "";

    let message = "";

    if (percentage === 100) {
        message =
            "Excellent! You are a Cybersecurity Expert!";
    } else if (percentage >= 60) {
        message =
            "Good job! Keep learning about cybersecurity.";
    } else {
        message =
            "Keep practicing! Stay safe online.";
    }

    const feedback = document.getElementById("feedback");

    feedback.textContent =
        "Your score: " + totalScore +
        " / " + questions.length +
        " (" + percentage + "%). " + message;

    feedback.className = "correct-feedback";

    document.getElementById("progress-bar").style.width =
        "100%";

    const nextButton =
        document.getElementById("next-question");

    nextButton.textContent = "Restart Quiz";
    nextButton.style.display = "block";
    nextButton.onclick = restartQuiz;
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    totalScore = 0;

    document.getElementById("score").textContent =
        "Score: 0";

    const nextButton =
        document.getElementById("next-question");

    nextButton.textContent = "Next Question";
    nextButton.onclick = nextQuestion;

    loadQuestion();
}

// Start quiz
loadQuestion();


async function sendMessage(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const feedback = document.getElementById("contact-feedback");
    const submitButton = form.querySelector('button[type="submit"]');

    if (form.dataset.submitting === "true") return;

    // Get Turnstile token
    const token = form.querySelector(
        '[name="cf-turnstile-response"]'
    )?.value;

    if (!token) {
        feedback.textContent = "Please complete the security verification.";
        return;
    }

    form.dataset.submitting = "true";
    submitButton.disabled = true;
    submitButton.textContent = "Verifying...";
    feedback.textContent = "";

    try {
        // Verify token on Cloudflare Pages Function
        const verification = await fetch("/api/verify-turnstile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ token })
        });

        const result = await verification.json();

        if (!verification.ok || !result.success) {
            feedback.textContent = "Security verification failed. Please try again.";
            if (window.turnstile) turnstile.reset();
            return;
        }

        // Send message to Formspree
        submitButton.textContent = "Sending...";

        const response = await fetch("https://formspree.io/f/xzegeveq", {
            method: "POST",
            body: new FormData(form),
            headers: {
                Accept: "application/json"
            }
        });

        if (!response.ok) {
            feedback.textContent = "Sorry, your message could not be sent. Please try again.";
            return;
        }

        feedback.textContent = "Thank you! Your message has been sent.";
        form.reset();

        if (window.turnstile) turnstile.reset();

    } catch (error) {
        feedback.textContent = "Unable to send your message. Please try again.";
    } finally {
        form.dataset.submitting = "false";
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
}

// Cyber Threats Library Search

const threatSearch = document.getElementById("threatSearch");

if (threatSearch) {
    const threatCards = document.querySelectorAll(".threat-card");
    const threatCount = document.getElementById("threatCount");
    const noThreats = document.getElementById("noThreats");

    threatSearch.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();
        let visibleCount = 0;

        threatCards.forEach(card => {
            const matches = card.textContent.toLowerCase().includes(searchValue);

            card.style.display = matches ? "" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        threatCount.textContent = `Showing ${visibleCount} threats`;

        noThreats.hidden = visibleCount !== 0;
    });
}

// Threat Details Modal

const threatModal = document.getElementById("threatModal");
const closeModal = document.getElementById("closeModal");

const threatDetails = {
    "Phishing": {
        icon: "🎣",
        description: "Phishing is a cyberattack where criminals use fake emails, messages, or websites to trick people into sharing sensitive information.",
        signs: "Unexpected messages, suspicious links, spelling mistakes, and urgent requests for personal information.",
        protection: "Check the sender, avoid suspicious links, never share passwords, and use multi-factor authentication."
    },

    "Malware": {
        icon: "🦠",
        description: "Malware is software designed to harm devices, steal information, or access systems without permission.",
        signs: "Unexpected pop-ups, unusual device behavior, unknown applications, or security warnings.",
        protection: "Keep your software updated, use trusted security tools, and download files only from trusted sources."
    },

    "Ransomware": {
        icon: "🔒",
        description: "Ransomware is a type of malware that blocks access to files or systems and demands payment.",
        signs: "Files becoming inaccessible, unexpected ransom messages, or unusual file changes.",
        protection: "Keep backups, update your system, avoid suspicious attachments, and use security software."
    },

    "Social Engineering": {
        icon: "🎭",
        description: "Social engineering manipulates people into revealing confidential information or performing unsafe actions.",
        signs: "Someone creating urgency, pretending to be trusted, or asking for confidential information.",
        protection: "Verify identities, take time before responding, and never share confidential information with unknown people."
    },

    "Spyware": {
        icon: "🕵️",
        description: "Spyware is software that secretly monitors user activity and may collect personal information.",
        signs: "Unknown applications, unusual permissions, or unexpected changes to device settings.",
        protection: "Review app permissions, install trusted software, and keep your device updated."
    },

    "DDoS Attacks": {
    icon: "🌐",
    description: "A DDoS attack attempts to make an online service unavailable by overwhelming it with traffic.",
    signs: "A website or online service becoming unusually slow or unavailable.",
    protection: "Use reliable hosting, traffic monitoring, and professional DDoS protection services."
},

"Adware": {
    icon: "📢",
    description: "Adware is software that displays unwanted advertisements.",
    signs: "Frequent pop-up ads, browser redirects, and unknown extensions.",
    protection: "Download apps from trusted sources and review browser extensions."
},


"Trojan Horse": {
    icon: "🐴",
    description: "A Trojan Horse is malicious software disguised as a legitimate program.",
    signs: "Unexpected applications and unusual system activity.",
    protection: "Avoid unknown downloads and use trusted security software."
},

"Worms": {
    icon: "🐛",
    description: "A worm is malware that can spread between devices or systems.",
    signs: "Unusual network activity and unexpected system slowdowns.",
    protection: "Keep systems updated and use network security tools."
},

"Rootkits": {
    icon: "🛡️",
    description: "Rootkits are malicious tools designed to hide unauthorized activity.",
    signs: "Unusual system behavior and security tools that stop working correctly.",
    protection: "Keep your operating system updated and use reputable security tools."
},

"Keyloggers": {
    icon: "⌨️",
    description: "A keylogger records keyboard input and may capture sensitive information.",
    signs: "Unknown software or unexpected account activity.",
    protection: "Use trusted software and enable multi-factor authentication."
},

"Man-in-the-Middle": {
    icon: "🕸️",
    description: "An attack where someone secretly intercepts communication between two parties.",
    signs: "Unexpected security warnings or suspicious network connections.",
    protection: "Use secure websites and avoid untrusted public Wi-Fi."
},

"Password Attacks": {
    icon: "🔑",
    description: "Attempts to gain unauthorized access to accounts using stolen or guessed passwords.",
    signs: "Unexpected login alerts and unfamiliar account activity.",
    protection: "Use unique passwords and multi-factor authentication."
},

"SQL Injection": {
    icon: "💉",
    description: "A web vulnerability that can allow unauthorized access to database information.",
    signs: "Unexpected website errors or unusual database behavior.",
    protection: "Developers should use parameterized queries and validate input."
},

"Cross-Site Scripting (XSS)": {
    icon: "🌐",
    description: "A web vulnerability that allows malicious scripts to run in another user's browser.",
    signs: "Unexpected page behavior or suspicious content.",
    protection: "Developers should encode output and validate input."
},

"DNS Spoofing": {
    icon: "📡",
    description: "An attack that misleads a device into connecting to an incorrect website address.",
    signs: "Unexpected redirects or websites that look different from the real ones.",
    protection: "Check website addresses and use trusted DNS services."
},

"Identity Theft": {
    icon: "🪪",
    description: "Using another person's personal information without permission.",
    signs: "Unfamiliar account activity or unexpected account notifications.",
    protection: "Protect personal information and enable multi-factor authentication."
},

"Insider Threats": {
    icon: "👤",
    description: "A security risk caused by someone inside an organization misusing access or accidentally exposing information.",
    signs: "Unusual access patterns or unexpected sharing of confidential information.",
    protection: "Use access controls and security awareness training."
},

"Zero-Day Vulnerabilities": {
    icon: "⚠️",
    description: "A software weakness that has not yet been fixed by its developer.",
    signs: "Security alerts about newly discovered software weaknesses.",
    protection: "Install security updates promptly and use reputable security software."
},

"Supply Chain Attacks": {
    icon: "🔗",
    description: "An attack that targets an organization through a supplier or software component.",
    signs: "Unexpected software updates or unusual activity involving trusted services.",
    protection: "Use trusted software sources and review supplier security."
}


}; // نهاية threatDetails
if (threatModal && closeModal) {
    const cards = document.querySelectorAll(".threat-card");

    cards.forEach(card => {
        card.style.cursor = "pointer";

        card.addEventListener("click", function () {
            const title = this.querySelector("h3")?.textContent.trim();
            const details = threatDetails[title];

            if (!details) return;

            document.getElementById("modalIcon").textContent = details.icon;
            document.getElementById("modalTitle").textContent = title;
            document.getElementById("modalDescription").textContent = details.description;
            document.getElementById("modalSigns").textContent = details.signs;
            document.getElementById("modalProtection").textContent = details.protection;

            threatModal.style.display = "flex";
        });
    });

    closeModal.addEventListener("click", function () {
        threatModal.style.display = "none";
    });

    threatModal.addEventListener("click", function (event) {
        if (event.target === threatModal) {
            threatModal.style.display = "none";
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            threatModal.style.display = "none";
        }
    });
}
// Dark / Light Mode

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("cybernexTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙 Dark Mode";
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("cybernexTheme", "light");
            themeToggle.textContent = "🌙 Dark Mode";
        } else {
            localStorage.setItem("cybernexTheme", "dark");
            themeToggle.textContent = "☀️ Light Mode";
        }

    });
}