require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
const db = require("./models");
require("./models/medicineAssociation");
require("./models/associations");
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {

        await sequelize.authenticate();

        console.log("Database connected successfully.");
  await sequelize.sync({ alter: false });
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {

        console.error("Unable to connect to the database.");
        console.error(error.message);

    }
}

startServer();