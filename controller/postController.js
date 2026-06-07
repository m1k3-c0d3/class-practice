const Post = require('../models/PostModel');

const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.getAllPosts();
        
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'An error occurred', error: error.message });
    }
}

const addPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        // Validate input (you can add more validation as needed)
        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }

        const newPost = {
            title,
            content,
            creator: req.user // Assuming the user ID is stored in the request object by the auth middleware
        }

        const createdPost = await Post.addPost(newPost);
        res.status(201).json({
            message: 'Post created successfully',
            post: createdPost
        });
    } catch (error) {
        res.status(500).json({ message: 'An error occurred', error: error.message });
    }
}

module.exports = {
    getAllPosts, addPost
}