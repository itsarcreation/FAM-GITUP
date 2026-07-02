// ===============================
// FAM v1.3
// Expense Manager
// ===============================

const saveButton = document.querySelector(".btn-primary.w-100");

let cardData = JSON.parse(localStorage.getItem("famCard"));

if (!cardData) {
    cardData = {
        limit: 50000,
        used: 0,
        paid: 0,
        expenses: []
    };
}

function updateCardUI() {

    const used = document.getElementById("usedAmount");
    const due = document.getElementById("yetToPay");

    if (used) {
        used.innerText = "₹" + cardData.used.toLocaleString();
    }

    if (due) {
        due.innerText = "₹" + (cardData.used - cardData.paid).toLocaleString();
    }
}

function renderExpenseHistory() {

    const history = document.getElementById("expenseHistory");

    if (!history) return;

    if (cardData.expenses.length === 0) {

        history.innerHTML = `
            <p class="text-muted text-center">
                No expenses yet.
            </p>
        `;

        return;
    }

    history.innerHTML = "";

    cardData.expenses.forEach((expense, index) => {

        history.innerHTML += `

            <div class="card shadow-sm border-0 rounded-4 mb-3">

                <div class="card-body">

                    <div class="d-flex justify-content-between">

                        <strong>${expense.category}</strong>

                        <strong class="text-primary">
                            ₹${expense.amount.toLocaleString()}
                        </strong>

                    </div>

                    <div class="mt-2">
                        ${expense.notes}
                    </div>

                    <small class="text-muted">
                        ${expense.date}
                    </small>

                    <div class="mt-3">

                        <button
                            class="btn btn-sm btn-danger"
                            onclick="deleteExpense(${index})">

                            Delete

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}

function deleteExpense(index) {

    cardData.used -= cardData.expenses[index].amount;

    cardData.expenses.splice(index, 1);

    localStorage.setItem(
        "famCard",
        JSON.stringify(cardData)
    );

    updateCardUI();

    renderExpenseHistory();

}

updateCardUI();

renderExpenseHistory();

if (saveButton) {

    saveButton.addEventListener("click", function () {

        const amountBox =
            document.querySelector("input[type='number']");

        const notesBox =
            document.querySelector("input[type='text']");

        const categoryBox =
            document.querySelector("select");

        const amount =
            Number(amountBox.value);

        if (amount <= 0 || isNaN(amount)) {

            alert("Please enter a valid amount.");

            return;

        }

        const expense = {

            amount: amount,

            notes: notesBox.value || "No Notes",

            category: categoryBox.value,

            date: new Date().toLocaleString()

        };

        cardData.used += amount;

        cardData.expenses.unshift(expense);

        localStorage.setItem(
            "famCard",
            JSON.stringify(cardData)
        );

        amountBox.value = "";

        notesBox.value = "";

        categoryBox.selectedIndex = 0;

        updateCardUI();

        renderExpenseHistory();

        alert("Expense Saved Successfully ✅");

    });

}