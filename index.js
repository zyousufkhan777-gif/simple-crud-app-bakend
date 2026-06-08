const express = require('express');
const mongoose = require("mongoose");
const productRoute = require("./routes/product.route");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 


app.use("/api/products", productRoute);

app.get('/', (req, res) => {
    res.send("Hello from Node API Server");
});

mongoose.connect("mongodb+srv://zyousufkhan777_db_user:eS68nSIbtgnoZTjE@backenddb.dprb6pg.mongodb.net/Node-ApI?retryWrites=true&w=majority")
    .then(() => {
        console.log("Connected to database");
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })
    .catch((err) => {
        console.error("Connection failed!", err);
    });