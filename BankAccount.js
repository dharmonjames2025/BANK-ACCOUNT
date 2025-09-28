// --- Bank Transaction Simulator ---

// Sample account balance
let balance = 1000;

// Step 1: Check balance
function checkBalance(amount) {
  return new Promise((resolve, reject) => {
    console.log("Checking balance...");
    setTimeout(() => {
      if (balance >= amount) {
        resolve("Balance sufficient.");
      } else {
        reject("❌ Insufficient funds.");
      }
    }, 1000);
  });
}

// Step 2: Deduct amount
function deductAmount(amount) {
  return new Promise((resolve, reject) => {
    console.log("Deducting amount...");
    setTimeout(() => {
      if (amount <= 0) {
        reject("❌ Invalid amount.");
      } else {
        balance -= amount;
        resolve(Amount deducted. Remaining balance: ${balance});
      }
    }, 1000);
  });
}

// Step 3: Confirm transaction
function confirmTransaction() {
  return new Promise((resolve) => {
    console.log("Confirming transaction...");
    setTimeout(() => {
      resolve("✅ Transaction complete!");
    }, 1000);
  });
}

// --- Run the transaction ---
function transferMoney(amount) {
  checkBalance(amount)
    .then((msg) => {
      console.log(msg);
      return deductAmount(amount);
    })
    .then((msg) => {
      console.log(msg);
      return confirmTransaction();
    })
    .then((msg) => {
      console.log(msg);
    })
    .catch((err) => {
      console.error(err);
    });
}

// Example run
transferMoney(500);  // succeeds
// transferMoney(2000); // fails due to insufficient funds