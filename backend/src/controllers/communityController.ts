import { Request, Response } from 'express';
import { Post } from '../models/Forum';

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().populate('author', 'name avatar').sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, category } = req.body;
    const post = new Post({
      title,
      content,
      category,
      author: (req as any).user._id,
      replies: []
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const addReply = async (req: Request, res: Response) => {
  try {
    const { content } = req.body;
    const post = await Post.findById(req.params.id);

    if (post) {
      const reply = {
        author: (req as any).user._id,
        content,
        createdAt: new Date(),
      };

      post.replies.push(reply);
      await post.save();
      res.status(201).json(post);
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
