"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationChangeProductMw = void 0;
const express_validator_1 = require("express-validator");
exports.validationChangeProductMw = [
    (0, express_validator_1.body)('name').trim().isString().isLength({ min: 3, max: 200 }),
    (0, express_validator_1.body)('price').trim().isNumeric().isLength({ min: 1, max: 10 }),
    (0, express_validator_1.body)('color').trim().isString().isLength({ min: 1, max: 20 }),
];
