const express = require('express')

const router = express.Router();

const custController = require("../controllers/customerController")

router.post("/customers", custController.createCustomerInfo)

module.exports = router