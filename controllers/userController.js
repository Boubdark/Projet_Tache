const User = require('../models/User');

exports.list = async (req, res) => {
    const { page = 1, limit = 10, q, role, active } = req.query;
    const filter = {};
    if (q) filter.$or = [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }];
    if (role) filter.role = role;
    if (active !== undefined) filter.active = active === 'true';

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
        User.find(filter).select('-password').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
        User.countDocuments(filter),
    ]);

    res.json({
        items,
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
    });
};

exports.updateRole = async (req, res) => {
    const { id } = req.params;
    const { role, active } = req.body;
    const user = await User.findByIdAndUpdate(id, { $set: { role, active } }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
    res.json(user);
};
