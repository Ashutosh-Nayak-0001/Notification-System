package notification

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"strings"
)

func SendSMS(message string) {

	accountSID := "TWILIO_SID"
	authToken := "TWILIO_AUTH"

	msgData := url.Values{}

	msgData.Set("To", "+91XXXXXXXXXX")
	msgData.Set("From", "+1XXXXXXXXXX")
	msgData.Set("Body", message)

	client := &http.Client{}

	r := strings.NewReader(msgData.Encode())

	req, _ := http.NewRequest(
		"POST",
		fmt.Sprintf(
			"https://api.twilio.com/2010-04-01/Accounts/%s/Messages.json",
			accountSID,
		),
		r,
	)

	req.SetBasicAuth(accountSID, authToken)
	req.Header.Add(
		"Content-Type",
		"application/x-www-form-urlencoded",
	)

	resp, err := client.Do(req)

	if err != nil {
		log.Println(err)
		return
	}

	defer resp.Body.Close()
}