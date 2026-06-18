// ======================================
// Jarurat Care AI Chatbot
// ======================================

function chatbot() {

    let question =
        document.getElementById("question")
        .value
        .toLowerCase()
        .trim();

    let answer = "";



    // Greetings

    if (
        question.includes("hello") ||
        question.includes("hi") ||
        question.includes("hey")
    ) {

        answer =
            "👋 Hello! Welcome to Jarurat Care AI. How can I help you today?";

    }



    // Volunteer

    else if (
        question.includes("volunteer")
    ) {

        answer =
            "🤝 You can register using the Volunteer Registration Form available on this page.";

    }



    // Appointment

    else if (
        question.includes("appointment")
    ) {

        answer =
            "📅 You can book an appointment using the Appointment section. A unique appointment ID will be generated automatically.";

    }



    // Contact

    else if (
        question.includes("contact")
    ) {

        answer =
            "📞 Contact us at support@jaruratcare.org";

    }



    // Services

    else if (
        question.includes("services")
    ) {

        answer =
            "🏥 We provide healthcare support, volunteer assistance, emergency response and appointment booking.";

    }



    // Emergency

    else if (
        question.includes("emergency") ||
        question.includes("chest pain") ||
        question.includes("breathing")
    ) {

        answer =
            "🚨 This appears to be an emergency. Please seek immediate medical attention or contact emergency services.";

    }



    // Fever

    else if (
        question.includes("fever")
    ) {

        answer =
            "🌡️ For persistent fever, consult a doctor within 24 hours and stay hydrated.";

    }



    // Headache

    else if (
        question.includes("headache")
    ) {

        answer =
            "💊 Mild headaches can be managed with rest and hydration. Persistent headaches require medical consultation.";

    }



    // Mental Health

    else if (
        question.includes("stress") ||
        question.includes("anxiety") ||
        question.includes("mental")
    ) {

        answer =
            "🧠 Mental health is important. Please consult a healthcare professional if symptoms persist.";

    }



    // Thanks

    else if (
        question.includes("thank")
    ) {

        answer =
            "😊 You're welcome! Stay healthy and take care.";

    }



    // Default response

    else {

        answer =
            "🤖 Sorry, I couldn't understand your question. Try asking about appointments, volunteers, services, fever, or emergency support.";

    }



    // Typing Effect

    typingEffect(answer);

}



// ======================================
// Typing Animation
// ======================================

function typingEffect(text) {

    let output =
        document.getElementById("answer");

    output.innerHTML = "";

    let i = 0;

    let interval = setInterval(() => {

        output.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(interval);

        }

    }, 30);

}



// ======================================
// Welcome Message
// ======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        let output =
            document.getElementById("answer");

        if (output) {

            output.innerHTML =
                "👋 Welcome! Ask me about appointments, volunteers, healthcare services or emergency support.";

        }

    }, 2500);

});



// ======================================
// Enter Key Support
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    let input =
        document.getElementById("question");

    if (input) {

        input.addEventListener("keypress", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                chatbot();

            }

        });

    }

});