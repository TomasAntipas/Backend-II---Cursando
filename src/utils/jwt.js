
import jwt from "jsonwebtoken";
import config from "../config/index.js";

export const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        },
        config.JWT_SECRET,
        {
            expiresIn: config.JWT_EXPIRES_IN,
        }
    );
};

export const verifyToken = (token) => {
    return jwt.verify(token, config.JWT_SECRET);
};
