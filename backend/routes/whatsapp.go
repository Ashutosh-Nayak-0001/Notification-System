package routes

import (
	"fmt"
	"os"

	twilio "github.com/twilio/twilio-go"

	openapi "github.com/twilio/twilio-go/rest/api/v2010"
)

func sendWhatsApp(
	to string,
	message string,
) {

	client := twilio.NewRestClientWithParams(
		twilio.ClientParams{
			Username: os.Getenv("TWILIO_ACCOUNT_SID"),
			Password: os.Getenv("TWILIO_AUTH_TOKEN"),
		},
	)

	params := &openapi.CreateMessageParams{}

	params.SetFrom(
		os.Getenv("TWILIO_WHATSAPP_NUMBER"),
	)

	params.SetTo(
		"whatsapp:" + to,
	)

	params.SetBody(message)

	resp, err :=
		client.Api.CreateMessage(params)

	if err != nil {

		fmt.Println(
			"WHATSAPP ERROR:",
			err,
		)

		return
	}

	fmt.Println(
		"WHATSAPP SENT:",
		*resp.Sid,
	)
}