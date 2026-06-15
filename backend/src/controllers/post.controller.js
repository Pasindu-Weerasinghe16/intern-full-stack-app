import {Post} from '../models/post.model.js';

export const createPost = async (req, res) => {
    try {
        const { name, discription, age } = req.body;

        if (!name || !discription || !age) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const post = new Post({ name, discription, age });
        await post.save();
        res.status(201).json(post);

    } catch (error) {
        res.status(500).json({ message: 'Internal Server error' });
    }
};



export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Internal Server error' });
    }
};


export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, discription, age } = req.body;

        if (!name && !discription && !age) {
            return res.status(400).json({ message: 'At least one field is required' });
        }

        const updatedPost = await Post.findByIdAndUpdate(
            id,
            {
                ...(name !== undefined ? { name } : {}),
                ...(discription !== undefined ? { discription } : {}),
                ...(age !== undefined ? { age } : {}),
            },
            { new: true, runValidators: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        return res.status(200).json({
            message: 'Post updated successfully',
            post: updatedPost,
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server error' });
    }
};
