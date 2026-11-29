
import userDAO from "../dao/user.dao.js";

class UserRepository {
    async getByEmail(email, options = {}) {
        return userDAO.getByEmail(email, options);
    }

    async create(userData) {
        return userDAO.create(userData);
    }
}

export default new UserRepository();
