"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNewUnicId = void 0;
const nanoid_1 = require("nanoid");
const createNewUnicId = () => {
    const numericAlphabet = '0123456789';
    const numericIdCfg = (0, nanoid_1.customAlphabet)(numericAlphabet, 10);
    return numericIdCfg();
};
exports.createNewUnicId = createNewUnicId;
