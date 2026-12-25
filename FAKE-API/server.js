const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs/promises");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());

const readDb = async () => JSON.parse(await fs.readFile(DB_PATH, "utf8"));
const writeDb = async (db) =>
  fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");

app.get("/", (_req, res) => {
  res.json({
    name: "SabziDev API",
    endpoints: {
      stats: "GET /stats",
      admins: "GET /admins",
      authors: "GET /authors",
      projects: "GET /projects",
      updateAdmin: "PATCH /admins/:id",
    },
  });
});

app.get("/stats", async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.stats);
  } catch (error) {
    next(error);
  }
});

app.get("/admins", async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.admins);
  } catch (error) {
    next(error);
  }
});

app.patch("/admins/:id", async (req, res, next) => {
  try {
    const db = await readDb();
    const admin = db.admins.find(
      (item) => String(item.id) === String(req.params.id),
    );

    if (!admin) {
      return res
        .status(404)
        .json({ message: "Admin not found - ادمین پیدا نشد" });
    }

    const { profile, settings } = req.body;

    if (profile !== undefined) admin.profile = { ...admin.profile, ...profile };
    if (settings !== undefined) admin.settings = settings;

    await writeDb(db);
    res.json(admin);
  } catch (error) {
    next(error);
  }
});

app.get("/authors", async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.authors);
  } catch (error) {
    next(error);
  }
});

app.get("/projects", async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.projects);
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Server Error - خطای سرور" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SabziDev API running on port ${PORT}`);
});
