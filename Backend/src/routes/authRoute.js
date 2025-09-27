"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const Router = express_1.default.Router();
Router.get("/test", () => {
    console.log("router is on");
});
Router.post('/signup', authController_1.signup);
Router.post('/login', authController_1.login);
Router.post('/signout', authController_1.signout);
Router.get('/checkAuth', authMiddleware_1.tokenCheck, authController_1.usercheck);
exports.default = Router;
