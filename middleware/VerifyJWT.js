const jwt = require('jsonwebtoken')
const verifyJWT = (req, res, next) => {
    const authHeader = req.headers.authorization ||
        req.headers.Authorization
    if (!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Unauthorized' })
    }
    const token = authHeader.split(' ')[1]
    jwt.verify(token, '18221c3557db6514fae31444c2b168a7304fb00c7f2caad1709c229ee8c304ab271ccbdb5265bc9a4c268b36920f121c7faaf9ae8c42eae36761a4783a7acefc',
        (err, decoded) => {
            if (err) return res.status(401).json({
                message:
                    'token is not Valid'
            })
            req.user = decoded
            next()
        }


    )
}
module.exports = verifyJWT