import "dotenv/config";
import app from "./app.js";
import sequelize from "./config/db.js";
import "./database/models/index.js"; // ✅ bu joy to'g'ri

const PORT = process.env.PORT || 4001;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connected ✅");

    await sequelize.sync({ alter: true  }); // ← false → true

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error: any) {
    console.error("DB connection error:", error.message);
    process.exit(1);
  }
};

start();