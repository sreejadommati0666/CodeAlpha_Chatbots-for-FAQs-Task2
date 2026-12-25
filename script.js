// College Frequently Asked Questions

const faqs = [
    {
        question: "What are the college timings?",
        answer: "Our college timings are 9 AM to 4 PM."
    },
    {
        question: "What courses are available?",
        answer: "We offer Engineering, Computer Science, Electronics and other courses. Please check the college prospectus for the official list."
    },
    {
        question: "What are the college fees?",
        answer: "The fee depends on the course. Please contact the college office for the latest fee details."
    },
    {
        question: "Where is the college located?",
        answer: "Please check the college's official website for its address and location."
    },
    {
        question: "How can I contact the college?",
        answer: "You can contact the college office through its official phone number or email."
    },
    {
        question: "Is hostel facility available?",
        answer: "Please contact the college administration to confirm hostel availability."
    },
    {
        question: "What documents are required for admission?",
        answer: "Common documents include marksheets, transfer certificate, identity proof and passport-size photographs. Confirm the exact list with the admission office."
    },
    {
        question: "When does the college start?",
        answer: "Please check the official academic calendar for the latest opening date."
    }
];

// NLP preprocessing

function preprocess(text) {

    const stopWords = [
        "is", "are", "the", "a", "an",
        "what", "when", "where", "how",
        "do", "does", "can", "i", "to",
        "of", "for", "in", "on", "our",
        "your", "me", "please", "tell"
    ];

    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(word =>
            word.length > 1 && !stopWords.includes(word)
        );
}

// Cosine similarity

function cosineSimilarity(text1, text2) {

    const words1 = preprocess(text1);
    const words2 = preprocess(text2);

    const allWords = [...new Set([...words1, ...words2])];

    if (allWords.length === 0) return 0;

    const vector1 = allWords.map(word =>
        words1.filter(w => w === word).length
    );

    const vector2 = allWords.map(word =>
        words2.filter(w => w === word).length
    );

    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;

    for (let i = 0; i < allWords.length; i++) {
        dotProduct += vector1[i] * vector2[i];
        magnitude1 += vector1[i] ** 2;
        magnitude2 += vector2[i] ** 2;
    }

    if (magnitude1 === 0 || magnitude2 === 0) {
        return 0;
    }

    return dotProduct /
        (Math.sqrt(magnitude1) * Math.sqrt(magnitude2));
}

// Find the best matching FAQ

function getAnswer(userQuestion) {

    let bestScore = 0;
    let bestAnswer = "";

    for (const faq of faqs) {

        const score = cosineSimilarity(
            userQuestion,
            faq.question
        );

        if (score > bestScore) {
            bestScore = score;
            bestAnswer = faq.answer;
        }
    }

    if (bestScore < 0.35) {
        return "Sorry, I could not understand your question. Please try asking about college timings, courses, fees or admission.";
    }

    return bestAnswer;
}

// Display chat messages

function addMessage(message, className) {

    const chatBox = document.getElementById("chatBox");

    const messageDiv = document.createElement("div");

    messageDiv.className = className;
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send user question

function sendMessage() {

    const input = document.getElementById("userInput");

    const question = input.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user-message");

    const answer = getAnswer(question);

    addMessage(answer, "bot-message");

    input.value = "";
}

// Send message using Enter key

document.getElementById("userInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    });
