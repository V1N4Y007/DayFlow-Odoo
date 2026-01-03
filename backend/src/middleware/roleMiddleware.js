export const isAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN")
    return res.status(403).json({ message: "Admin access only" });
  next();
};

export const isHR = (req, res, next) => {
  if (req.user.role !== "HR")
    return res.status(403).json({ message: "HR access only" });
  next();
};

export const isAdminOrHR = (req, res, next) => {
  if (req.user.role !== "ADMIN" && req.user.role !== "HR")
    return res.status(403).json({ message: "Admin or HR access only" });
  next();
};