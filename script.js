/* =========================================================
   LIFELINK - MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   DATA
========================================================= */

let donors =
    JSON.parse(localStorage.getItem("lifelinkDonors")) || [];

let patients =
    JSON.parse(localStorage.getItem("lifelinkPatients")) || [];

let medicines =
    JSON.parse(localStorage.getItem("lifelinkMedicines")) || [];


/* =========================================================
   PAGE NAVIGATION
========================================================= */

function showPage(pageName) {

    const pages =
        document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.remove("active-page");

    });


    const selectedPage =
        document.getElementById(pageName);


    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    const menuItems =
        document.querySelectorAll(".menu-item");


    menuItems.forEach(function(item) {

        item.classList.remove("active");

        const text =
            item.innerText.toLowerCase();


        if (
            pageName === "dashboard" &&
            text.includes("dashboard")
        ) {

            item.classList.add("active");

        }


        if (
            pageName === "donor" &&
            text.includes("donor")
        ) {

            item.classList.add("active");

        }


        if (
            pageName === "patient" &&
            text.includes("patient")
        ) {

            item.classList.add("active");

        }


        if (
            pageName === "medicine" &&
            text.includes("medicine")
        ) {

            item.classList.add("active");

        }

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   DONOR REGISTRATION
========================================================= */

document
    .getElementById("donorForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const donor = {

            id: Date.now(),

            name:
                document.getElementById("donorName").value.trim(),

            age:
                document.getElementById("donorAge").value,

            gender:
                document.getElementById("donorGender").value,

            bloodGroup:
                document.getElementById("donorBloodGroup").value,

            phone:
                document.getElementById("donorPhone").value.trim(),

            email:
                document.getElementById("donorEmail").value.trim(),

            lastDonation:
                document.getElementById("donorLastDonation").value,

            previousDonations:
                document.getElementById("donorPreviousDonations").value || 0,

            address:
                document.getElementById("donorAddress").value.trim()

        };


        donors.push(donor);


        localStorage.setItem(
            "lifelinkDonors",
            JSON.stringify(donors)
        );


        alert(
            "✅ Donor registered successfully!"
        );


        this.reset();


        updateDashboard();


        showPage("dashboard");

    });


/* =========================================================
   PATIENT REGISTRATION
========================================================= */

document
    .getElementById("patientForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const patient = {

            id: Date.now(),

            name:
                document.getElementById("patientName").value.trim(),

            age:
                document.getElementById("patientAge").value,

            bloodGroup:
                document.getElementById("patientBloodGroup").value,

            units:
                document.getElementById("patientUnits").value,

            hospital:
                document.getElementById("patientHospital").value.trim(),

            requiredDate:
                document.getElementById("patientRequiredDate").value,

            caretakerName:
                document.getElementById("caretakerName").value.trim(),

            relationship:
                document.getElementById("caretakerRelationship").value,

            caretakerPhone:
                document.getElementById("caretakerPhone").value.trim(),

            emergencyContact:
                document.getElementById("emergencyContact").value.trim(),

            additionalInfo:
                document.getElementById("patientAdditionalInfo").value.trim(),

            urgency:
                "Critical"

        };


        patients.push(patient);


        localStorage.setItem(
            "lifelinkPatients",
            JSON.stringify(patients)
        );


        alert(
            "✅ Patient registered successfully!"
        );


        this.reset();


        updateDashboard();


        showPage("dashboard");

    });


/* =========================================================
   DASHBOARD UPDATE
========================================================= */

function updateDashboard() {

    document.getElementById("donorCount").textContent =
        donors.length;

    document.getElementById("patientCount").textContent =
        patients.length;

    document.getElementById("bloodRequestCount").textContent =
        patients.length;

    document.getElementById("medicineCount").textContent =
        medicines.length;

    document.getElementById("heroDonorCount").textContent =
        donors.length;


    displayPatients();

    displayDonors();

    displayMedicines();

}


/* =========================================================
   DISPLAY PATIENTS
========================================================= */

function displayPatients() {

    const container =
        document.getElementById("patientTableBody");


    if (!container) return;


    container.innerHTML = "";


    if (patients.length === 0) {

        container.innerHTML = `

            <div class="empty-dashboard">

                <i class="fa-solid fa-hospital-user"></i>

                <h3>
                    No blood requests yet
                </h3>

                <p>
                    Registered patients will appear here.
                </p>

            </div>

        `;

        return;

    }


    patients.forEach(function(patient) {

        const row =
            document.createElement("div");


        row.className =
            "patient-row";


        const initials =
            getInitials(patient.name);


        row.innerHTML = `

            <div class="patient-info">

                <div class="patient-avatar">
                    ${initials}
                </div>

                <div>

                    <strong>
                        ${escapeHTML(patient.name)}
                    </strong>

                    <small>
                        Age ${patient.age}
                    </small>

                </div>

            </div>


            <span class="blood-type">

                ${escapeHTML(patient.bloodGroup)}

            </span>


            <span>

                ${escapeHTML(patient.hospital)}

            </span>


            <strong>

                ${patient.units} Units

            </strong>


            <span class="urgent">

                <i class="fa-solid fa-circle"></i>

                ${patient.urgency}

            </span>


            <button
                class="details-btn"
                onclick="viewPatient(${patient.id})">

                Details

            </button>

        `;


        container.appendChild(row);

    });

}


