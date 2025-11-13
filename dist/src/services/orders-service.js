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
exports.ordersService = void 0;
const orders_repository_1 = require("../repositories/orders-repository");
const CreateUid_1 = require("../helpers/CreateUid");
const mongodb_1 = require("mongodb");
exports.ordersService = {
    getOrders(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield orders_repository_1.ordersRepository.getUserOrders(+id);
        });
    },
    createOrder(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const orderId = (0, CreateUid_1.createNewUnicId)();
            const orderItemToDb = {
                userId: data.userId,
                items: data.items,
                orderId: orderId,
                _id: new mongodb_1.ObjectId(),
                tel: data.tel,
                address: data.address,
                price: data.price,
                status: 'in progress',
            };
            return yield orders_repository_1.ordersRepository.createOrder(orderItemToDb);
        });
    },
    cancelOrder(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield orders_repository_1.ordersRepository.cancelOrder(id);
        });
    },
    deleteOrder(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield orders_repository_1.ordersRepository.deleteOrder(id);
        });
    }
};
