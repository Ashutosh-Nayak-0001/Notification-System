package notification

import (
	"log"

	gomail "gopkg.in/mail.v2"
)

func SendEmail(message string) {

	m := gomail.NewMessage()

	m.SetHeader("From", "your@gmail.com")
	m.SetHeader("To", "user@gmail.com")
	m.SetHeader("Subject", "Invoice Workflow Update")

	m.SetBody("text/plain", message)

	d := gomail.NewDialer(
		"smtp.gmail.com",
		587,
		"your@gmail.com",
		"app-password",
	)

	if err := d.DialAndSend(m); err != nil {
		log.Println(err)
	}
}