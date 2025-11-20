const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/authControllers");
// const {auth, authorizeRole} = require("../middlewares/auth");


router.post("/register", ctrl.register);
router.post("/login", ctrl.login);

module.exports = router;