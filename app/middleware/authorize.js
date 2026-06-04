// This MUST return a function middleware
const authorizeUser = (permittedRoles) => {
    return (req, res, next) => {
        if (req.role && permittedRoles.includes(req.role)) {
            next();
        } else {
            res.status(403).json({ error: 'Access Denied' });
        }
    };
};

module.exports = authorizeUser;