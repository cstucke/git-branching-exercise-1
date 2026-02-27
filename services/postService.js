import pool from "../config/db.js";

export async function createPost(title, content) {
  const query = `
    INSERT INTO posts (title, content) 
    VALUES ($1, $2) 
    RETURNING *;
  `;
  const values = [title, content];

  try {
    const result = await pool.query(query, values);
    console.log("Post created successfully!");
    return result.rows[0];
  } catch (error) {
    console.error("Error creating post:", error.message);
    throw error;
  }
}

export async function deletePost(id) {
  const query = "DELETE FROM posts WHERE id = $1 RETURNING id;";
  try {
    const { rows } = await pool.query(query, [id]);
    if (rows.length === 0) {
      console.log(`⚠️ No post found with ID: ${id}`);
      return false;
    }
    console.log(`✅ Post ${id} deleted successfully.`);
    return true;
  } catch (error) {
    console.error("❌ Error deleting post:", error.message);
    throw error;
  }
}
