// ======================================
// FAM - Loan Details
// ======================================

const loans = JSON.parse(localStorage.getItem("famLoans")) || [];

// Read Loan ID from URL
const params = new URLSearchParams(window.location.search);
const loanId = Number(params.get("id"));

const loan = loans[loanId];

// Load Loan Details
function loadLoanDetails() {

    if (!loan) {

        alert("Loan not found!");

        window.location.href = "loans.html";

        return;

    }

    document.getElementById("loanInstitution").innerText =
        loan.institution;

    document.getElementById("loanName").innerText =
        loan.loanName;

    document.getElementById("loanAmount").innerText =
        "₹" + loan.loanAmount.toLocaleString();

    document.getElementById("outstandingAmount").innerText =
        "₹" + loan.loanAmount.toLocaleString();

    document.getElementById("loanEmi").innerText =
        "₹" + loan.emi.toLocaleString();

    document.getElementById("emiProgress").innerText =
        "0 / " + loan.tenure;

    document.getElementById("nextDue").innerText =
        loan.dueDate;

    document.getElementById("progressBar").style.width =
        "0%";

    document.getElementById("progressPercent").innerText =
        "0%";

}

loadLoanDetails();