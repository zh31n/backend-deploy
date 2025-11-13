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
exports.getSessionsRoutes = void 0;
const express_1 = require("express");
const sessions_service_1 = require("../services/sessions-service");
const validationUserToken_1 = require("../middlewares/validationUserToken");
const getSessionsRoutes = () => {
    const sessionsRouter = (0, express_1.Router)({});
    sessionsRouter.get('/:id', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.params.id) {
            return res.status(400).send("no id");
        }
        const result = yield sessions_service_1.sessionsService.getUserSessions(req.params.id);
        if (!result) {
            return res.status(401).send({ 'message': 'No session found.' });
        }
        return res.status(200).send(result);
    }));
    return sessionsRouter;
};
exports.getSessionsRoutes = getSessionsRoutes;
