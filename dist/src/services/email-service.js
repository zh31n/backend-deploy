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
exports.emailService = void 0;
const users_service_1 = require("./users-service");
const nodemailer_1 = __importDefault(require("nodemailer"));
require('dotenv').config();
const transporter = nodemailer_1.default.createTransport({
    host: 'smtp.mail.ru',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_ADRESS,
        pass: process.env.EMAIL_PASS,
    },
});
exports.emailService = {
    sendVerificationEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield users_service_1.usersService.findUserByEmail(email);
            if (!user)
                return null;
            const mailOptions = {
                from: process.env.EMAIL_ADRESS,
                to: email,
                subject: 'Подтверждение регистрации',
                html: `<p>Здравствуйте!</p>
           <p>Ваш код подтверждения</p>
           <p>${user.emailData.confirmationCode}</p>`,
            };
            try {
                const result = yield transporter.sendMail(mailOptions);
                console.log('Письмо с подтверждением отправлено' + result);
            }
            catch (error) {
                console.error('Ошибка отправки письма:', error);
                throw error; // Пробросьте ошибку, чтобы ее обработали в роуте
            }
        });
    },
    confirmEmail(token) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield users_service_1.usersService.findUserByEmailToken(token);
            if (!user) {
                return false;
            }
            if (user.emailData.confirmationCode === token && user.emailData.expiresIn > new Date()) {
                return yield users_service_1.usersService.changeVerificationStatus(user.id);
            }
            return false;
        });
    },
    resendVerificationEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.sendVerificationEmail(email);
        });
    },
    forgotPassword(email, code) {
        return __awaiter(this, void 0, void 0, function* () {
            const mailOptions = {
                from: process.env.EMAIL_ADRESS,
                to: email,
                subject: 'Восстановление пароля',
                html: `<p>Здравствуйте!</p>
           <p>Ващ код для восстановления пароля</p>
           <h1>${code}</h1>`,
            };
            try {
                const result = yield transporter.sendMail(mailOptions);
                console.log('Письмо с подтверждением отправлено' + result);
                return result;
            }
            catch (error) {
                console.error('Ошибка отправки письма:', error);
            }
        });
    },
    notificationAboutChangePassword(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const mailOptions = {
                from: process.env.EMAIL_ADRESS,
                to: email,
                subject: 'Смена пароля',
                html: `<p>Здравствуйте!</p>
           <p>Смена пароля прошла успешна</p>`
            };
            try {
                const result = yield transporter.sendMail(mailOptions);
                console.log('Письмо с оповещением отправлено' + result);
                return result;
            }
            catch (error) {
                console.error('Ошибка отправки письма:', error);
            }
        });
    },
    sendCodeChangeEmail(email, code) {
        return __awaiter(this, void 0, void 0, function* () {
            const mailOptions = {
                from: process.env.EMAIL_ADRESS,
                to: email,
                subject: 'Смена почты',
                html: `<p>Здравствуйте!</p>
           <p>Ващ код для подтверждения новой почты</p>
           <h1>${code}</h1>`,
            };
            try {
                const result = yield transporter.sendMail(mailOptions);
                console.log('Письмо с оповещением отправлено' + result);
                return result;
            }
            catch (error) {
                console.error('Ошибка отправки письма:', error);
            }
        });
    }
};
