package notification

import (
	"fmt"
)

func SendAllNotifications(
	invoiceID int,
	fromStage string,
	toStage string,
) {

	message := fmt.Sprintf(
		"Invoice %d moved from %s to %s",
		invoiceID,
		fromStage,
		toStage,
	)

	SendEmail(message)
	SendSMS(message)
	SendWhatsApp(message)
	SendPush(message)
}