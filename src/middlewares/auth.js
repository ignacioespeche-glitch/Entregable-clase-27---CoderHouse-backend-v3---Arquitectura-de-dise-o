export const auth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).send("No autorizado");
  }
  next();
};
