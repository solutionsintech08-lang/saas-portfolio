import { useState } from "react";
import jsPDF from "jspdf";

function Invoices() {

  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.text("Ecom SaaS Invoice", 20, 20);
    doc.text(`Customer: ${customer}`, 20, 40);
    doc.text(`Amount: ₹${amount}`, 20, 50);
    doc.text("Thank you for your business!", 20, 70);

    doc.save("invoice.pdf");
  };

  return (
    <div>

      <h2>Invoice</h2>

      <div className="card">

        <input placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)} />

        <input type="number" placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)} />

        <button onClick={generatePDF}>Download Invoice</button>

      </div>

    </div>
  );
}

export default Invoices;