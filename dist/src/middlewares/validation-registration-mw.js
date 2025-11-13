"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationRegistrationMw = void 0;
const express_validator_1 = require("express-validator");
exports.validationRegistrationMw = [
    (0, express_validator_1.body)('login').trim().isString().isLength({ min: 3, max: 20 }),
    (0, express_validator_1.body)('password').trim().isString().isLength({ min: 6, max: 20 }),
    (0, express_validator_1.body)('email').trim().isString().isLength({ min: 8, max: 30 }),
];
