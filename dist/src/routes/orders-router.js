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
exports.getOrdersRouter = void 0;
const express_1 = require("express");
const orders_service_1 = require("../services/orders-service");
const validationUserToken_1 = require("../middlewares/validationUserToken");
const getOrdersRouter = () => {
    const ordersRouter = (0, express_1.Router)();
    ordersRouter.get('/:id', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.params.id) {
            return res.status(404).json({ message: 'Not have id in params!' });
        }
        const result = yield orders_service_1.ordersService.getOrders(req.params.id);
        if (!result) {
            return res.status(404).json({ message: 'not found' });
        }
        return res.status(200).json(result);
    }));
    ordersRouter.post('/create', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const orderData = {
            userId: req.body.userId,
            address: req.body.address,
            items: req.body.items,
            price: req.body.price,
            tel: req.body.tel,
            dateDelivery: req.body.dateDelivery,
            fullName: req.body.fullName
        };
        if (!orderData.userId || orderData.items.length < 1) {
            return res.status(404).json({ message: 'Not have order data!' });
        }
        const result = yield orders_service_1.ordersService.createOrder(orderData);
        if (!result) {
            return res.status(404).json({ message: 'not created' });
        }
        return res.status(200).json(result);
    }));
    ordersRouter.post('/:id', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.params.id) {
            return res.status(404).json({ message: 'Not have id in params!' });
        }
        const result = yield orders_service_1.ordersService.cancelOrder(req.params.id);
        //@ts-ignore
        const orders = yield orders_service_1.ordersService.getOrders(req.user.userId);
        if (result.matchedCount < 1) {
            return res.status(404).json({ message: 'Not have order data!' });
        }
        return res.status(200).json(orders);
    }));
    ordersRouter.delete('/:id', validationUserToken_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        if (!req.params.id) {
            return res.status(404).json({ message: 'Not have id in params!' });
        }
        const result = yield orders_service_1.ordersService.deleteOrder(req.params.id);
        //@ts-ignore
        const orders = yield orders_service_1.ordersService.getOrders(req.user.userId);
        if (result.deletedCount < 1) {
            return res.status(404).json({ message: 'Not have order data!' });
        }
        return res.status(200).json(orders);
    }));
    return ordersRouter;
};
exports.getOrdersRouter = getOrdersRouter;