/* =========================================================
   DISPLAY DONORS
========================================================= */

function displayDonors() {

    const container =
        document.getElementById("donorTableBody");


    if (!container) return;


    container.innerHTML = "";


    if (donors.length === 0) {

        container.innerHTML = `

            <div class="empty-dashboard">

                <i class="fa-solid fa-users"></i>

                <h3>
                    No donors registered yet
                </h3>

                <p>
                    Registered donors will appear here.
                </p>

            </div>

        `;

        return;

    }


    donors.forEach(function(donor) {

        const row =
            document.createElement("div");


        row.className =
            "patient-row";


        const initials =
            getInitials(donor.name);


        row.innerHTML = `

            <div class="patient-info">

                <div class="patient-avatar">

                    ${initials}

                </div>


                <div>

                    <strong>

                        ${escapeHTML(donor.name)}

                    </strong>

                    <small>

                        ${escapeHTML(donor.email)}

                    </small>

                </div>

            </div>


            <span class="blood-type">

                ${escapeHTML(donor.bloodGroup)}

            </span>


            <span>

                ${escapeHTML(donor.phone)}

            </span>


            <strong>

                ${donor.age}

            </strong>


            <span>

                ${escapeHTML(donor.gender)}

            </span>


            <button
                class="details-btn"
                onclick="viewDonor(${donor.id})">

                Details

            </button>

        `;


        container.appendChild(row);

    });

}


/* =========================================================
   VIEW DONOR DETAILS
========================================================= */

function viewDonor(id) {

    const donor =
        donors.find(function(item) {

            return item.id === id;

        });


    if (!donor) return;


    alert(

        "🩸 DONOR DETAILS\n\n" +

        "Name: " + donor.name + "\n" +

        "Age: " + donor.age + "\n" +

        "Gender: " + donor.gender + "\n" +

        "Blood Group: " + donor.bloodGroup + "\n" +

        "Phone: " + donor.phone + "\n" +

        "Email: " + donor.email + "\n" +

        "Previous Donations: " +
        donor.previousDonations + "\n\n" +

        "Address: " +
        donor.address

    );

}


/* =========================================================
   VIEW PATIENT DETAILS
========================================================= */

function viewPatient(id) {

    const patient =
        patients.find(function(item) {

            return item.id === id;

        });


    if (!patient) return;


    alert(

        "🏥 PATIENT DETAILS\n\n" +

        "Patient: " +
        patient.name + "\n" +

        "Age: " +
        patient.age + "\n" +

        "Blood Group: " +
        patient.bloodGroup + "\n" +

        "Units Required: " +
        patient.units + "\n" +

        "Hospital: " +
        patient.hospital + "\n" +

        "Required Date: " +
        patient.requiredDate + "\n\n" +

        "CARETAKER\n" +

        "Name: " +
        patient.caretakerName + "\n" +

        "Relationship: " +
        patient.relationship + "\n" +

        "Phone: " +
        patient.caretakerPhone + "\n" +

        "Emergency: " +
        patient.emergencyContact + "\n\n" +

        "Additional Information:\n" +
        patient.additionalInfo

    );

}


/* =========================================================
   MEDICINE REMINDER
========================================================= */

function addMedicine() {

    const name =
        document.getElementById("medicineName").value.trim();

    const dosage =
        document.getElementById("dosage").value.trim();

    const time =
        document.getElementById("medicineTime").value;

    const frequency =
        document.getElementById("frequency").value;

    const startDate =
        document.getElementById("startDate").value;

    const endDate =
        document.getElementById("endDate").value;

    const instructions =
        document
            .getElementById("medicineInstructions")
            .value
            .trim();


    if (
        name === "" ||
        dosage === "" ||
        time === "" ||
        frequency === ""
    ) {

        alert(
            "Please enter medicine name, dosage, time and frequency."
        );

        return;

    }


    const medicine = {

        id: Date.now(),

        name: name,

        dosage: dosage,

        time: time,

        frequency: frequency,

        startDate: startDate,

        endDate: endDate,

        instructions: instructions

    };


    medicines.push(medicine);


    localStorage.setItem(
        "lifelinkMedicines",
        JSON.stringify(medicines)
    );


    displayMedicines();


    updateDashboard();


    clearMedicineForm();


    if ("Notification" in window) {

        if (Notification.permission === "default") {

            Notification.requestPermission();

        }

    }

}


/* =========================================================
   DISPLAY MEDICINES
========================================================= */

