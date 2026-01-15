const express = require('express');
const router = express.Router();
const {create, list, update, remove,read} = require('../controllers/product');

router.get('/auth/:productId', list);
router.get('/auth/:productId', read);
router.post('/auth', create);
router.put('/auth/:productId', update);
router.delete('/auth/:productId', remove);

module.exports = router;