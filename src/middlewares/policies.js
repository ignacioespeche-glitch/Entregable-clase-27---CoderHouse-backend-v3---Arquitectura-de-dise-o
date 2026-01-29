export const policies = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).send({ error: "No autorizado" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).send({ error: "Prohibido" });
    }

    next();
  };
};
