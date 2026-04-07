const express = require("express");
const router = express.Router();

const authMiddleware = require('../middleware/auth.middleware');
const contactController = require('../controllers/contact.controller');

router.use(authMiddleware);

router.post("/", contactController.createContact);
router.get("/", contactController.allContacts);

module.exports = router;