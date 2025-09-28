document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmounInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  let expenses = JSON.parse(localStorage.getItem("Expenses")) || [];
  let totalAmount = calculateTotal();
  renderExpense();
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmounInput.value.trim());

    if (name != "" && !isNaN(amount) && amount > 0) {
      const newExpense = {
        Id: Date.now(),
        name,
        amount,
      };
      expenses.push(newExpense);
      saveExpensesTOLocal();
      renderExpense();
      updateTotal();
      //   empty input
      expenseAmounInput.value = "";
      expenseNameInput.value = "";
    }
  });

  function calculateTotal() {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }

  function renderExpense() {
    expenseList.innerHTML = "";
    expenses.forEach((expense) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${expense.name} - $${expense.amount}
        <button data-id="${expense.Id}">Delete</button>
        `;
      expenseList.appendChild(li);
    });
  }

  function saveExpensesTOLocal() {
    localStorage.setItem("Expenses", JSON.stringify(expenses));
  }

  function updateTotal() {
    totalAmount = calculateTotal();
    totalAmountDisplay.textContent = totalAmount.toFixed(2);
  }

  expenseList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const expenseId = parseInt(e.target.getAttribute("data-id"));
      expenses = expenses.filter((expense) => expense.Id !== expenseId);
      saveExpensesTOLocal();
      renderExpense();
      updateTotal();
    }
  });
});
