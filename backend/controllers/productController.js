const Product = require("../models/productModel");

const getProducts = (req, res) => {

    console.log("✅ Entró al controlador");

    Product.getProducts((err, results) => {

        if (err) {
            console.error("❌ Error SQL:", err);

            return res.status(500).json({
                mensaje: "No se pueden obtener los productos",
                error: err.message
            });
        }

        console.log(results);

        res.json(results);

    });

};

module.exports = {
    getProducts
};