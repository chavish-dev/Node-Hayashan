
const jwt = require('jsonwebtoken')

const users = [
    { id: "1", firstName: "aaa", lastName: "bbb", passWord: "1234" },
    { id: "2", firstName: "ccc", lastName: "ddd", passWord: "12341" },
    { id: "3", firstName: "eee", lastName: "xxx", passWord: "12343" }
]


exports.login = (req, res) => {
    //מחלץ את כל האוביקט
    //  const myObj = req.body

    const { userName, passWord } = req.body
    if (!userName || !passWord)
        res.status(400).json({ err: "feilds req" })

    const isActive = users.find(x => x.passWord === passWord&&x.firstName==userName)
    if (!isActive)
        res.status(401).json({ err: "user not found" })

    const myUser = {
        id: isActive.id,
        firstName: isActive.firstName,
        lastName: isActive.lastName
    }

    const myToken = jwt.sign(myUser, '18221c3557db6514fae31444c2b168a7304fb00c7f2caad1709c229ee8c304ab271ccbdb5265bc9a4c268b36920f121c7faaf9ae8c42eae36761a4783a7acefc')
    res.send(myToken)

}

exports.getAllUsers =(req, res) => {
    res.send(users)
}