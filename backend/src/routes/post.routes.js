import {Router} from 'express';
import { createPost, getPosts, updatePost } from '../controllers/post.controller.js';

const router = Router();


/**
 * @openapi
 * /api/v1/posts/create:
 *   post:
 *     summary: Create a new post
 *     tags:
 *       - Posts
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - discription
 *               - age
 *             properties:
 *               name:
 *                 type: string
 *                 example: My Post
 *               discription:
 *                 type: string
 *                 example: This is my first post
 *               age:
 *                 type: number
 *                 example: 25
 *     responses:
 *       201:
 *         description: Post created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.route('/create').post(createPost);

/**
 * @openapi
 * /api/v1/posts/getPosts:
 *   get:
 *     summary: Get all posts
 *     tags:
 *       - Posts
 *     responses:
 *       200:
 *         description: List of posts
 *       500:
 *         description: Internal server error
 */
router.route('/getPosts').get(getPosts);

/**
 * @openapi
 * /api/v1/posts/update/{id}:
 *   patch:
 *     summary: Update a post by id
 *     tags:
 *       - Posts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Post id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated Post
 *               discription:
 *                 type: string
 *                 example: Updated description
 *               age:
 *                 type: number
 *                 example: 26
 *     responses:
 *       200:
 *         description: Post updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Post not found
 *       500:
 *         description: Internal server error
 */
router.route('/update/:id').patch(updatePost);

export default router;