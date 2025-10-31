const express = require("express")
const jwt = require("jsonwebtoken")
const router = express.Router()
const Users = require("../Schemas/User")

//Login ke baad → jwt.sign() se token create
//Protected route pe → jwt.verify() se check

//singup router
router.post('/singup', async (req, resp) => {
    try {
        const { Users, Email, Password } = req.body;
        const hashed = await bcrypt.hash(Password, 10);
        await Users.create({ Name, Email, Password: hashed });
        resp.send("User Registerd")
    } catch (error) {
        resp.status(500).json({ message: error.message })
    }
})

router.post('login', async (req, resp) => {
    const { Email, Password } = req.body;
    const user = await Users.findOne({ Email })
    if (!user) return resp.status(404).send('user not found')

    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) return resp.status(401).send("Invalid Password");

    //jwt
    const Token = jwt.sign({ id: user_id, user_email }, jwt_secret, { expiresIn: '1h' })
    resp.json({ message: 'Login Successfuly', Token })
})

router.use('/', router)

//export route middlewar
module.exports = router

