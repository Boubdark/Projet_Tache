const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        email: {type: String, required: true, unique: true, lowercase: true, trim: true},
        name: {type: String, required: true, trim: true},
        password: {type: String, required: true, minlength: 8},
        role: {type: String, enum: ['admin', 'member'], default: 'member', index: true},
        active: {type: Boolean, default: true}
    },
    {timestamps: true}
);

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema);
