const router = require("express").Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const posts = await db.query(`
      SELECT posts.*, users.username
      FROM posts
      JOIN users ON users.id = posts.user_id
      ORDER BY posts.id DESC
    `);

    res.json(posts.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

module.exports = router;
