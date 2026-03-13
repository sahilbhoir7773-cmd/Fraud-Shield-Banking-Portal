/* ================= LOGIN FUNCTION ================= */

function login() {
    const username = document.getElementById("user").value.trim();
    const password = document.getElementById("pass").value.trim();
    const message = document.getElementById("loginMessage");

    const demoUser = "admin";
    const demoPass = "1234";

    if (username === "" || password === "") {
        message.style.color = "orange";
        message.innerText = "Please enter username and password.";
        return;
    }

    if (username === demoUser && password === demoPass) {

        const otp = Math.floor(1000 + Math.random() * 9000);
        alert("Your OTP is: " + otp);

        const enteredOtp = prompt("Enter OTP:");

        if (enteredOtp === otp.toString()) {

            localStorage.setItem("isLoggedIn", "true");

            message.style.color = "green";
            message.innerText = "Login successful! Redirecting...";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } else {
            message.style.color = "red";
            message.innerText = "Invalid OTP. Access denied.";
        }

    } else {
        message.style.color = "red";
        message.innerText = "Invalid username or password.";
    }
}


/* ================= TRANSACTION FUNCTION ================= */

function submitTransaction() {

    const account = document.getElementById("account").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const method = document.getElementById("method").value;

    if (account === "" || !amount || method === "") {
        alert("Please fill all fields.");
        return;
    }

    /* ===== Simple Fraud Logic ===== */

    let risk = "Low";
    let status = "Approved";

    if (amount > 50000) {
        risk = "High";
        status = "Blocked";
    } 
    else if (amount > 20000) {
        risk = "Medium";
        status = "Flagged";
    }

    const transaction = {
        id: "TXN" + Date.now(),
        account: account,
        amount: amount,
        method: method,
        risk: risk,
        status: status
    };

    let stored = JSON.parse(localStorage.getItem("transactions")) || [];
    stored.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(stored));

    alert("Transaction Submitted!\nStatus: " + status + "\nRisk Level: " + risk);

    // Clear fields
    document.getElementById("account").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("method").value = "";
}

