const express = require('express');
const UserController = require('../../controllers/UserControllers');
//*************************************************************** */
const router = express.Router();


//*************************************************************** */
router.get('/', UserController.findAll);
router.get('/verify/:token',UserController.verify_user)
router.post('/login',UserController.login);
router.post('/',UserController.create);
router.post('/sign_up',UserController.sign_up);

//****************************************************************** */
module.exports = router;
