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
exports.cartUsersRepository = void 0;
const db_1 = require("./db");
const mongodb_1 = require("mongodb");
exports.cartUsersRepository = {
    addItemToCart(cartItem) {
        return __awaiter(this, void 0, void 0, function* () {
            const userWithProduct = yield this.checkCartItem(cartItem.userId, cartItem.productId);
            if (userWithProduct) {
                // Товар уже есть, увеличиваем количество
                const result = yield db_1.usersCollection.updateOne({ id: cartItem.userId, "cart.productId": cartItem.productId }, { $inc: { "cart.$.count": cartItem.count } });
                console.log(`${result.modifiedCount} документ(ов) обновлено (увеличено количество).`);
            }
            else {
                // Товара нет, добавляем новый
                const result = yield db_1.usersCollection.updateOne({ id: cartItem.userId }, {
                    $push: {
                        //@ts-ignore
                        cart: {
                            productId: cartItem.productId,
                            count: cartItem.count,
                            _id: new mongodb_1.ObjectId(),
                            name: cartItem.name,
                            price: cartItem.price,
                            size: cartItem.size,
                            photo: cartItem.photo,
                        }
                    }
                });
                console.log(`${result.modifiedCount} документ(ов) обновлено (добавлен новый товар).`);
            }
            const updatedUser = yield db_1.usersCollection.findOne({ id: cartItem.userId });
            return updatedUser ? updatedUser.cart : [];
        });
    },
    deleteItemFromCart(userId, productId) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!userId || !productId) {
                return false;
            }
            return yield db_1.usersCollection.updateOne({ id: userId }, { $pull: { cart: { productId: productId } } });
        });
    },
    checkCartItem(userId, productId) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.usersCollection.findOne({
                id: userId, // Ищем пользователя по его ID
                "cart.productId": productId // Проверяем, есть ли такой товар в его корзине
            }, { projection: { cart: 1, _id: 0 } });
            if (!result) {
                return false;
            }
            return result;
        });
    },
    changeCountCartItem(userId, productId, count) {
        return __awaiter(this, void 0, void 0, function* () {
            if (count < 0) {
                throw new Error("Количество не может быть отрицательным");
            }
            if (count === 0) {
                return yield this.deleteItemFromCart(userId, productId);
            }
            try {
                const result = yield db_1.usersCollection.updateOne({ id: userId, "cart.productId": productId }, { $set: { "cart.$.count": count } });
                console.log(`Товар (${productId}) в корзине пользователя (${userId}) обновлен. Модифицировано документов: ${result.modifiedCount}`);
                if (result.modifiedCount === 0) {
                    return this.getCartUserItems(userId);
                }
                return this.getCartUserItems(userId);
            }
            catch (error) {
                console.error("Ошибка обновления количества товара в корзине:", error);
                throw error;
            }
        });
    },
    getCartUserItems(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.findOne({ id: userId }, { projection: { cart: 1, _id: 0 } });
        });
    },
    clearCart(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.usersCollection.updateOne({ id: userId }, { $set: { "cart": [] } });
        });
    }
};
