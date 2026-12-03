const Inventory = require("../models/inventoryModels")
function listInventory(req,res){
    return res.json(Inventory.getAllInventory());
}

function addItem(req,res){
    const{name,price,purchaseDate,supplier} = req.body || {};
        if(!name || !price || !purchaseDate || !supplier){
            return res.status(400).json({
                error: "All fields are required"
            });
        }
        Inventory.createItem(name,price,purchaseDate,supplier);
        return res.status(201).json({message:"Item created!"});
    };

function getItem(req,res){
    const item = Inventory.getItemById(req.params.id);
    if(!item){
        return res.status(404).json({
            error: "Item not found"
        })
    }
    return res.json(item);
}

function updateItem(req,res){
    const{name,price,purchaseDate,supplier} = req.body || {};
    if(!name||!price||!purchaseDate||!supplier){
        return res.status(400).json({error:"All fields required"});
    }
    const updated = Inventory.updateItemById(req.params.id, name, price, purchaseDate, supplier);
    if(!updated) return res.status(400).json({error:"Item not found"});
    return res.json(Inventory.getItemById(req.params.id));
}

function deleteItem(req,res){
    const deleted = Inventory.deleteItemById(req.params.id);
    if(!deleted){
        return res.status(404).json({error:"Item not found"});
    }
    return res.status(204).send();
}

module.exports = { listInventory, addItem, getItem, updateItem, deleteItem };