// ==========================
// Loader
// ==========================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1500);

});


// ==========================
// Dark Mode
// ==========================

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

function darkMode() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

}


// ==========================
// Statistics
// ==========================

let patientCount = Number(localStorage.getItem("patients")) || 0;
let volunteerCount = Number(localStorage.getItem("volunteers")) || 0;
let appointmentCount = Number(localStorage.getItem("appointments")) || 0;
let requestCount = Number(localStorage.getItem("requests")) || 0;

updateCounters();

function updateCounters() {

    document.getElementById("patients").innerHTML = patientCount;

    document.getElementById("volunteers").innerHTML = volunteerCount;

    document.getElementById("appointments").innerHTML = appointmentCount;

    document.getElementById("requests").innerHTML = requestCount;

}


// ==========================
// Toast Notification
// ==========================

function showToast(message) {

    let toast = document.createElement("div");

    toast.className = "toast-box";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    toast.style.display = "block";

    setTimeout(() => {

        toast.remove();

    }, 3000);

}


// ==========================
// Patient Support Form
// ==========================

let patientForm = document.getElementById("patientForm");

if (patientForm) {

    patientForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value;

        let email = document.getElementById("email").value;

        let phone = document.getElementById("phone").value;

        let category = document.getElementById("category").value;

        let issue = document.getElementById("issue").value;

        let priority = "Low";

        let recommendation = "Stay hydrated and monitor symptoms.";

        let text = issue.toLowerCase();

        if (
            text.includes("chest pain") ||
            text.includes("breathing") ||
            text.includes("accident")
        ) {

            priority = "High";

            recommendation =
                "Seek immediate medical attention.";

        }

        else if (
            text.includes("fever") ||
            text.includes("headache") ||
            text.includes("vomiting")
        ) {

            priority = "Medium";

            recommendation =
                "Consult a doctor within 24 hours.";

        }


        document.getElementById("summary").innerHTML = `

        <div class="alert alert-success mt-4">

        <h4>🧠 AI Summary</h4>

        <p><b>Name:</b> ${name}</p>

        <p><b>Email:</b> ${email}</p>

        <p><b>Phone:</b> ${phone}</p>

        <p><b>Category:</b> ${category}</p>

        <p><b>Issue:</b> ${issue}</p>

        <p><b>Priority:</b> ${priority}</p>

        <p><b>Recommendation:</b> ${recommendation}</p>

        </div>

        `;


        patientCount++;

        requestCount++;

        localStorage.setItem("patients", patientCount);

        localStorage.setItem("requests", requestCount);

        updateCounters();

        showToast("✅ Request submitted successfully");

        patientForm.reset();

    });

}


// ==========================
// Volunteer Registration
// ==========================

let volunteerForm = document.getElementById("volunteerForm");

if (volunteerForm) {

    volunteerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        volunteerCount++;

        localStorage.setItem("volunteers", volunteerCount);

        updateCounters();

        showToast("🎉 Volunteer Registered Successfully");

        volunteerForm.reset();

    });

}


// ==========================
// Appointment Booking
// ==========================

let appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        appointmentCount++;

        localStorage.setItem("appointments", appointmentCount);

        updateCounters();

        let appointmentId =
            "JR-" +
            Math.floor(Math.random() * 100000);

        document.getElementById("appointmentId").innerHTML =

            `Appointment ID : <span style="color:green">${appointmentId}</span>`;

        showToast("📅 Appointment Booked Successfully");

        appointmentForm.reset();

    });

}


// ==========================
// Counter Animation
// ==========================

function animateValue(id, start, end, duration) {

    let range = end - start;

    let current = start;

    let increment = end > start ? 1 : -1;

    let stepTime = Math.abs(Math.floor(duration / range));

    let obj = document.getElementById(id);

    let timer = setInterval(function () {

        current += increment;

        obj.innerHTML = current;

        if (current == end) {

            clearInterval(timer);

        }

    }, stepTime);

}


// ==========================
// Start Counter Animation
// ==========================

animateValue("patients", 0, patientCount, 1000);

animateValue("volunteers", 0, volunteerCount, 1000);

animateValue("appointments", 0, appointmentCount, 1000);

animateValue("requests", 0, requestCount, 1000);

const ctx = document.getElementById('myChart');

if(ctx){

new Chart(ctx, {

type: 'bar',

data: {

labels: [
'Patients',
'Volunteers',
'Appointments',
'Requests'
],

datasets: [{

label: 'Jarurat Care Statistics',

data: [
patientCount,
volunteerCount,
appointmentCount,
requestCount
],

borderWidth: 1

}]

},

options: {

scales: {

y: {

beginAtZero: true

}

}

}

});

}