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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deviceSessionsRepository = void 0;
const mongodb_1 = require("mongodb");
const db_1 = require("./db");
exports.deviceSessionsRepository = {
    saveSession(payload, metadataOfUser) {
        return __awaiter(this, void 0, void 0, function* () {
            const checkSession = yield this.findUserSessionsByUserId(+payload.userId);
            const filteredSession = checkSession === null || checkSession === void 0 ? void 0 : checkSession.sessions.filter(s => s.ip === metadataOfUser.ip && s.deviceName === metadataOfUser.deviceName);
            if (filteredSession && filteredSession.length > 0) {
                const updateResult = yield db_1.deviceSessionCollection.updateOne({
                    userId: +payload.userId, // Сравнение ЧИСЛО === ЧИСЛО
                    sessions: {
                        $elemMatch: {
                            deviceId: +payload.deviceId // Сравнение ЧИСЛО === ЧИСЛО
                        }
                    }
                }, {
                    $set: {
                        'sessions.$.issuedAt': new Date() // Обновляем дату
                    }
                });
                if (updateResult.matchedCount > 0) {
                    console.log(`matched count = ${updateResult.matchedCount}`);
                    return updateResult;
                }
                console.log(`session not updated`);
                return false;
            }
            if (checkSession === null || (checkSession === null || checkSession === void 0 ? void 0 : checkSession.sessions.length) === 0 || (filteredSession === null || filteredSession === void 0 ? void 0 : filteredSession.length) === 0) {
                const userSessionObject = {
                    _id: new mongodb_1.ObjectId,
                    userId: +payload.userId,
                    sessions: [
                        {
                            deviceId: +payload.deviceId,
                            deviceName: metadataOfUser.deviceName,
                            issuedAt: new Date(),
                            ip: metadataOfUser.ip
                        }
                    ],
                };
                return yield db_1.deviceSessionCollection.insertOne(userSessionObject);
            }
            const newSession = {
                deviceId: +payload.deviceId,
                deviceName: metadataOfUser.deviceName,
                issuedAt: new Date(),
                ip: metadataOfUser.ip
            };
            const resultPush = yield db_1.deviceSessionCollection.updateOne({ userId: +payload.userId }, { $push: { sessions: newSession } } // Обновление: добавляем новую сессию в массив 'sessions'
            );
            if (!resultPush) {
                return false;
            }
            return resultPush;
        });
    },
    deleteSession(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.deviceSessionCollection.deleteOne({ userId });
        });
    },
    updateSessionIssuedAt(deviceId, userId, date) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield this.findUserSessionsByUserId(userId);
            const filteredSessions = result.sessions.filter(s => s.deviceId === deviceId);
            if ((result === null || result === void 0 ? void 0 : result.sessions.length) === 0 || filteredSessions.length === 0)
                return null;
            return yield db_1.deviceSessionCollection.updateOne({
                userId,
                "sessions": { $elemMatch: { deviceId } }
            }, { $set: { "sessions.$.issuedAt": date } });
        });
    },
    findUserSessionsByUserId(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.deviceSessionCollection.findOne({ userId }, { projection: { sessions: 1, _id: 0 } });
        });
    },
};
