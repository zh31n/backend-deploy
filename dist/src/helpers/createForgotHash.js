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
exports.createForgotHash = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const createForgotHash = (email, id, salt) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // 1. Склеиваем ID и email в одну строку
        const combinedData = id + email;
        // 3. Хешируем склеенную строку с использованием соли
        return yield bcrypt_1.default.hash(combinedData, salt);
    }
    catch (error) {
        console.error('Ошибка при создании хеша:', error);
        throw error; // Важно пробросить ошибку дальше
    }
});
exports.createForgotHash = createForgotHash;
