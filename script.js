/**
 * Ledger — a tiny cash-book app.
 * Entries are kept in memory for the current session.
 */

const STORAGE_KEY = "ledger-entries";

class LedgerBook {
  constructor() {
    this.entries = this.load();
  }

  add(entry) {
    this.entries.unshift(entry);
    this.save();
  }

  remove(id) {
    this.entries = this.entries.filter((entry) => entry.id !== id);
    this.save();
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
    } catch (err) {
      console.warn("Could not save entries to localStorage:", err);
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return parsed.map((entry) => ({ ...entry, recordedAt: new Date(entry.recordedAt) }));
    } catch (err) {
      console.warn("Could not load entries from localStorage:", err);
      return [];
    }
  }

  totals() {
    return this.entries.reduce(
      (acc, entry) => {
        if (entry.direction === "income") {
          acc.income += entry.amount;
        } else {
          acc.expense += entry.amount;
        }
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }

  balance() {
    const { income, expense } = this.totals();
    return income - expense;
  }
}

class LedgerUI {
  constructor(book) {
    this.book = book;

    this.form = document.getElementById("entryForm");
    this.descriptionInput = document.getElementById("entryDescription");
    this.amountInput = document.getElementById("entryAmount");
    this.directionButtons = Array.from(document.querySelectorAll(".dir-btn"));
    this.activeDirection = "income";

    this.balanceFigure = document.getElementById("balanceFigure");
    this.totalIncomeFigure = document.getElementById("totalIncome");
    this.totalExpenseFigure = document.getElementById("totalExpense");

    this.linesList = document.getElementById("ledgerLines");
    this.emptyState = document.getElementById("emptyState");
    this.entryCount = document.getElementById("entryCount");

    this.bindEvents();
    this.render();
  }

  bindEvents() {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.handleSubmit();
    });

    this.directionButtons.forEach((btn) => {
      btn.addEventListener("click", () => this.setDirection(btn.dataset.direction));
    });

    this.linesList.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".line-remove");
      if (!removeBtn) return;
      const id = removeBtn.closest(".ledger-line").dataset.id;
      this.book.remove(id);
      this.render();
    });
  }

  setDirection(direction) {
    this.activeDirection = direction;
    this.directionButtons.forEach((btn) => {
      const isActive = btn.dataset.direction === direction;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", String(isActive));
    });
  }

  handleSubmit() {
    const description = this.descriptionInput.value.trim();
    const amount = parseFloat(this.amountInput.value);

    if (!description || !amount || amount <= 0) return;

    this.book.add({
      id: this.generateId(),
      description,
      amount,
      direction: this.activeDirection,
      recordedAt: new Date(),
    });

    this.form.reset();
    this.setDirection("income");
    this.render();
  }

  generateId() {
    return `entry-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  formatCurrency(value) {
    return `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  }

  formatDate(date) {
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  }

  render() {
    const { income, expense } = this.book.totals();
    this.balanceFigure.textContent = this.formatCurrency(income - expense);
    this.totalIncomeFigure.textContent = this.formatCurrency(income);
    this.totalExpenseFigure.textContent = this.formatCurrency(expense);

    this.entryCount.textContent = `${this.book.entries.length} ${
      this.book.entries.length === 1 ? "entry" : "entries"
    }`;

    this.linesList.innerHTML = "";
    this.book.entries.forEach((entry) => {
      this.linesList.appendChild(this.buildLine(entry));
    });

    this.emptyState.classList.toggle("visible", this.book.entries.length === 0);
  }

  buildLine(entry) {
    const li = document.createElement("li");
    li.className = "ledger-line";
    li.dataset.id = entry.id;
    li.dataset.direction = entry.direction;

    const sign = entry.direction === "income" ? "+" : "−";

    li.innerHTML = `
      <span class="line-desc">
        ${this.escapeHtml(entry.description)}
        <span class="line-date">${this.formatDate(entry.recordedAt)}</span>
      </span>
      <span class="line-leader"></span>
      <span class="line-amount">${sign} ${this.formatCurrency(entry.amount)}</span>
      <button type="button" class="line-remove" aria-label="Remove entry">×</button>
    `;

    return li;
  }

  escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const book = new LedgerBook();
  new LedgerUI(book);
});
