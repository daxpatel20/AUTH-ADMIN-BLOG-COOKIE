const isAuth = (req, res, next) => {
    if (!req.cookies || !req.cookies.userId) {
        return res.redirect("/login");
    }
    next();
};

module.exports = isAuth;
