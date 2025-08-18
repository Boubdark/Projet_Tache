const router = require('express').Router();
const {body, query, param} = require('express-validator');
const validate = require('../middleware/validate');
const {authRequired, requireRole} = require('../middleware/auth');
const ctrl = require('../controllers/taskController');

router.post(
    '/',
    authRequired,
    requireRole('admin'),
    [
        body('title').isLength({min: 1}),
        body('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
        body('assignee').optional().isMongoId(),
        body('dueDate').optional().isISO8601(),
    ],
    validate,
    ctrl.create
);

router.get(
    '/',
    authRequired,
    [
        query('page').optional().toInt().isInt({min: 1}),
        query('limit').optional().toInt().isInt({min: 1, max: 100}),
        query('status').optional().isString(),
        query('priority').optional().isString(),
        query('assignee').optional().isMongoId(),
        query('createdBy').optional().isMongoId(),
        query('q').optional().isString(),
        query('sort').optional().isString()
    ],
    validate,
    ctrl.list
);

router.get('/:id', authRequired, [param('id').isMongoId()], validate, ctrl.getOne);

router.patch(
    '/:id',
    authRequired,
    [
        param('id').isMongoId(),
        body('status').optional().isIn(['OPEN', 'IN_PROGRESS', 'DONE', 'BLOCKED']),
        body('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
        body('assignee').optional().isMongoId(),
        body('dueDate').optional().isISO8601()
    ],
    validate,
    ctrl.update
);

router.delete('/:id', authRequired, requireRole('admin'), [param('id').isMongoId()], validate, ctrl.remove);

module.exports = router;
