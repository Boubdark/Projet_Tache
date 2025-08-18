const Task = require('../models/Task');
const mongoose = require('mongoose');

exports.create = async (req, res) => {
    const { title, description, priority = 'MEDIUM', assignee, dueDate } = req.body;
    try {
        const task = await Task.create({
            title,
            description,
            priority,
            assignee: assignee || null,
            dueDate: dueDate || null,
            createdBy: req.user.id,
        });
        res.status(201).json(task);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

exports.list = async (req, res) => {
    const { page = 1, limit = 10, status, priority, assignee, createdBy, q, sort } = req.query;

    const filter = {};
    if (status) filter.status = { $in: String(status).split(',') };
    if (priority) filter.priority = { $in: String(priority).split(',') };
    if (assignee && mongoose.Types.ObjectId.isValid(assignee)) filter.assignee = assignee;
    if (createdBy && mongoose.Types.ObjectId.isValid(createdBy)) filter.createdBy = createdBy;
    if (q) filter.$text = { $search: q };
    console.log(filter);

    const skip = (Number(page) - 1) * Number(limit);
    // tri par défaut : récentes d’abord ; on peut passer ?sort=dueDate:asc,priority:desc
    const sortObj = {};
    (sort || 'createdAt:desc').split(',').forEach(pair => {
        const [k, dir] = pair.split(':');
        sortObj[k] = dir === 'asc' ? 1 : -1;
    });

    const [items, total] = await Promise.all([
        Task.find(filter)
            .populate('assignee', 'name email role')
            .populate('createdBy', 'name email role')
            .skip(skip)
            .limit(Number(limit))
            .sort(sortObj),
        Task.countDocuments(filter),
    ]);

    res.json({
        items,
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
    });
};

exports.getOne = async (req, res) => {
    const t = await Task.findById(req.params.id)
        .populate('assignee', 'name email role')
        .populate('createdBy', 'name email role');
    if (!t) return res.status(404).json({ message: 'Tâche introuvable' });
    res.json(t);
};

exports.update = async (req, res) => {
    const { id } = req.params;
    const allowed = ['title', 'description', 'status', 'priority', 'assignee', 'dueDate'];
    const $set = {};
    for (const k of allowed) if (k in req.body) $set[k] = req.body[k];

    const updated = await Task.findByIdAndUpdate(id, { $set }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Tâche introuvable' });
    res.json(updated);
};

exports.remove = async (req, res) => {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Tâche introuvable' });
    res.json({ message: 'Tâche supprimée' });
};
