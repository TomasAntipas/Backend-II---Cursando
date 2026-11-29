
import sessionsService from "../services/sessions.service.js";
import config from "../config/index.js";

const cookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 3600000,
    secure: config.NODE_ENV === "production",
    path: "/",
};

export const registerUser = async (req, res, next) => {
    try {
        const user = await sessionsService.register(req.body);

        return res.status(201).json({
            status: "success",
            payload: user,
        });
    } catch (error) {
        next(error);
    }
};

export const loginUser = async (req, res, next) => {
    try {
        const token = await sessionsService.login(req.body);

        res.cookie("currentUser", token, cookieOptions);

        return res.status(200).json({
            status: "success",
            message: "Login correcto",
        });
    } catch (error) {
        next(error);
    }
};

export const currentUser = (req, res) => {
    return res.status(200).json({
        status: "success",
        payload: req.user,
    });
};

export const logoutUser = (req, res) => {
    res.clearCookie("currentUser", {
        httpOnly: true,
        sameSite: "lax",
        secure: config.NODE_ENV === "production",
        path: "/",
    });

    return res.status(200).json({
        status: "success",
        message: "Sesión cerrada",
    });
};
