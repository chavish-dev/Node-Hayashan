const express = require('express')
const employeesRoutes = require('./routes/employees')
const usersRoutes = require('./routes/user')
const verifyJWT = require('./middleware/VerifyJWT.JS')
const app = express()
app.use(express.json())
try {
await mongoose.connect('mongodb://localhost:27017/myDBname')
} catch (err) {
console.error("*****error connection to DB****\n" + err)
}

app.use('/users', usersRoutes)
app.use('/employees', employeesRoutes)

mongoose.connection.once('open', () => {
console.log('Connected to MongoDB')
app.listen(3000, () => console.log(`Server running on port
${PORT}`))
})

