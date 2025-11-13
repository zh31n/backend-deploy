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
exports.deviceSessionsService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const device_sessions_repository_1 = require("../repositories/device-sessions-repository");
const DateHelperToken_1 = require("../helpers/DateHelperToken");
require('dotenv').config();
const secret_access = process.env.JWT_ACCESS_SECRET;
const secret_refresh = process.env.JWT_REFRESH_SECRET;
exports.deviceSessionsService = {
    createSession(payload, metadataOfUser) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!secret_access || !secret_refresh) {
                console.error("Error: JWT_SECRET is not defined!");
                return null;
            }
            const access_token = jsonwebtoken_1.default.sign(payload, secret_access, { expiresIn: '1m' });
            const refresh_token = jsonwebtoken_1.default.sign(payload, secret_refresh, { expiresIn: '30d' });
            const result = yield device_sessions_repository_1.deviceSessionsRepository.saveSession(payload, metadataOfUser);
            if (!result) {
                return null;
            }
            return {
                access_token,
                refresh_token,
            };
        });
    },
    deleteSession(token) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield device_sessions_repository_1.deviceSessionsRepository.deleteSession(+token);
        });
    },
    validateAccessToken(token) {
        return __awaiter(this, void 0, void 0, function* () {
            return jsonwebtoken_1.default.verify(token, secret_access);
        });
    },
    findUsersSessionsByUserId(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield device_sessions_repository_1.deviceSessionsRepository.findUserSessionsByUserId(+userId);
        });
    },
    validateRefreshToken(token) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = jsonwebtoken_1.default.verify(token, secret_refresh);
            // @ts-ignore find sessions
            const sessions = yield this.findUsersSessionsByUserId(+result.userId);
            // @ts-ignore filter founded sessions of deviceId
            const foundedSessions = sessions === null || sessions === void 0 ? void 0 : sessions.sessions.filter((s) => +result.deviceId === s.deviceId);
            if (!foundedSessions || foundedSessions.length === 0) {
                // Если нет найденных сессий, токен невалиден или сессия устарела/удалена
                console.log("validateRefreshToken: No matching sessions found for deviceId.");
                return null;
            }
            const session = foundedSessions[0]; // Теперь мы знаем, что foundedSessions[0] существует
            // @ts-ignore create type date of jwt token
            const tokenIssuedAt = new Date(result.iat * 1000);
            const isTrue = (0, DateHelperToken_1.dateHelperToken)(session.issuedAt, tokenIssuedAt);
            if (!isTrue) {
                console.log("validateRefreshToken: Token issuedAt does not match session issuedAt.");
                return null;
            }
            // return data from token(deviceId,userId, date of issued and expires date)
            return result;
        });
    },
    updateSession(deviceId, userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const payloadToken = {
                deviceId: deviceId,
                userId: userId
            };
            const date = new Date();
            const access_token = jsonwebtoken_1.default.sign(payloadToken, secret_access, { expiresIn: '15m' });
            const refresh_token = jsonwebtoken_1.default.sign(payloadToken, secret_refresh, { expiresIn: '30d' });
            const result = yield device_sessions_repository_1.deviceSessionsRepository.updateSessionIssuedAt(deviceId, userId, date);
            if (!result) {
                return null;
            }
            return {
                access_token,
                refresh_token,
            };
        });
    }
};
