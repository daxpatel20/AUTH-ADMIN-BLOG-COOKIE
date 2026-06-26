const User = require("../models/userModel");

const loginPage = (req, res) => {
    if (req.cookies.userId) return res.redirect("/dashboard");
    res.render("adminSignin", { error: null });
};

const registerPage = (req, res) => {
    if (req.cookies.userId) return res.redirect("/dashboard");
    res.render("adminSignup", { error: null });
};

const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.render("adminSignup", { error: "All fields are required" });
        }

        const existUser = await User.findOne({ email });

        if (existUser) {
            return res.render("adminSignup", { error: "Email already registered" });
        }

        await User.create({ name, email, password });
        return res.redirect("/login");
    } catch (error) {
        return res.render("adminSignup", { error: "Signup failed" });
    }
};

const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.password !== password) {
            return res.render("adminSignin", { error: "Invalid email or password" });
        }

        res.cookie("userId", user._id.toString(), {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.redirect("/dashboard");
    } catch (error) {
        return res.render("adminSignin", { error: "Login failed" });
    }
};

const logout = (req, res) => {
    res.clearCookie("userId");
    return res.redirect("/login");
};

module.exports = {
    loginPage,
    registerPage,
    signUp,
    signIn,
    logout
};
