const db = require("../config/db");

const getProducts = (callback) => {
    db.query("SELECT * FROM products", callback);
};

module.exports = {
    getProducts
};
