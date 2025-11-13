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
exports.getAuthRoutes = void 0;
const express_1 = require("express");
const users_service_1 = require("../services/users-service");
const validation_registration_mw_1 = require("../middlewares/validation-registration-mw");
const input_validation_mw_1 = require("../middlewares/input-validation-mw");
const device_sessions_service_1 = require("../services/device-sessions-service");
const email_service_1 = require("../services/email-service");
const limiter_reqs_emails_1 = require("../middlewares/limiter-reqs-emails");
const CreateUid_1 = require("../helpers/CreateUid");
const useragent_1 = __importDefault(require("useragent"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getAuthRoutes = () => {
    const authRouter = (0, express_1.Router)({});
    authRouter.post('/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield users_service_1.usersService.checkCredentials(req.body.loginorEmail, req.body.password);
        const agent = useragent_1.default.parse(req.headers['user-agent']);
        const metadataOfUser = {
            ip: req.ip || req.socket.remoteAddress,
            deviceName: agent.device.toString(),
        };
        if (user) {
            const payloadToken = {
                userId: String(user.id),
                deviceId: String((0, CreateUid_1.createNewUnicId)())
            };
            const sessions = yield device_sessions_service_1.deviceSessionsService.findUsersSessionsByUserId(user.id.toString());
            const filteredSession = sessions === null || sessions === void 0 ? void 0 : sessions.sessions.filter(s => s.ip === metadataOfUser.ip && s.deviceName === metadataOfUser.deviceName);
            if (filteredSession && filteredSession.length > 0)
                payloadToken.deviceId = filteredSession[0].deviceId.toString();
            const tokens = yield device_sessions_service_1.deviceSessionsService.createSession(payloadToken, metadataOfUser);
            const maxAge = 30 * 24 * 60 * 60 * 1000;
            res.cookie('refresh-token', tokens.refresh_token, { httpOnly: true, maxAge });
            return res.status(200).json({
                token: tokens.access_token,
                userData: { email: user.email, id: user.id, login: user.userName }
            });
        }
        if (!user)
            return res.status(401).json({ error: 'Invalid login or password' });
        res.status(200).json({ result: user });
    }));
    authRouter.post('/register', validation_registration_mw_1.validationRegistrationMw, input_validation_mw_1.inputValidationMw, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const inputUserData = {
            email: req.body.email,
            login: req.body.login,
            password: req.body.password
        };
        const findCopyEmail = yield users_service_1.usersService.findUserByEmail(inputUserData.email);
        if (findCopyEmail) {
            return res.status(400).send({ message: 'Email already in use' });
        }
        const result = yield users_service_1.usersService.createUser(inputUserData);
        if (result) {
            res.status(200).json({ message: 'success' });
        }
    }));
    authRouter.post('/verify', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield email_service_1.emailService.confirmEmail(req.body.token);
        if (!result) {
            res.sendStatus(401).json({ error: 'error' });
        }
        res.status(200).json({ result: 'success' });
    }));
    authRouter.post('/resend-email', limiter_reqs_emails_1.limiter, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        yield email_service_1.emailService.resendVerificationEmail(req.body.email);
        yield users_service_1.usersService.countSentEmails(req.body.email);
        res.sendStatus(200);
    }));
    authRouter.post('/resend-forgot-code', limiter_reqs_emails_1.limiter, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield users_service_1.usersService.findUserByEmail(req.body.email);
        const result = yield email_service_1.emailService.forgotPassword(req.body.email, user === null || user === void 0 ? void 0 : user.emailData.confirmationCode);
        if (result) {
            res.status(200).json({ result: 'success' });
        }
        return res.status(400).json({ result: 'no email or confirm code' });
    }));
    authRouter.post('/forgot-password', limiter_reqs_emails_1.limiter, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield users_service_1.usersService.forgotPassword(req.body.email);
        if (!result) {
            res.sendStatus(401).json({ error: 'error' });
        }
        return res.status(200).json({ result: 'success' });
    }));
    authRouter.post('/verify-forgot-code', limiter_reqs_emails_1.limiter, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const { email, code } = req.body;
        const result = users_service_1.usersService.verifyResetCode(email, code);
        if (!result) {
            res.sendStatus(401).json({ error: 'error' });
        }
        return res.status(200).json({ result: 'success' });
    }));
    authRouter.post('/reset-password', limiter_reqs_emails_1.limiter, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.body.code) {
            return res.sendStatus(401).json({ error: 'error' });
        }
        const result = yield users_service_1.usersService.resetPassword(req.body.email, req.body.password, req.body.code);
        if (!result) {
            res.sendStatus(401).json({ error: 'error' });
        }
        return res.status(200).json({ result: 'success' });
    }));
    authRouter.delete('/logout', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.cookies['refresh-token']) {
            return res.status(401).json({ error: 'error' });
        }
        const refresh_secret = process.env.JWT_REFRESH_SECRET;
        const infoToken = jsonwebtoken_1.default.verify(req.cookies['refresh-token'], refresh_secret);
        //@ts-ignore
        const result = yield device_sessions_service_1.deviceSessionsService.deleteSession(infoToken.userId);
        if (!result) {
            res.sendStatus(401).json({ error: 'error' });
        }
        res.sendStatus(200);
    }));
    authRouter.post('/refresh', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const token = req.cookies['refresh-token'];
        if (!token) {
            return res.sendStatus(401).json({ error: 'error' });
        }
        const resultVerifyToken = yield device_sessions_service_1.deviceSessionsService.validateRefreshToken(token);
        if (!resultVerifyToken) {
            return res.sendStatus(401).json({ error: 'error' });
        }
        // @ts-ignore
        const tokens = yield device_sessions_service_1.deviceSessionsService.updateSession(+resultVerifyToken.deviceId, +resultVerifyToken.userId);
        // @ts-ignore
        const user = yield users_service_1.usersService.findUserById(resultVerifyToken.userId);
        const response = {
            token: tokens.access_token,
            userName: user === null || user === void 0 ? void 0 : user.userName,
            id: user === null || user === void 0 ? void 0 : user.id,
            email: user === null || user === void 0 ? void 0 : user.email,
        };
        res.cookie('refresh-token', tokens.refresh_token);
        res.status(200).json(response);
    }));
    return authRouter;
};
exports.getAuthRoutes = getAuthRoutes;
