const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.post('/fund', walletController.fundAccount);
router.post('/withdraw', walletController.withdraw);
router.post('/transfer', walletController.transfer);

module.exports = router;