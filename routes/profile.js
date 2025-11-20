const express = require('express');
const router = express.Router();
const ctrl = require("../controllers/profileController");
const {auth} = require("../middlewares/auth");

router.get('/', auth, ctrl.getProfile);
router.put('/update', auth, ctrl.updateProfile);

module.exports = router;
