
const express = require('express')
const { login,getAllUsers } = require('../controlles/user')
const verifyJWT = require('../middleware/VerifyJWT.JS')
const router = express.Router()

router.post('/',login)
router.get('/',verifyJWT,getAllUsers)

module.exports = router