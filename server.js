const express = require("express")
const app = express();
const cors = require('cors');
const routePedido = require("./routes/pedidos");

app.use(cors()); // <- habilita CORS
app.use(express.json());

app.get('/',(req,res) => {
    res.send("Servidor Corriendo")
})

app.use('/api', routePedido)

app.listen(3001,() => {
    console.log("http://localhost:3001")
})