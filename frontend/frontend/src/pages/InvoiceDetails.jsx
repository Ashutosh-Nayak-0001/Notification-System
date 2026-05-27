import React, { useEffect, useState } from "react";

import {
  getInvoiceById,
} from "../services/invoiceApi";

import WorkflowButtons from "../components/WorkflowButtons";

import WorkflowTimeline from "../components/WorkflowTimeline";

export default function InvoiceDetails() {

  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {

    const res = await getInvoiceById(1);

    setInvoice(res.data);
  };

  if (!invoice) return <p>Loading...</p>;

  return (
    <div>

      <h2>
        {invoice.invoice_number}
      </h2>

      <p>
        Current Stage:
        {invoice.current_stage}
      </p>

      <WorkflowButtons
        invoiceId={invoice.id}
        currentStage={invoice.current_stage}
      />

      <WorkflowTimeline
        currentStage={invoice.current_stage}
      />
    </div>
  );
}