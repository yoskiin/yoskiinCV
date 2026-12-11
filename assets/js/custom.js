const form = document.getElementById("feedback-form");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const results = document.getElementById("form-results");

const fields = form.querySelectorAll("input");

function validateField(field) {
    const value = field.value.trim();

    if (value === "") {
        return "This field is required";
    }

    if (field.id === "firstName" || field.id === "lastName") {
        if (!/^\p{L}+$/u.test(value)) {
            return "Only letters are allowed";
        }
    }

    if (field.id === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Invalid email address";
        }
    }

    if (field.id === "phone") {
        if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
            return "Use format +370 6xx xxxxx";
        }
    }

    if (field.id.startsWith("rating")) {
        const rating = Number(value);

        if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
            return "Enter a number from 1 to 10";
        }
    }

    return "";
}

function showError(field, message) {
    let error = field.parentElement.querySelector(".error-text");

    if (!error) {
        error = document.createElement("div");
        error.className = "error-text";
        field.parentElement.appendChild(error);
    }

    error.textContent = message;
    field.classList.toggle("invalid", message !== "");
}

function checkForm() {
    const valid = Array.from(fields).every(
        field => validateField(field) === ""
    );

    submitBtn.disabled = !valid;
}

function formatPhone(field) {
    let digits = field.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        field.value = "";
        return;
    }

    field.value = "+370 " + digits.slice(0, 3);

    if (digits.length > 3) {
        field.value += " " + digits.slice(3);
    }
}

fields.forEach(field => {
    field.addEventListener("input", () => {

        if (field.id === "phone") {
            formatPhone(field);
        }

        showError(field, validateField(field));
        checkForm();
    });
});

form.addEventListener("submit", event => {
    event.preventDefault();

    checkForm();

    if (submitBtn.disabled) {
        return;
    }

    const data = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value.trim(),
        rating1: Number(document.getElementById("rating1").value),
        rating2: Number(document.getElementById("rating2").value),
        rating3: Number(document.getElementById("rating3").value)
    };

    console.log(data);

    const average = (
        (data.rating1 + data.rating2 + data.rating3) / 3
    ).toFixed(2);

    results.replaceChildren();

    const lines = [
        "First name: " + data.firstName,
        "Last name: " + data.lastName,
        "Email: " + data.email,
        "Phone number: " + data.phone,
        "Address: " + data.address,
        "Website design: " + data.rating1,
        "Ease of navigation: " + data.rating2,
        "Quality of content: " + data.rating3,
        data.firstName + " " + data.lastName + ": " + average
    ];

    lines.forEach(line => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        results.appendChild(paragraph);
    });
});

clearBtn.addEventListener("click", () => {
    form.reset();
    results.replaceChildren();

    fields.forEach(field => {
        showError(field, "");
    });

    checkForm();
});

checkForm();