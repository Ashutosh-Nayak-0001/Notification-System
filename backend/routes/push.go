package routes

import (
	"context"
	"fmt"

	firebase "firebase.google.com/go"

	"firebase.google.com/go/messaging"

	"google.golang.org/api/option"
)

func sendPushNotification(
	token string,
	title string,
	body string,
) {

	opt := option.WithCredentialsFile(
		"firebase-key.json",
	)

	app, err :=
		firebase.NewApp(
			context.Background(),
			nil,
			opt,
		)

	if err != nil {

		fmt.Println(err)

		return
	}

	client, err :=
		app.Messaging(
			context.Background(),
		)

	if err != nil {

		fmt.Println(err)

		return
	}

	message := &messaging.Message{

		Notification:
			&messaging.Notification{

				Title: title,

				Body: body,
			},

		Token: token,
	}

	response, err :=
		client.Send(
			context.Background(),
			message,
		)

	if err != nil {

		fmt.Println(err)

		return
	}

	fmt.Println(
		"PUSH SENT:",
		response,
	)
}