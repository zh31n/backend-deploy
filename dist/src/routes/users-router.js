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
exports.getUsersRoutes = void 0;
const express_1 = __importDefault(require("express"));
const users_service_1 = require("../services/users-service");
const validationUserToken_1 = require("../middlewares/validationUserToken");
const users_repository_1 = require("../repositories/users-repository");
const email_service_1 = require("../services/email-service");
const createUnicCodeConfirm_1 = __importDefault(require("../helpers/createUnicCodeConfirm"));
const getUsersRoutes = () => {
    const usersRouter = express_1.default.Router();
    usersRouter.get('/profile', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        if (!req.user.userId) {
            //@ts-ignore
            return res.status(400).json('not found');
        }
        //@ts-ignore
        const foundedUser = yield users_service_1.usersService.findUserById(+req.user.userId);
        if (!foundedUser) {
            return res.status(404).json('User not found');
        }
        res.status(200).json(foundedUser);
    }));
    //change email
    usersRouter.post('/send-change-email', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.body.oldEmail || !req.body.email)
            return res.status(400).json('no old email');
        const code = (0, createUnicCodeConfirm_1.default)();
        yield users_repository_1.usersRepository.changeForgotHashUser(req.body.oldEmail, code);
        const result = yield email_service_1.emailService.sendCodeChangeEmail(req.body.email, code);
        if (!result) {
            return res.status(400).json('email not send');
        }
        return res.status(200);
    }));
    usersRouter.post('/change-email', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.body.email || !req.body.id) {
            return res.status(400).json('no email for change');
        }
        const result = yield users_service_1.usersService.changeEmail(req.body.email, req.body.id);
        const updatedUser = yield users_service_1.usersService.findUserByEmail(req.body.email);
        if (!result) {
            return res.status(404).json('email not updated');
        }
        res.status(200).json(updatedUser);
    }));
    usersRouter.post('/change-login', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.body.id || !req.body.newLogin || req.body.newLogin === '') {
            return res.status(400).json('no id');
        }
        const result = yield users_service_1.usersService.changeUserLogin(req.body.id, req.body.newLogin);
        if (!result) {
            return res.status(404).json('login not updated');
        }
        return res.status(200).json({ 'result': 'OK' });
    }));
    usersRouter.post('/resend-email-code', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.body.oldEmail || !req.body.email) {
            return res.status(400).json('not enough data');
        }
        const user = yield users_service_1.usersService.findUserByEmail(req.body.oldEmail);
        if (!user) {
            return res.status(404).json('user not found');
        }
        const result = yield email_service_1.emailService.sendCodeChangeEmail(req.body.email, user.emailData.confirmationCode);
        if (!result) {
            return res.status(404).json('code not sent');
        }
        return res.status(200).json({ 'result': 'code send successfully' });
    }));
    return usersRouter;
};
exports.getUsersRoutes = getUsersRoutes;
