const express = require('express');
const router = express.Router();
const ctrl = require("../controllers/itemsController");
const {auth} = require("../middlewares/auth");

router.get('/', auth, ctrl.getItems);
router.post('/', auth, ctrl.createItem);
router.put('/:id', auth, ctrl.updateItem);
router.delete('/:id', auth, ctrl.deleteItem);

module.exports = router;
