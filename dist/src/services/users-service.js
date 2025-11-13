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
exports.usersService = void 0;
const users_repository_1 = require("../repositories/users-repository");
const bcrypt_1 = __importDefault(require("bcrypt"));
const date_fns_1 = require("date-fns");
const email_service_1 = require("./email-service");
const CreateUid_1 = require("../helpers/CreateUid");
const createUnicCodeConfirm_1 = __importDefault(require("../helpers/createUnicCodeConfirm"));
exports.usersService = {
    createUser(inputUserData) {
        return __awaiter(this, void 0, void 0, function* () {
            const passwordSalt = yield bcrypt_1.default.genSalt(10);
            const passwordHash = yield this._generateHash(inputUserData.password, passwordSalt);
            //nanoid cfg for confirmation code
            const code = (0, createUnicCodeConfirm_1.default)();
            const newId = (0, CreateUid_1.createNewUnicId)();
            const newUser = {
                createdAt: new Date,
                passwordSalt: passwordSalt,
                passwordHash: passwordHash,
                userName: inputUserData.login,
                id: +newId,
                email: inputUserData.email,
                emailData: {
                    confirmationCode: code,
                    expiresIn: (0, date_fns_1.add)(new Date(), { hours: 24 }),
                    isVerified: false,
                    sentEmails: 0,
                    forgotPasswordHash: null
                },
                cart: []
            };
            const result = users_repository_1.usersRepository.createNewUser(newUser);
            yield email_service_1.emailService.sendVerificationEmail(inputUserData.email);
            yield this.countSentEmails(inputUserData.email);
            return result;
        });
    },
    findUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield users_repository_1.usersRepository.findUserById(id);
        });
    },
    countSentEmails(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield users_repository_1.usersRepository.countSentEmails(email);
        });
    },
    findUserByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield users_repository_1.usersRepository.findUsersByEmail(email);
        });
    },
    checkCredentials(loginOrEmail, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield users_repository_1.usersRepository.findUserByLoginOrEmail(loginOrEmail);
            if (!user)
                return false;
            if (!user.emailData.isVerified)
                return false;
            const passwordHash = yield this._generateHash(password, user.passwordSalt);
            if (user.passwordHash === passwordHash) {
                return user;
            }
        });
    },
    findUserByEmailToken(token) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield users_repository_1.usersRepository.findUserByEmailToken(token);
        });
    },
    changeVerificationStatus(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield users_repository_1.usersRepository.changeVerificationStatus(id);
        });
    },
    forgotPassword(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield exports.usersService.findUserByEmail(email);
            if (!user)
                return false;
            const code = (0, createUnicCodeConfirm_1.default)();
            yield users_repository_1.usersRepository.changeForgotHashUser(email, code);
            yield this.countSentEmails(email);
            return yield email_service_1.emailService.forgotPassword(email, code);
        });
    },
    resetPassword(email, password, code) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield users_repository_1.usersRepository.findUsersByEmail(email);
            if (!user)
                return false;
            if (user.emailData.confirmationCode !== code)
                return false;
            const passwordSalt = yield bcrypt_1.default.genSalt(10);
            const passwordHash = yield this._generateHash(password, passwordSalt);
            const result = yield users_repository_1.usersRepository.changePasswordHashAndSaltForUser(email, passwordHash, passwordSalt);
            if (!result)
                return false;
            yield email_service_1.emailService.notificationAboutChangePassword(email);
            return result;
        });
    },
    _generateHash(password, salt) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield bcrypt_1.default.hash(password, salt);
        });
    },
    verifyResetCode(email, code) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield users_repository_1.usersRepository.findUsersByEmail(email);
            if (!user) {
                return false;
            }
            return user.emailData.confirmationCode === code.toUpperCase();
        });
    },
    changeEmail(newEmail, id) {
        return __awaiter(this, void 0, void 0, function* () {
            const foundedUser = yield exports.usersService.findUserById(+id);
            if (!foundedUser) {
                return false;
            }
            const result = yield users_repository_1.usersRepository.changeEmail(newEmail, id);
            if (!result) {
                return false;
            }
            return result;
        });
    },
    changeUserLogin(id, newLogin) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield users_repository_1.usersRepository.changeUserLogin(id, newLogin);
            if (result.modifiedCount !== 1) {
                return false;
            }
            return result;
        });
    }
};
