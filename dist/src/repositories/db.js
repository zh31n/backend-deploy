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
exports.ordersItemsCollection = exports.feedbackItemsCollection = exports.deviceSessionCollection = exports.blacklistCollection = exports.usersCollection = exports.productsCollection = void 0;
exports.dbConnect = dbConnect;
const mongodb_1 = require("mongodb");
const uri = process.env.DATABASE_URL || 'mongodb://localhost:27017';
const client = new mongodb_1.MongoClient(uri);
const db = client.db("products");
exports.productsCollection = db.collection('products');
exports.usersCollection = db.collection('users');
exports.blacklistCollection = db.collection('blacklist');
exports.deviceSessionCollection = db.collection('deviceSessions');
exports.feedbackItemsCollection = db.collection('feedbackItems');
exports.ordersItemsCollection = db.collection('orders');
function dbConnect() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield client.connect();
            yield client.db('products').command({ ping: 1 });
            console.log('Connected');
        }
        catch (_a) {
            yield client.close();
        }
    });
}
