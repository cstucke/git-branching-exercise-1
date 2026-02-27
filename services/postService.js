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
