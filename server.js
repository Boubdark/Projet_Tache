require('dotenv').config();
const connect = require('./config/db');
const app = require("./app");

(async () => {
    await connect();
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`🚀 API running on http://localhost:${port}`));
})();
