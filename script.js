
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

function sendMessage(event) {
    event.preventDefault();

    document.getElementById("contact-feedback").textContent =
        "Thank you! Your message has been received.";

    event.target.reset();
}
const result = document.getElementById("tips-result");