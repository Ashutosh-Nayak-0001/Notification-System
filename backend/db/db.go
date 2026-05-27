package db

import (
	"log"

	"github.com/jmoiron/sqlx"

	_ "github.com/lib/pq"
)

var DB *sqlx.DB

func Connect() {

	var err error

	DB, err = sqlx.Connect(
		"postgres",
		"host=localhost port=5432 user=postgres password=postgres dbname=messageDB sslmode=disable",
	)

	if err != nil {
		log.Fatalln(err)
	}

	log.Println("Database Connected")
}
