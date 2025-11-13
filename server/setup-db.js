const dotenv = require("dotenv");
const sequelize = require("./config/database");
const Admin = require("./models/Admin");
const User = require("./models/User");
const Message = require("./models/Message");
const AuthorizedUser = require("./models/AuthorizedUser");

dotenv.config();

(async () => {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();
    console.log("Connected successfully!");

    console.log("Syncing models...");
    await sequelize.sync({ force: true });
    console.log("Database & tables created successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Database setup failed:", error);
    process.exit(1);
  }
})();
