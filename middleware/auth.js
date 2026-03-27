// middleware/validateNoteInput.js

export const validateNoteInput = (req, res, next) => {
  const { title, body } = req.body;

  // Check title
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: true,
      message: 'title is required',
    });
  }

  // Check body
  if (!body || typeof body !== 'string' || body.trim() === '') {
    return res.status(400).json({
      error: true,
      message: 'body is required',
    });
  }

  // If everything is valid
  next();
};