"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nanoid_1 = require("nanoid");
const createUnicCodeConfirm = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const nanoid = (0, nanoid_1.customAlphabet)(alphabet, 6); // Указываем алфавит и длину
    return nanoid();
};
exports.default = createUnicCodeConfirm;
