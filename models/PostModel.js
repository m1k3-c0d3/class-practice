const db = require('../config/db');

const getAllPosts = async () => {
    try {
        const query = 'SELECT * FROM posts';
        const result = await db.query(query);
        return result.rows;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw new Error('Error fetching posts');
    }
}

const addPost = async (post) => {
    try {
        const { title, content, creator } = post;

        const query = 'INSERT INTO posts (title, description, creator) VALUES ($1, $2, $3) RETURNING *';
        const values = [title, content, creator];
        const result = await db.query(query, values);

        return result.rows[0];
    } catch (error) {
        console.error('Error adding post:', error);
        throw new Error('Error adding post');
    }
}

module.exports = {
    getAllPosts, addPost
}