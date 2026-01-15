const prisma = require('../prisma/prisma');

exports.create = async (req, res) => {
    try{
        const {title,status, price} = req.body;
        console.log(req.body);
        const newProduct = await prisma.product.create({
            data: {
                title: title,
                price: price,
                status: status
            }
        });
        res.send(newProduct);
    }catch(err){
        console.log(err);
    };
}; 

exports.list = async(req, res) => {
    try{
        const listProducts = await prisma.product.findMany();
        res.send(listProducts);
    }catch(err){
        console.log(err);
    }
}

exports.read = async (req, res) => {
    try{
        const {productId} = req.params;
        const product = await prisma.product.findUnique({
            where: {
                id: Number(productId)
            },
        });
        res.json(product);
    }catch(err){
        console.log(err);
    }
}

exports.update = async (req, res) => {
    try{
        const {productId} = req.params;
        const {title, status, price} = req.body;
        const newProduct = await prisma.product.update({
            where: { id: Number(productId) },
            data: {
                title: title,
                status: status,
                price: price
            }
        });
        res.json(newProduct);
    }catch(err){
        console.log(err);
    }
}

exports.remove = async (req, res) => {
    try{
        const {productId} = req.params;
        const deletedProduct = await prisma.product.delete({
            where: { id: Number(productId) }
        });
        res.json(deletedProduct);
    }catch(err){
        console.log(err);
    }
}