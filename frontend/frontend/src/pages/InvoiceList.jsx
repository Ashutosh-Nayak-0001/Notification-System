import React, { useEffect, useState } from "react";
import { getInvoices } from "../services/invoiceApi";

export default function InvoiceList() {

  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    const res = await getInvoices();
    setInvoices(res.data);
  };

  return (
    <div>
      <h2>Invoices</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Invoice</th>
            <th>Stage</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.invoice_number}</td>
              <td>{inv.current_stage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}