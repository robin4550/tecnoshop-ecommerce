const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "tienda_online"
});

connection.connect((error) => {
    if (error) {
        console.error("❌ Error al conectar con MySQL:", error);
    } else {
        console.log("✅ Conectado a MySQL");
    }
});

module.exports = connection;
