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
exports.__productsRepository = void 0;
const db_1 = require("./db");
const mongodb_1 = require("mongodb");
const CreateUid_1 = require("../helpers/CreateUid");
exports.__productsRepository = {
    //create requests
    createProduct(newProductData) {
        return __awaiter(this, void 0, void 0, function* () {
            let newProduct = {
                id: (0, CreateUid_1.createNewUnicId)(),
                name: newProductData.name,
                price: newProductData.price || 800,
                _id: new mongodb_1.ObjectId(),
                discard: false,
                oldPrice: null,
                photo: '',
                rating: 4.6,
                reviews: [],
                saleCount: 0,
                size: []
            };
            yield db_1.productsCollection.insertOne(newProduct);
            return newProduct;
        });
    },
    //get requests
    getAllProducts(skip, limit, SortType) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.productsCollection.find({}).sort(SortType).skip(skip).limit(limit).toArray();
        });
    },
    getProductById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield db_1.productsCollection.findOne({ id: id });
        });
    },
    getRandomProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            return db_1.productsCollection.aggregate([{ $sample: { size: 4 } }]).toArray();
        });
    },
    getCountProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            return db_1.productsCollection.countDocuments({});
        });
    },
    //update requests
    updateProduct(productData, id) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.productsCollection.updateOne({ id: id }, {
                $set: {
                    color: productData === null || productData === void 0 ? void 0 : productData.color,
                    name: productData === null || productData === void 0 ? void 0 : productData.name,
                    price: productData === null || productData === void 0 ? void 0 : productData.price,
                }
            });
            if (result.matchedCount === 0) {
                return null;
            }
            return true;
        });
    },
    updateDescription(id, description) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.productsCollection.updateOne({ id: id }, { $set: { desc: description } });
            if (result.matchedCount === 0) {
                return null;
            }
            return true;
        });
    },
    updatePhotoPath(id, path) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.productsCollection.updateOne({ id: id }, { $set: { photo: path } });
            if (result.matchedCount === 0) {
                return null;
            }
            return true;
        });
    },
    deleteProduct(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield db_1.productsCollection.deleteOne({ id: id });
            if (result.deletedCount === 0) {
                return null;
            }
            else {
                return true;
            }
        });
    }
};
