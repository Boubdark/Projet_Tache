const mongoose = require('mongoose');

const connect = async () => {
    mongoose.set("strictQuery", true);
    await mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("MongoDB Connected");
        })
        .catch((err) => {
            console.log(err);
        });
};

module.exports = connect;