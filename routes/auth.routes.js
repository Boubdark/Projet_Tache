const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../controllers/authController');

router.post(
    '/register',
    [
        body('email').isEmail(),
        body('name').isLength({ min: 2 }),
        body('password').isLength({ min: 8 }),
        body('role').optional().isIn(['admin', 'member'])
    ],
    validate,
    auth.register
);

router.post(
    '/login',
    [body('email').isEmail(), body('password').isLength({ min: 1 })],
    validate,
    auth.login
);

module.exports = router;
