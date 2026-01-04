
const express = require('express')
const { getAllEmployees, createEmployee, getEmployeeById } = require('../controlles/employees')
const verifyJWT = require('../middleware/VerifyJWT.JS')
const router = express.Router()
router.use(verifyJWT)
router.get('/', getAllEmployees)
// router.get('/getEmployeeById', getEmployeeById)
router.post('/createEmployee', createEmployee)
router.get('/:Id',getEmployeeById)

module.exports = router


fridchava36_db_user
aYkFSusCFyBJmn8v