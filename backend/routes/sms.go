package routes

import (
	"fmt"
	"os"

	twilio "github.com/twilio/twilio-go"

	openapi "github.com/twilio/twilio-go/rest/api/v2010"
)

func sendSMS(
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

	params.SetTo(to)

	params.SetFrom(
		os.Getenv("TWILIO_PHONE"),
	)

	params.SetBody(message)

	resp, err := client.Api.CreateMessage(params)

	if err != nil {

		fmt.Println("SMS ERROR:", err)

		return
	}

	fmt.Println(
		"SMS SENT:",
		*resp.Sid,
	)
}