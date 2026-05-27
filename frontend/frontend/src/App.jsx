import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  generateToken
} from "./firebase";

export default function App() {

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] =
    useState(false);

  const [activeTab, setActiveTab] =
    useState("email");

  const [selectedInvoice, setSelectedInvoice] =
    useState(null);

  const [formData, setFormData] = useState({
    reviewer: "",
    recipient: "",
    subject: "",
    message: ""
  });

  // FETCH INVOICES
  const fetchInvoices = async () => {

  try {

    // RESET ALL STAGES

    await axios.post(
      "http://localhost:8080/reset"
    );

    // FETCH AGAIN

    const response = await axios.get(
      "http://localhost:8080/invoices"
    );

    setInvoices(response.data);

  } catch (error) {

    console.error(error);
  }
};

  useEffect(() => {
    fetchInvoices();
  }, []);

  // OPEN MODAL
  const openModal = (
    invoice,
    nextStage
  ) => {

    setSelectedInvoice({
      ...invoice,
      nextStage
    });

    setFormData({
      reviewer: "",
      recipient: "",
      subject: "Invoice Workflow Update",
      message:
        `Invoice ${invoice.invoice_number} moved to ${nextStage}`
    });

    setShowModal(true);
  };

  // HANDLE INPUTS
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // SUBMIT
  const submitWorkflow = async () => {

    try {

      setLoading(true);

      await axios.post(
        "http://localhost:8080/invoice/move",
        {
          invoice_id: selectedInvoice.id,
          to_stage:
            selectedInvoice.nextStage,

          changed_by: "Ashutosh",

          reviewer:
            formData.reviewer,

          notification_type:
            activeTab,

          recipient:
            formData.recipient,

          subject:
            formData.subject,

          message:
            formData.message
        }
      );

      alert(
        "Notification Sent Successfully"
      );

      setShowModal(false);

      fetchInvoices();

    } catch (error) {

      console.error(error);

      alert("Failed");

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

  generateToken();

  fetchInvoices();

}, []);

  return (
    <div style={styles.page}>

      {/* HEADER */}

      <div style={styles.header}>

        <div>

          <h1 style={styles.title}>
            Invoice Workflow System
          </h1>

          <p style={styles.subtitle}>
            Enterprise Approval Workflow
          </p>

        </div>

      </div>

      {/* LOADER */}

      {loading && (
        <div style={styles.loader}>
          Processing workflow...
        </div>
      )}

      {/* INVOICE GRID */}

      <div style={styles.grid}>

        {invoices.map((invoice) => (

          <div
            key={invoice.id}
            style={styles.card}
          >

            {/* CARD HEADER */}

            <div style={styles.cardHeader}>

              <div>

                <p style={styles.label}>
                  Invoice Number
                </p>

                <h2 style={styles.invoiceNo}>
                  {invoice.invoice_number}
                </h2>

              </div>

              <span
                style={{
                  ...styles.badge,

                  background:
                    invoice.current_stage ===
                    "Paid"
                      ? "#d1fae5"
                      : "#fef3c7",

                  color:
                    invoice.current_stage ===
                    "Paid"
                      ? "#065f46"
                      : "#92400e"
                }}
              >
                {invoice.current_stage}
              </span>

            </div>

            {/* AMOUNT */}

            <div style={styles.amountBox}>

              <p style={styles.label}>
                Invoice Amount
              </p>

              <h1 style={styles.amount}>
                ₹ {invoice.amount}
              </h1>

            </div>

            {/* REVIEWER */}

            <div style={styles.reviewerBox}>

              <p style={styles.label}>
                Reviewer
              </p>

              <input
                type="text"
                placeholder="Enter reviewer name"
                style={styles.input}
              />

            </div>

            {/* TIMELINE */}

            <div style={styles.timelineContainer}>

              <div style={styles.timeline}>

                <div style={styles.activeDot} />

                <div style={styles.line} />

                <div style={styles.dot} />

                <div style={styles.line} />

                <div style={styles.dot} />

              </div>

              <div>

                <p style={styles.timelineText}>
                  Draft
                </p>

                <p style={styles.timelineText}>
                  Manager Approval
                </p>

                <p style={styles.timelineText}>
                  Finance Approval
                </p>

              </div>

            </div>

            {/* ACTION BUTTON */}

            <div style={styles.actionBox}>

              {invoice.current_stage ===
                "Draft" && (
                <button
                  style={styles.primaryButton}
                  onClick={() =>
                    openModal(
                      invoice,
                      "Manager Approval"
                    )
                  }
                >
                  Send To Manager
                </button>
              )}

              {invoice.current_stage ===
                "Manager Approval" && (
                <button
                  style={styles.primaryButton}
                  onClick={() =>
                    openModal(
                      invoice,
                      "Finance Approval"
                    )
                  }
                >
                  Finance Approval
                </button>
              )}

              {invoice.current_stage ===
                "Finance Approval" && (
                <button
                  style={styles.successButton}
                  onClick={() =>
                    openModal(
                      invoice,
                      "Paid"
                    )
                  }
                >
                  Mark Paid
                </button>
              )}

              {invoice.current_stage ===
                "Paid" && (
                <button
                  style={styles.completedButton}
                >
                  Completed
                </button>
              )}

            </div>

          </div>

        ))}

      </div>

      {/* MODAL */}

      {showModal && (

        <div style={styles.modalOverlay}>

          <div style={styles.modal}>

            {/* SIDEBAR */}

            <div style={styles.sidebar}>

              <h3 style={styles.sidebarTitle}>
                Message Via
              </h3>

              {[
                "email",
                "sms",
                "whatsapp",
                "pushnotification"
              ].map((tab) => (

                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab)
                  }
                  style={{
                    ...styles.tabButton,

                    background:
                      activeTab === tab
                        ? "#2563eb"
                        : "transparent",

                    color:
                      activeTab === tab
                        ? "#fff"
                        : "#111827"
                  }}
                >
                  {tab}
                </button>

              ))}

            </div>

            {/* CONTENT */}

            <div style={styles.modalContent}>

              <div style={styles.modalHeader}>

                <div>

                  <h2>
                    Send Notification
                  </h2>

                  <p>
                    Configure workflow message
                  </p>

                </div>

                <button
                  style={styles.closeButton}
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  ✕
                </button>

              </div>

              {/* REVIEWER */}

              <div style={styles.formGroup}>

                <label style={styles.formLabel}>
                  Reviewer Name
                </label>

                <input
                  type="text"
                  name="reviewer"
                  value={formData.reviewer}
                  onChange={handleChange}
                  style={styles.input}
                />

              </div>

              {/* RECIPIENT */}

              <div style={styles.formGroup}>

                <label style={styles.formLabel}>
                  Recipient
                </label>

                <input
                  type="text"
                  name="recipient"
                  placeholder={
                    activeTab === "email"
                      ? "reviewer@gmail.com"
                      : "+91 XXXXX XXXXX"
                  }
                  value={formData.recipient}
                  onChange={handleChange}
                  style={styles.input}
                />

              </div>

              {/* SUBJECT */}

              {activeTab === "email" && (

                <div style={styles.formGroup}>

                  <label style={styles.formLabel}>
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    style={styles.input}
                  />

                </div>

              )}

              {/* MESSAGE */}

              <div style={styles.formGroup}>

                <label style={styles.formLabel}>
                  Message
                </label>

                <textarea
                  rows="8"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  style={styles.textarea}
                />

              </div>

              {/* FOOTER */}

              <div style={styles.footer}>

                <button
                  style={styles.cancelButton}
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  style={styles.primaryButton}
                  onClick={submitWorkflow}
                >
                  Send Notification
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

const styles = {

  page: {
    padding: "30px",
    background: "#f3f4f6",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  header: {
    marginBottom: "30px"
  },

  title: {
    margin: 0,
    color: "#111827"
  },

  subtitle: {
    color: "#6b7280"
  },

  loader: {
    marginBottom: "20px",
    color: "#2563eb",
    fontWeight: "bold"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(380px,1fr))",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "24px",
    boxShadow:
      "0px 4px 20px rgba(0,0,0,0.08)"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between"
  },

  label: {
    color: "#6b7280",
    marginBottom: "5px"
  },

  invoiceNo: {
    margin: 0
  },

  badge: {
    padding: "8px 14px",
    borderRadius: "30px",
    fontSize: "12px",
    fontWeight: "600",
    height: "fit-content"
  },

  amountBox: {
    marginTop: "25px"
  },

  amount: {
    margin: 0,
    color: "#111827"
  },

  reviewerBox: {
    marginTop: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    marginTop: "8px",
    outline: "none"
  },

  timelineContainer: {
    display: "flex",
    gap: "15px",
    marginTop: "25px"
  },

  timeline: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  activeDot: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    background: "#2563eb"
  },

  dot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#d1d5db"
  },

  line: {
    width: "2px",
    height: "30px",
    background: "#d1d5db"
  },

  timelineText: {
    marginBottom: "24px"
  },

  actionBox: {
    marginTop: "20px"
  },

  primaryButton: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600"
  },

  successButton: {
    background: "#059669",
    color: "#fff",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600"
  },

  completedButton: {
    background: "#d1fae5",
    color: "#065f46",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    fontWeight: "600"
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },

  modal: {
    width: "950px",
    height: "650px",
    background: "#fff",
    borderRadius: "20px",
    display: "flex",
    overflow: "hidden"
  },

  sidebar: {
    width: "240px",
    background: "#f9fafb",
    borderRight: "1px solid #e5e7eb",
    padding: "20px"
  },

  sidebarTitle: {
    marginBottom: "20px"
  },

  tabButton: {
    width: "100%",
    border: "none",
    padding: "14px",
    borderRadius: "10px",
    marginBottom: "12px",
    cursor: "pointer",
    textAlign: "left",
    fontWeight: "600"
  },

  modalContent: {
    flex: 1,
    padding: "30px",
    overflowY: "auto"
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  closeButton: {
    border: "none",
    background: "transparent",
    fontSize: "22px",
    cursor: "pointer"
  },

  formGroup: {
    marginTop: "20px"
  },

  formLabel: {
    fontWeight: "600"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    marginTop: "8px",
    resize: "none",
    outline: "none"
  },

  footer: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px"
  },

  cancelButton: {
    background: "#e5e7eb",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  }
};