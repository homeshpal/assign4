// index.js

const express = require('express');
const mongoose = require('mongoose');
const Blog = require('./models/Blog'); // our Blog model

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Test route
app.get('/', (req, res) => {
  res.send('Hello, your server is running!');
});

// Create a new blog
app.post('/blogs', async (req, res) => {
  try {
    const newBlog = new Blog({
      title: req.body.title,
      content: req.body.content
    });
    await newBlog.save();
    res.status(201).send('Blog saved!');
  } catch (err) {
    res.status(400).send(err);
  }
});

// Get all blogs
app.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
