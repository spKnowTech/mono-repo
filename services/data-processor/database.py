from devtools import DatabaseClient, setup_logging

db = DatabaseClient("postgresql://localhost/mydb")
result = db.query("SELECT * FROM users")