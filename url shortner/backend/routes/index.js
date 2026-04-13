const express = require('express')
const router = express.Router()
const { create , getUrl } = require('../controllers/index')
const { measure } = require('../middlewares/apiMeasure')

router.post('/create', create)


router.get('/:id' , measure,  getUrl )

module.exports = router
    