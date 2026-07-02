// ===============================
// FAM - Loans & EMI Module
// ===============================

const saveLoanButton = document.querySelector(".btn.btn-primary.w-100");

let loans = JSON.parse(localStorage.getItem("famLoans")) || [];

function renderLoans() {

    const loanList = document.getElementById("loanList");
    const totalOutstanding = document.getElementById("totalOutstanding");
    const monthlyEmi = document.getElementById("monthlyEmi");
    const activeLoans = document.getElementById("activeLoans");

    if (!loanList) return;

    let outstanding = 0;
    let emiTotal = 0;

    loanList.innerHTML = "";

    if (loans.length === 0) {

        loanList.innerHTML = `
            <p class="text-center text-muted">
                No Loans Added
            </p>
        `;

    } else {

        loans.forEach((loan, index) => {

            outstanding += loan.loanAmount;
            emiTotal += loan.emi;

            loanList.innerHTML += `
    <div class="card border-0 shadow-sm rounded-4 mb-3">

        <div class="card-body">

            <div class="d-flex justify-content-between">

                <div>

                    <h5>${loan.institution}</h5>

                    <p class="mb-1">${loan.loanName}</p>

                    <small class="text-muted">
                        EMI ₹${loan.emi.toLocaleString()}
                    </small>

                </div>

                <div class="text-end">

                    <h5>
                        ₹${loan.loanAmount.toLocaleString()}
                    </h5>

                </div>

            </div>

            <div class="mt-3 d-flex gap-2">

                <button
                    class="btn btn-primary btn-sm"
                    onclick="openLoanDetails(${index})">

                    View Details

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteLoan(${index})">

                    Delete

                </button>

            </div>

        </div>

    </div>

                        <div class="d-flex justify-content-between">

                            <div>

                                <h5>${loan.institution}</h5>

                                <p class="mb-1">${loan.loanName}</p>

                                <small class="text-muted">
                                    EMI ₹${loan.emi.toLocaleString()}
                                </small>

                            </div>

                            <div class="text-end">

                                <h5>
                                    ₹${loan.loanAmount.toLocaleString()}
                                </h5>

                            </div>

                        </div>

                        <button
                            class="btn btn-danger btn-sm mt-3"
                            onclick="deleteLoan(${index})">

                            Delete

                        </button>

                    </div>

                </div>
            `;

        });

    }

    totalOutstanding.innerText = "₹" + outstanding.toLocaleString();
    monthlyEmi.innerText = "₹" + emiTotal.toLocaleString();
    activeLoans.innerText = loans.length;

}

function deleteLoan(index) {

    loans.splice(index, 1);

    localStorage.setItem(
        "famLoans",
        JSON.stringify(loans)
    );

    renderLoans();

}
function openLoanDetails(index) {

    window.location.href =
        "loan-details.html?id=" + index;

}
renderLoans();

if (saveLoanButton) {

    saveLoanButton.addEventListener("click", function () {

        const inputs = document.querySelectorAll("input");
        const select = document.querySelector("select");
        const notes = document.querySelector("textarea");

        const loan = {

    institution: select.value,

    loanName: inputs[0].value,

    loanAmount: Number(inputs[1].value),

    emi: Number(inputs[2].value),

    startDate: inputs[3].value,

    dueDate: Number(inputs[4].value),

    tenure: Number(inputs[5].value),

    notes: notes.value,

    emiPaid: 0,

    outstanding: Number(inputs[1].value),

    paymentHistory: []

};

        if (!loan.loanName || loan.loanAmount <= 0 || loan.emi <= 0) {

            alert("Please fill all mandatory fields.");

            return;

        }

        loans.push(loan);

        localStorage.setItem(
            "famLoans",
            JSON.stringify(loans)
        );

        renderLoans();

        document.querySelectorAll("input").forEach(i => i.value = "");
        notes.value = "";
        select.selectedIndex = 0;

        alert("Loan Saved Successfully ✅");

    });

}