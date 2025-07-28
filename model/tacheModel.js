const mongoose = require('mongoose');
const tacheSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    }
});
const TacheModel = mongoose.model('tache', tacheSchema);
module.exports = TacheModel;