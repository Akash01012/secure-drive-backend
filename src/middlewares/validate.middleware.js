export const validate = fields => (req, res, next) => {
  for (const field of fields) {
    if (!req.body[field]) {
      return res.status(400).json({
        success: false,
        message: `${field} is required`
      });
    }
  }
  next();
};
