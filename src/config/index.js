
import "dotenv/config";

const PORT = Number(process.env.PORT ?? 8080);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("PORT debe ser un número entre 1 y 65535.");
}

const NODE_ENV = process.env.NODE_ENV || "development";

const validEnvironments = ["development", "production", "test"];

if (!validEnvironments.includes(NODE_ENV)) {
    throw new Error(
        "NODE_ENV debe ser development, production o test."
    );
}

const MONGO_URL = process.env.MONGO_URL || "";

if (!MONGO_URL) {
    throw new Error("La variable MONGO_URL es obligatoria.");
}

const JWT_SECRET = process.env.JWT_SECRET || "";

if (!JWT_SECRET) {
    throw new Error("La variable JWT_SECRET es obligatoria.");
}

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

const config = {
    PORT,
    NODE_ENV,
    MONGO_URL,
    JWT_SECRET,
    JWT_EXPIRES_IN,
};

export default config;
