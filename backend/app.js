const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const path = require("path"); // 1. Declarado una sola vez aquí arriba

const app = express();

app.use(cors());
app.use(express.json());

// 2. Una sola línea limpia para exponer tus imágenes
app.use("/assets", express.static(path.join(__dirname, "assets")));

app.use("/products", productRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("🚀 API de la Tienda Online funcionando correctamente");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("🔥 ESTE ES MI APP.JS CORRECTO 🔥");
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
