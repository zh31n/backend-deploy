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
exports.cartUserService = void 0;
const products_db_repository_1 = require("../repositories/products-db-repository");
const mongodb_1 = require("mongodb");
const cartUsersRepository_1 = require("../repositories/cartUsersRepository");
exports.cartUserService = {
    addItemToCart(userId, productId, count, size) {
        return __awaiter(this, void 0, void 0, function* () {
            const foundedProduct = yield products_db_repository_1.__productsRepository.getProductById(productId);
            if (foundedProduct) {
                const cartItem = {
                    _id: new mongodb_1.ObjectId(),
                    name: foundedProduct.name,
                    count: count,
                    size: size,
                    productId: productId,
                    userId: +userId,
                    price: foundedProduct.price,
                    photo: foundedProduct.photo
                };
                const result = yield cartUsersRepository_1.cartUsersRepository.addItemToCart(cartItem);
                if (!result) {
                    return false;
                }
                return result;
            }
        });
    },
    removeItemFromCart(userId, productId) {
        return __awaiter(this, void 0, void 0, function* () {
            const foundedItems = yield cartUsersRepository_1.cartUsersRepository.checkCartItem(+userId, productId);
            if (!foundedItems) {
                return false;
            }
            const resultDelete = yield cartUsersRepository_1.cartUsersRepository.deleteItemFromCart(+userId, productId);
            //@ts-ignore
            return resultDelete.acknowledged;
        });
    },
    changeCountCartItem(userId, productId, count) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield cartUsersRepository_1.cartUsersRepository.checkCartItem(+userId, productId);
            if (!result) {
                return false;
            }
            const resultChange = cartUsersRepository_1.cartUsersRepository.changeCountCartItem(+userId, productId, count);
            if (!result) {
                return false;
            }
            return resultChange;
        });
    },
    getCartUserItems(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield cartUsersRepository_1.cartUsersRepository.getCartUserItems(+userId);
        });
    },
    clearCart(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield cartUsersRepository_1.cartUsersRepository.clearCart(+userId);
        });
    }
};
