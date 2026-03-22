export const authorize = (...roles) => {
    return (req, res, next) => {
        // Check if the user's role is included in the allowed roles for this route
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `User role ${req.user?.role || 'None'} is not authorized to access this resource` 
            });
        }
        next();
    };
};