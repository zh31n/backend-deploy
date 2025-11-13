"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.limiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
exports.limiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 60 * 1000, // 1 час
    max: 5, // Не более 5 запросов с одного IP за час
    message: 'Слишком много запросов на восстановление пароля, попробуйте позже.'
});
