package routes

import (
	"fmt"
	"net/http"
	"os"

	"invoice-workflow/db"

	"github.com/gin-gonic/gin"

	gomail "gopkg.in/mail.v2"
)

type MoveRequest struct {
	InvoiceID        int    `json:"invoice_id"`
	ToStage          string `json:"to_stage"`
	ChangedBy        string `json:"changed_by"`
	Reviewer         string `json:"reviewer"`
	NotificationType string `json:"notification_type"`
	Recipient        string `json:"recipient"`
	Subject          string `json:"subject"`
	Message          string `json:"message"`
}

func MoveInvoice(c *gin.Context) {

	var req MoveRequest

	if err := c.BindJSON(&req); err != nil {

		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})

		return
	}

	// UPDATE STAGE

	_, err := db.DB.Exec(`
		UPDATE invoices
		SET current_stage=$1
		WHERE id=$2
	`,
		req.ToStage,
		req.InvoiceID,
	)

	if err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})

		return
	}

	// SAVE NOTIFICATION

	_, err = db.DB.Exec(`
		INSERT INTO notifications
		(
			invoice_id,
			reviewer,
			notification_type,
			recipient,
			message
		)
		VALUES ($1,$2,$3,$4,$5)
	`,
		req.InvoiceID,
		req.Reviewer,
		req.NotificationType,
		req.Recipient,
		req.Message,
	)

	if err != nil {
		fmt.Println(err)
	}

	fmt.Println("================================")
	fmt.Println("NOTIFICATION SENT")
	fmt.Println("TYPE:", req.NotificationType)
	fmt.Println("TO:", req.Recipient)
	fmt.Println("MESSAGE:", req.Message)
	fmt.Println("================================")

	// SEND EMAIL

	if req.NotificationType == "email" {

		sendEmail(
			req.Recipient,
			req.Subject,
			req.Message,
		)
	}

	if req.NotificationType == "sms" {

		sendSMS(
			req.Recipient,
			req.Message,
		)
	}

	if req.NotificationType == "whatsapp" {

		sendWhatsApp(
			req.Recipient,
			req.Message,
		)
	}

	if req.NotificationType ==
		"pushnotification" {

		sendPushNotification(
			req.Recipient,
			"Invoice Workflow",
			req.Message,
		)
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Workflow Updated Successfully",
	})
}

func sendEmail(
	to string,
	subject string,
	body string,
) {

	fmt.Println("========== EMAIL DEBUG ==========")

	fmt.Println("TO:", to)

	fmt.Println("SUBJECT:", subject)

	fmt.Println("SMTP EMAIL:", os.Getenv("SMTP_EMAIL"))

	m := gomail.NewMessage()

	m.SetHeader(
		"From",
		os.Getenv("SMTP_EMAIL"),
	)

	m.SetHeader(
		"To",
		to,
	)

	m.SetHeader(
		"Subject",
		subject,
	)

	m.SetBody(
		"text/html",
		body,
	)

	d := gomail.NewDialer(
		"smtp.gmail.com",
		587,
		os.Getenv("SMTP_EMAIL"),
		os.Getenv("SMTP_PASSWORD"),
	)

	err := d.DialAndSend(m)

	if err != nil {

		fmt.Println("EMAIL ERROR:", err)

		return
	}

	fmt.Println("EMAIL SENT SUCCESSFULLY")
}
