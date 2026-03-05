// ============================================
// Build a transaction receipt using template literals
// ============================================

const sender = "Kulwinder Singh";
const receiver = "Amit Kumar";
const amountCAD = 500;
const exchangeRate = 61.45;
const amountINR = amountCAD * exchangeRate;
const fee = 3.99;
const date = new Date().toLocaleDateString();   // Today's date
const transactionId = "TXN" + Date.now();       // Unique ID using timestamp

const receipt = `
╔══════════════════════════════════════╗
║         REMITBEE TRANSFER RECEIPT     ║
╠══════════════════════════════════════╣
║  Date:          ${date}
║  Transaction:   ${transactionId}
║  
║  From:          ${sender}
║  To:            ${receiver}
║  
║  Amount Sent:   $${amountCAD.toFixed(2)} CAD
║  Exchange Rate: 1 CAD = ₹${exchangeRate}
║  Amount Received: ₹${amountINR.toFixed(2)} INR
║  Fee:           $${fee.toFixed(2)} CAD
║  Total Charged: $${(amountCAD + fee).toFixed(2)} CAD
╚══════════════════════════════════════╝
`;

console.log(receipt);