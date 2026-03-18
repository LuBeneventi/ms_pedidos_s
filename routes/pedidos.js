const express = require("express")
const router = express.Router();
const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../dato_pedido.json");
let Datos = require("../datos_pedido.json");

router.get("/pedido", (req,res) =>{
    try{
        
        res.json(Datos);
    } catch(err){
        res.status(500).json({message: "No se obtuvieron los datos"})
    }
});

router.post("/pedido", (req,res)=>{
    try{
        const { id_cliente, items, fecha, total} = req.body;

         if(!id_cliente || !items || !fecha || !total){
            return res.status(400).json({ message: "Faltan campos obligatorios" });
        }

        const nuevoId = Datos.pedidos.length > 0
            ? Datos.pedidos[Datos.pedidos.length - 1].id + 1
            : 1;

        const nuevoPedido = {
            id: nuevoId,
            id_cliente,
            items,
            fecha,
            total
        };

        Datos.pedidos.push(nuevoPedido);

        fs.writeFileSync(filePath, JSON.stringify(Datos, null, 2));

        res.status(201).json(nuevoPedido);

    }catch(err){
        res.status(500).json({message: "Error al crear pedido"})
    }
})

module.exports = router;