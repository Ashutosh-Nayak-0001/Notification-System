import React, { useState } from "react";
import { moveInvoiceStage } from "../services/invoiceApi";

export default function WorkflowButtons({
  invoiceId,
  currentStage,
}) {

  const [loading, setLoading] = useState(false);

  const moveStage = async (stage) => {

    setLoading(true);

    try {

      await moveInvoiceStage({
        invoice_id: invoiceId,
        to_stage: stage,
        changed_by: "Ashutosh",
      });

      alert("Workflow Updated");

    } catch (err) {

      console.error(err);

      alert("Failed");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div>

      {currentStage === "Draft" && (
        <button
          onClick={() =>
            moveStage("Manager Approval")
          }
        >
          Send To Manager
        </button>
      )}

      {currentStage === "Manager Approval" && (
        <>
          <button
            onClick={() =>
              moveStage("Finance Approval")
            }
          >
            Approve
          </button>

          <button
            onClick={() =>
              moveStage("Rejected")
            }
          >
            Reject
          </button>
        </>
      )}

      {loading && <p>Updating...</p>}
    </div>
  );
}