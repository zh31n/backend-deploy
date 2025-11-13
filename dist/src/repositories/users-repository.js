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
exports.usersRepository = void 0;
const db_1 = require("./db");
exports.usersRepository = {
    createNewUser(newUserData) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.usersCollection.insertOne(newUserData);
            const foundedUser = yield db_1.usersCollection.findOne(result.insertedId);
            return {
                id: foundedUser === null || foundedUser === void 0 ? void 0 : foundedUser.id,
                email: foundedUser === null || foundedUser === void 0 ? void 0 : foundedUser.email,
                userName: foundedUser === null || foundedUser === void 0 ? void 0 : foundedUser.userName,
            };
        });
    },
    findUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.findOne({ id: Number(id) });
        });
    },
    findUsersByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return db_1.usersCollection.findOne({ email: email });
        });
    },
    findUserByLoginOrEmail(loginOrEmail) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.findOne({ $or: [{ userName: loginOrEmail }, { email: loginOrEmail }] });
        });
    },
    findUserByEmailToken(token) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.findOne({ "emailData.confirmationCode": token });
        });
    },
    changeVerificationStatus(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ id }, {
                $set: {
                    'emailData.isVerified': true,
                    'emailData.sentEmails': 0,
                    'emailData.confirmationCode': null
                }
            });
        });
    },
    countSentEmails(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ email }, { $inc: { 'emailData.sentEmails': 1 } });
        });
    },
    changeForgotHashUser(email, hash) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ email }, { $set: { 'emailData.confirmationCode': hash } });
        });
    },
    changePasswordHashAndSaltForUser(email, hash, salt) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ email }, {
                $set: {
                    'passwordHash': hash, passwordSalt: salt,
                    'emailData.confirmationCode': null,
                    'emailData.sentEmails': 0,
                }
            });
        });
    },
    changeEmail(email, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ id: +id }, {
                $set: {
                    'email': email
                }
            });
        });
    },
    changeUserLogin(id, newLogin) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ id: +id }, {
                $set: { 'userName': newLogin }
            });
        });
    }
};
