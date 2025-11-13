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
exports.getCartRoutes = void 0;
const express_1 = require("express");
const cart_user_service_1 = require("../services/cart-user-service");
const validationUserToken_1 = require("../middlewares/validationUserToken");
const getCartRoutes = () => {
    const cartRouter = (0, express_1.Router)({});
    cartRouter.post('/add', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const { userId, productId, count, size } = req.body;
        if (!userId || !productId) {
            return res.status(400).send({ 'message': 'not enough data' });
        }
        const result = yield cart_user_service_1.cartUserService.addItemToCart(userId, productId, count, size);
        return res.status(200).send(result);
    }));
    cartRouter.delete('/delete', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const { userId, productId } = req.body;
        if (!userId || !productId) {
            return res.status(400).json({ 'message': 'not enough data' });
        }
        const result = yield cart_user_service_1.cartUserService.removeItemFromCart(userId, productId);
        if (!result) {
            return res.status(400).json({ 'message': 'not deleted' });
        }
        const resultGet = yield cart_user_service_1.cartUserService.getCartUserItems(userId);
        if (resultGet) {
            return res.status(200).json(resultGet);
        }
        return res.status(404).json({ 'message': 'not found' });
    }));
    cartRouter.post('/update-count', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const { userId, productId, count } = req.body;
        if (!userId || !productId || !count) {
            return res.status(400).json({ 'message': 'not enough data' });
        }
        const result = yield cart_user_service_1.cartUserService.changeCountCartItem(userId, productId, count);
        if (!result) {
            return res.status(400).json({ 'message': 'error for change count' });
        }
        return res.status(200).json(result);
    }));
    cartRouter.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const id = req.params.id;
        if (!id) {
            return res.status(400).send({ 'message': 'not enough data' });
        }
        const result = yield cart_user_service_1.cartUserService.getCartUserItems(id);
        if (!result) {
            return res.status(400).send({ 'message': 'user not found' });
        }
        return res.status(200).json(result);
    }));
    cartRouter.post('/clear', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        //@ts-ignore
        const { userId } = req.user;
        if (!userId) {
            return res.status(400).send({ 'message': 'not enough data' });
        }
        const result = yield cart_user_service_1.cartUserService.clearCart(userId);
        if (result.matchedCount === 0) {
            return res.status(400).send({ 'message': 'error enough data' });
        }
        return res.status(200).json(result);
    }));
    return cartRouter;
};
exports.getCartRoutes = getCartRoutes;
