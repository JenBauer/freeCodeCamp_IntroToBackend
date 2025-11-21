import { Post } from "../models/post.model.js";

// Create a post
const createPost = async (req, res) => {
    try {
        const { name, description, age } = req.body;
        if (!name || !description || !age) {
            return res.status(400).json({message : "All fields are required."})
        }

        const post = await Post.create ({
            name,
            description,
            age,
        });

        res.status(201).json({
            message : "Post created successfully.",
            post: {id: post._id, name: post.name}
        })
    } catch (error) {
        res.status(500).json({message : "Internal Server Error", error: error.message});
    }
}

// Read all posts
const getPosts = async (req, res) => {
    try {
        const getPosts = await Post.find();
        res.status(200).json(getPosts)
    } catch (error) {
        res.status(500).json({message : "Internal Server Error", error: error.message});
    }
}

// Update post
const updatePost = async (req, res) => {
    try {
        // Check for an empty body
        if (Object.keys(req.body).length === 0) { // Looks at the keys (name, age, description)
            return res.status(400).json({message : "No data provided for update."})
        }

        const post = await Post.findByIdAndUpdate(req.params.id, req.body, {new: true});

        // What if we can't find the post?
        if(!post) return res.status(404).json({
            message : "Post not found."
        })

        res.status(200).json({
            message : "Post updated successfully.", post
        })

    } catch (error) {
        res.status(500).json({message : "Internal Server Error", error: error.message});
    }
}

// Delete post
const deletePost = async (req, res) => {
    try {
        // Check for an empty body
        if (Object.keys(req.body).length === 0) { // Looks at the keys (name, age, description)
            return res.status(400).json({message : "No data provided for update."})
        }

        const post = await Post.findByIdAndDelete(req.params.id);

        // What if we can't find the post?
        if(!post) return res.status(404).json({
            message : "Post not found."
        })

        res.status(200).json({
            message : "Post deleted successfully.", post
        })

    } catch (error) {
        res.status(500).json({message : "Internal Server Error", error: error.message});
    }
}

export {
    createPost,
    getPosts,
    updatePost,
    deletePost
}