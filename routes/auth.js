var express = require("express");
var router = express.Router();
let userController = require('../controllers/users')
let { RegisterValidator, ChangePasswordValidator, validatedResult } = require('../utils/validator')
let { CheckLogin } = require('../utils/authHandler')

// login
router.post('/login', async function (req, res, next) {
    try {
        let { username, password } = req.body;
        let result = await userController.QueryLogin(username, password);
        if (!result) {
            res.status(404).send("thong tin dang nhap khong dung")
        } else {
            res.send({ token: result })
        }
    } catch (error) {
        next(error);
    }
})

// register
router.post('/register', RegisterValidator, validatedResult, async function (req, res, next) {
    try {
        let { username, password, email } = req.body;
        let newUser = await userController.CreateAnUser(
            username, password, email, '69b6231b3de61addb401ea26'
        )
        res.send(newUser)
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).send({ message: "Username hoặc Email đã tồn tại" })
        } else {
            next(error);
        }
    }
})

// me
router.get('/me', CheckLogin, function (req, res, next) {
    res.send(req.user)
})

// change password
router.post('/changepassword', CheckLogin, ChangePasswordValidator, validatedResult, async function (req, res, next) {
    try {
        let { oldpassword, newpassword } = req.body;
        let result = await userController.ChangePassword(req.user._id, oldpassword, newpassword);
        if (result.success) {
            res.send(result);
        } else {
            res.status(400).send(result);
        }
    } catch (error) {
        next(error);
    }
})

module.exports = router;