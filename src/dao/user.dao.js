
import User from "../models/User.js";

class UserDAO {
    async getByEmail(email, options = {}) {
        const query = User.findOne({ email });

        if (options.includePassword) {
            query.select("+password");
        }

        return query;
    }

    async create(userData) {
        return User.create(userData);
    }
}

export default new UserDAO();
