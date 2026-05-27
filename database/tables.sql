CREATE TABLE invoices (
    id SERIAL PRIMARY KEY,
    invoice_number VARCHAR(100),
    amount NUMERIC,
    current_stage VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE workflow_history (
    id SERIAL PRIMARY KEY,
    invoice_id INT REFERENCES invoices(id),
    from_stage VARCHAR(100),
    to_stage VARCHAR(100),
    changed_by VARCHAR(100),
    changed_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(200),
    mobile VARCHAR(20),
    whatsapp VARCHAR(20),
    push_token TEXT
);


===================================================================================================================
CREATE TABLE invoices (
    id SERIAL PRIMARY KEY,
    invoice_number VARCHAR(100),
    amount NUMERIC,
    current_stage VARCHAR(100)
);

INSERT INTO invoices
(invoice_number, amount, current_stage)
VALUES
('INV-101', 5000, 'Draft'),
('INV-102', 7000, 'Manager Approval'),
('INV-103', 12000, 'Finance Approval');


CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    invoice_id INT,
    reviewer VARCHAR(100),
    notification_type VARCHAR(50),
    recipient VARCHAR(200),
    message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);