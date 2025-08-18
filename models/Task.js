const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        status: {
            type: String,
            enum: ['OPEN', 'IN_PROGRESS', 'DONE', 'BLOCKED'],
            default: 'OPEN',
            index: true
        },
        priority: {
            type: String,
            enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
            default: 'MEDIUM',
            index: true
        },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
        dueDate: { type: Date, default: null }
    },
    { timestamps: true }
);

TaskSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Task', TaskSchema);
