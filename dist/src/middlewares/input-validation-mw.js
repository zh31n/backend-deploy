"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputValidationMw = void 0;
const express_validator_1 = require("express-validator");
const inputValidationMw = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        const error = [...errors.array()];
        console.log(error);
        return res.status(400).json({ errors: error[0].msg });
    }
    else {
        next();
    }
};
exports.inputValidationMw = inputValidationMw;
