export const dashboard = (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
};