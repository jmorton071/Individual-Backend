const db = require("../config/dbConnect");

function createItem(name,price,purchaseDate,supplier){
    db.prepare(`
        INSERT INTO inventory (name,price,purchaseDate,supplier)
        VALUES (?,?,?,?)
        `).run(name,price,purchaseDate,supplier)
}

function getAllInventory(){
    return db.prepare("SELECT * FROM inventory").all();
}

function getItemById(id){
    return db.prepare("SELECT * FROM inventory WHERE id = ?").get(id);
}

function updateItem(req, res){
    const {name, price, purchaseDate, supplier} = req.body || {};
    if(!name||!price||!purchaseDate||!supplier){
        return res.status(400).json({error:"All fields are required"});
    }
    const updated = getItemById.updateItemById(req.params.id, name, price, purchaseDate, supplier);
    if(!updated) return res.status(404).json({error:"Item not found"});
    return res.json(Inventory.getItemById(req.params.id));
}

function updateItemById(id,name,price,purchaseDate,supplier){
    const result = db.prepare(`
        UPDATE inventory SET name = ?, price = ?, purchaseDate = ?, supplier = ? WHERE id = ?
        `).run(name,price,purchaseDate,supplier,id);
    return result.changes > 0;
}

function deleteItemById(id){
    const result = db.prepare("DELETE FROM inventory WHERE id = ?").run(id);
    return result.changes > 0;
}

module.exports = {createItem, getAllInventory, getItemById, updateItem, updateItemById, deleteItemById};