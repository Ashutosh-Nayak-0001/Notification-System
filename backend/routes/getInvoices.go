package routes

import (
	"net/http"

	"invoice-workflow/db"

	"github.com/gin-gonic/gin"
)

type Invoice struct {
	ID            int     `db:"id" json:"id"`
	InvoiceNumber string  `db:"invoice_number" json:"invoice_number"`
	Amount        float64 `db:"amount" json:"amount"`
	CurrentStage  string  `db:"current_stage" json:"current_stage"`
}

func GetInvoices(c *gin.Context) {

	var invoices []Invoice

	err := db.DB.Select(
		&invoices,
		"SELECT * FROM invoices ORDER BY id DESC",
	)

	if err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})

		return
	}

	c.JSON(http.StatusOK, invoices)
}