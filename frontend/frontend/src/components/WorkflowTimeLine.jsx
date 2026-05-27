import React from "react";

const stages = [
  "Draft",
  "Manager Approval",
  "Finance Approval",
  "Paid",
];

export default function WorkflowTimeline({
  currentStage,
}) {

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {stages.map((stage) => (

        <div
          key={stage}
          style={{
            padding: "10px",
            border:
              currentStage === stage
                ? "2px solid green"
                : "1px solid gray",
          }}
        >
          {stage}
        </div>
      ))}
    </div>
  );
}