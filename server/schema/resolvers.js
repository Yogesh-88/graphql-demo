import User from "../models/User.js";
import Post from "../models/Post.js";

export const resolvers = {
  Query: {
    users: async () => {
      return await User.find({});
    },

    user: async (parent, { id }) => {
      return await User.findById(id);
    },

    posts: async () => {
      return await Post.find({}).populate("author");
    },

    post: async (parent, { id }) => {
      return await Post.findById(id).populate("author");
    },

    publishedPosts: async () => {
      return await Post.find({ published: true }).populate("author");
    },
  },

  Mutation: {
    createUser: async (parent, { input }) => {
      const user = new User(input);
      return await user.save();
    },

    updateUser: async (parent, { id, input }) => {
      return await User.findByIdAndUpdate(id, input, { new: true });
    },

    deleteUser: async (parent, { id }) => {
      await User.findByIdAndDelete(id);
      await Post.deleteMany({ author: id });
      return true;
    },

    createPost: async (parent, { input }) => {
      const { authorId, ...postData } = input;

      const post = new Post({
        ...postData,
        author: authorId,
      });

      await post.save();
      return await Post.findById(post._id).populate("author");
    },

    updatePost: async (parent, { id, input }) => {
      return await Post.findByIdAndUpdate(id, input, { new: true }).populate(
        "author"
      );
    },

    deletePost: async (parent, { id }) => {
      await Post.findByIdAndDelete(id);
      return true;
    },

    publishPost: async (parent, { id }) => {
      return await Post.findByIdAndUpdate(
        id,
        {
          published: true,
        },
        {
          new: true,
        }
      ).populate("author");
    },
  },

  User: {
    posts: async (parent) => {
      return await Post.find({ author: parent._id });
    },
  },
};
