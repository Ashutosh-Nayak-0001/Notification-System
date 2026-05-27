package routes

import (
	"net/http"

	"invoice-workflow/db"

	"github.com/gin-gonic/gin"
)

func ResetInvoices(c *gin.Context) {

	_, err := db.DB.Exec(`
		UPDATE invoices
		SET current_stage='Draft'
	`)

	if err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Invoices Reset",
	})
}