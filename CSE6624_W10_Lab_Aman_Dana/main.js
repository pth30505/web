console.log("W10 practice loaded");
console.log("typeof 42 =>", typeof 42);
const billEl = document.getElementById("bill");
const tipEl = document.getElementById("tip");
const out = document.getElementById("out");
const btn = document.getElementById("btn");
btn.addEventListener("click", function () {
    const bill = Number(billEl.value);
    const tipPct = Number(tipEl.value);
    if (Number.isNaN(bill) || Number.isNaN(tipPct)) {
        out.textContent = "Please enter valid numbers.";
        return;
  }
    const tipAmount = bill * (tipPct / 100);
    const total = bill + tipAmount;
    out.textContent = "Tip: " + tipAmount.toFixed(2) + "\nTotal: " + total.toFixed(2);
});


function average3(a, b, c) {
    return (a + b + c) / 3;
}

const avgBtn = document.getElementById("avgBtn");
avgBtn.addEventListener("click", function() {
    const g1 = document.getElementById("g1").value;
    const g2 = document.getElementById("g2").value;
    const g3 = document.getElementById("g3").value;
    if (g1 === "" || g2 === "" || g3 === "") {
        document.getElementById("result").textContent =
            "Please enter all grades.";
        return;
    }

    const a = Number(g1);
    const b = Number(g2);
    const c = Number(g3);
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)){
        document.getElementById("result").textContent =
            "Please enter enter valid numbers.";
        return;
    }
    const avg = average3(a, b, c);
    document.getElementById("result").textContent =
        "Average: " + avg.toFixed(2);
});