package main

import (
	"fmt"
	"log"
	"os"

	"invoice-workflow/db"
	"invoice-workflow/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"

	"github.com/joho/godotenv"
)

func main() {

	err := godotenv.Load()

	if err != nil {
		log.Fatal("Error loading .env file")
	}

	fmt.Println(
		"SMTP EMAIL:",
		os.Getenv("SMTP_EMAIL"),
	)

	db.Connect()

	r := gin.Default()

	r.Use(cors.Default())

	r.GET(
		"/invoices",
		routes.GetInvoices,
	)

	r.POST(
		"/invoice/move",
		routes.MoveInvoice,
	)

	r.POST(
		"/reset",
		routes.ResetInvoices,
	)

	r.Run(":8080")
}
