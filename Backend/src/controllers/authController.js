"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usercheck = exports.signout = exports.login = exports.signup = void 0;
const prismaClient_1 = __importDefault(require("../models/prismaClient"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const token_1 = require("../utils/token");
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("at signup page");
    const strongPasswordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    try {
        const { firstName, lastName, email, password, passwordAgain } = req.body;
        console.log('firstName', firstName);
        console.log('lastName', lastName);
        console.log('email', email);
        console.log('password', password);
        console.log('passwordAgain', passwordAgain);
        const name = firstName + " " + lastName;
        if (!firstName || !lastName || !email || !password || !passwordAgain) {
            console.log("fill all the fields");
            return;
        }
        const userExist = yield prismaClient_1.default.user.findUnique({
            where: {
                email: email
            }
        });
        if (userExist) {
            console.log(" user already exist");
            return;
        }
        function isstrongPassword(password) {
            return strongPasswordRegex.test(password);
        }
        if (!isstrongPassword) {
            console.log('fill strong password');
            return;
        }
        if (password != passwordAgain) {
            console.log("password does not match");
            return;
        }
        const hashedPassword = bcryptjs_1.default.hashSync(password, 10);
        const newUser = yield prismaClient_1.default.user.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword
            }
        });
        if (newUser) {
            console.log(" ur account is created");
            //give token to user
            yield (0, token_1.token)(email, res);
            res.status(201).json({ messge: "Account has been creadted successfully" });
        }
    }
    catch (error) {
        console.log(error);
    }
});
exports.signup = signup;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("at login page");
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            console.log("fill all the fields");
            return;
        }
        const userExist = yield prismaClient_1.default.user.findUnique({
            where: {
                email: email
            }
        });
        if (!userExist) {
            console.log(" user does not exist");
            return;
        }
        const passwordCheck = bcryptjs_1.default.compareSync(password, userExist.password);
        if (!passwordCheck) {
            console.log("wronggg passwordd");
            return;
        }
        if (passwordCheck) {
            console.log("account login ");
            //token part
            yield (0, token_1.token)(email, res);
            return res.status(201).json({ message: "Account login successfully" });
        }
    }
    catch (error) {
        console.log(error);
    }
});
exports.login = login;
const signout = (req, res) => {
    // console.log('at sign out');
    res.clearCookie('LOGIN_TOKEN');
    res.status(200).json({ message: "Log out" });
    //  console.log('after login token');
};
exports.signout = signout;
//usercheck
const usercheck = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaClient_1.default.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                email: true,
                name: true,
                rating: true,
                profilePic: true,
                createdAt: true,
                gameAsPlayer1: true,
                gameAsPlayer2: true
            }
        });
        res.status(201).json({ user: user });
    }
    catch (error) {
        res.status(401).json({ message: "error in userCheck" });
    }
});
exports.usercheck = usercheck;
