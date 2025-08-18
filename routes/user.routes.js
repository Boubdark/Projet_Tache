const router = require('express').Router();
const { query, body, param } = require('express-validator');
const validate = require('../middleware/validate');
const { authRequired, requireRole } = require('../middleware/auth');
const ctrl = require('../controllers/userController');

router.get(
    '/',
    authRequired,
    requireRole('admin'),
    [
        query('page').optional().toInt().isInt({ min: 1 }),
        query('limit').optional().toInt().isInt({ min: 1, max: 100 }),
        query('role').optional().isIn(['admin', 'member']),
        query('active').optional().isBoolean().toBoolean()
    ],
    validate,
    ctrl.list
);

router.patch(
    '/:id',
    authRequired,
    requireRole('admin'),
    [param('id').isMongoId(), body('role').optional().isIn(['admin', 'member']), body('active').optional().isBoolean()],
    validate,
    ctrl.updateRole
);

module.exports = router;
