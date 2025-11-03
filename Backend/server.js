const express = require("express");
const cors = require("cors");
const oracledb = require("oracledb");
// const bcrypt = require("bcryptjs");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

console.log('Backend started...');

try {
  oracledb.initOracleClient({ libDir: "C:\\oracle\\instantclient_11_2" });
  console.log("✅ Oracle Client initialized in Thick Mode");
} catch (err) {
  console.error("❌ Error initializing Oracle Client:", err);
}

const dbConfig = {
  user: "system",
  password: "varunmsi",
  connectString: "localhost:1521/xe", 
};

const getDbConnection = async () => {
  try {
    const connection = await oracledb.getConnection(dbConfig);
    console.log("✅ Connected to Oracle Database");
    return connection;
  } catch (err) {
    console.error("❌ Error connecting to Oracle DB:", err);
  }
};

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  console.log("🔍 Login request received:", req.body);

  // Check required fields
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  let connection;

  try {
    connection = await getDbConnection();

    // 🧑‍🎓 Check Students Table
    const studentQuery = `
      SELECT name, email, created_at
      FROM students
      WHERE email = :email AND password = :password
    `;
    const studentResult = await connection.execute(studentQuery, { email, password });

    if (studentResult.rows.length > 0) {
      const [name, email, createdAt] = studentResult.rows[0];
      return res.json({
        message: "✅ Login successful as Student",
        role: "student",
        user: { name, email, createdAt }
      });
    }

    // 👩‍💼 Check Admin Table
    const adminQuery = `
      SELECT name, email, created_at
      FROM admin
      WHERE email = :email AND password = :password
    `;
    const adminResult = await connection.execute(adminQuery, { email, password });

    if (adminResult.rows.length > 0) {
      const [name, email, createdAt] = adminResult.rows[0];
      return res.json({
        message: "✅ Login successful as Admin",
        role: "admin",
        user: { name, email, createdAt }
      });
    }

    // ❌ If not found in either table
    return res.status(401).json({ message: "❌ Invalid email or password" });

  } catch (err) {
    console.error("❌ Error during login:", err);
    return res.status(500).json({ message: "Server error during login" });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("⚠️ Error closing DB connection:", err);
      }
    }
  }
});






const PORT = 5001;
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  await getDbConnection();
});
