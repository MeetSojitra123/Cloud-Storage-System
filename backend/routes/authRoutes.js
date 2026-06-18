const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.get(
    "/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);

router.get(
    "/google/callback",
    passport.authenticate("google", {
        failureRedirect: "/login"
    }),
    (req, res) => {

        const token = jwt.sign(
            {
                userId: req.user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
        res.redirect(
            `${clientUrl}/?token=${token}&name=${encodeURIComponent(
                req.user.displayName
            )}&email=${encodeURIComponent(
                req.user.email
            )}&photo=${encodeURIComponent(
                req.user.photo || ""
            )}`
        );
    }
);

module.exports = router;