function displayMedicines() {

    const container =
        document.getElementById("medicineList");


    if (!container) return;


    if (medicines.length === 0) {

        container.innerHTML = `

            <div class="empty-medicine">

                <div class="empty-icon">

                    <i class="fa-solid fa-pills"></i>

                </div>

                <h3>
                    No medicines added
                </h3>

                <p>
                    Add your first medicine reminder above.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    medicines.forEach(function(medicine) {

        const card =
            document.createElement("div");


        card.className =
            "medicine-reminder-card";


        card.innerHTML = `

            <div class="medicine-big-icon">

                <i class="fa-solid fa-pills"></i>

            </div>


            <div class="medicine-reminder-info">

                <h3>
                    ${escapeHTML(medicine.name)}
                </h3>

                <p>

                    ${escapeHTML(medicine.dosage)}

                    •

                    ${escapeHTML(medicine.frequency)}

                </p>


                ${
                    medicine.instructions
                    ?
                    `<p>

                        <i class="fa-solid fa-circle-info"></i>

                        ${escapeHTML(medicine.instructions)}

                    </p>`
                    :
                    ""
                }

            </div>


            <div class="medicine-time">

                <strong>

                    ${formatTime(medicine.time)}

                </strong>

                <span>
                    Scheduled time
                </span>

            </div>


            <div>

                <span class="medicine-status status-upcoming">

                    Upcoming

                </span>


                <button
                    class="medicine-delete"
                    onclick="deleteMedicine(${medicine.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


/* =========================================================
   FORMAT TIME
========================================================= */

function formatTime(time) {

    if (!time) return "";


    const parts =
        time.split(":");


    let hour =
        parseInt(parts[0]);


    const minute =
        parts[1];


    const period =
        hour >= 12
        ? "PM"
        : "AM";


    hour =
        hour % 12 || 12;


    return `${hour}:${minute} ${period}`;

}


/* =========================================================
   DELETE MEDICINE
========================================================= */

function deleteMedicine(id) {

    medicines =
        medicines.filter(function(medicine) {

            return medicine.id !== id;

        });


    localStorage.setItem(
        "lifelinkMedicines",
        JSON.stringify(medicines)
    );


    displayMedicines();

    updateDashboard();

}


/* =========================================================
   CLEAR MEDICINE FORM
========================================================= */

function clearMedicineForm() {

    document.getElementById("medicineName").value = "";

    document.getElementById("dosage").value = "";

    document.getElementById("medicineTime").value = "";

    document.getElementById("frequency").value = "";

    document.getElementById("startDate").value = "";

    document.getElementById("endDate").value = "";

    document.getElementById("medicineInstructions").value = "";

}


/* =========================================================
   MEDICINE REMINDER CHECK
========================================================= */

setInterval(function() {

    checkMedicineReminders();

}, 30000);


function checkMedicineReminders() {

    const now =
        new Date();


    const currentHour =
        String(now.getHours()).padStart(2, "0");


    const currentMinute =
        String(now.getMinutes()).padStart(2, "0");


    const currentTime =
        `${currentHour}:${currentMinute}`;


    medicines.forEach(function(medicine) {

        if (medicine.time === currentTime) {

            showMedicineNotification(medicine);

        }

    });

}


/* =========================================================
   MEDICINE NOTIFICATION
========================================================= */

function showMedicineNotification(medicine) {

    const message =
        `Time to take ${medicine.name} (${medicine.dosage})`;


    if (
        "Notification" in window &&
        Notification.permission === "granted"
    ) {

        new Notification(
            "💊 Medicine Reminder",
            {
                body: message
            }
        );

    }


    alert(
        "💊 MEDICINE REMINDER\n\n" +
        message
    );

}


/* =========================================================
   SEARCH
========================================================= */

document
    .getElementById("searchInput")
    .addEventListener("input", function() {

        const query =
            this.value.toLowerCase().trim();


        const patientRows =
            document.querySelectorAll(
                "#patientTableBody .patient-row"
            );


        patientRows.forEach(function(row) {

            const text =
                row.innerText.toLowerCase();


            row.style.display =
                text.includes(query)
                ? "grid"
                : "none";

        });


        const donorRows =
            document.querySelectorAll(
                "#donorTableBody .patient-row"
            );


        donorRows.forEach(function(row) {

            const text =
                row.innerText.toLowerCase();


            row.style.display =
                text.includes(query)
                ? "grid"
                : "none";

        });

    });


/* =========================================================
   UTILITIES
========================================================= */

function getInitials(name) {

    if (!name) return "U";


    const words =
        name.trim().split(" ");


    if (words.length === 1) {

        return words[0]
            .substring(0, 2)
            .toUpperCase();

    }


    return (
        words[0][0] +
        words[words.length - 1][0]
    ).toUpperCase();

}


/*
   Prevent HTML injection when displaying
   user-entered information.
*/

function escapeHTML(value) {

    if (!value) return "";


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   INITIAL LOAD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateDashboard();

    }
);