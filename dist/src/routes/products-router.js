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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductsRoutes = void 0;
const express_1 = __importDefault(require("express"));
const products_db_repository_1 = require("../repositories/products-db-repository");
const validation_change_product_mw_1 = require("../middlewares/validation-change-product-mw");
const input_validation_mw_1 = require("../middlewares/input-validation-mw");
const validationUserToken_1 = require("../middlewares/validationUserToken");
const getProductsRoutes = () => {
    const productsRouter = express_1.default.Router();
    productsRouter.post('/', validationUserToken_1.authenticateToken, validation_change_product_mw_1.validationChangeProductMw, input_validation_mw_1.inputValidationMw, function (req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const newProduct = yield products_db_repository_1.__productsRepository.createProduct(req.body);
            if (!newProduct) {
                return res.status(400).json({ 'message': 'Missing body' });
            }
            res.json({ item: newProduct, message: 'Product created successfully' });
        });
    });
    //get requests(read)
    productsRouter.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        //pagination
        const page = req.query.page || 1;
        const limit = req.query.limit || 9;
        const skip = (+page - 1) * +limit;
        //sorting
        const sortField = req.query.sortField || 'name'; // Поле для сортировки (по умолчанию 'name')
        const type = req.query.type === 'desc' ? -1 : 1;
        const sortOptions = { [sortField]: type };
        const foundedProducts = yield products_db_repository_1.__productsRepository.getAllProducts(skip, +limit, sortOptions);
        if (!foundedProducts.length) {
            res.status(400);
        }
        const countProducts = yield products_db_repository_1.__productsRepository.getCountProducts();
        const fieldsToKeep = ['id', 'name', 'photo', 'price', 'rating', 'size', 'oldPrice'];
        const transformedProducts = foundedProducts.map(product => {
            const newProducts = {};
            fieldsToKeep.forEach(field => {
                // Проверяем, что поле существует в объекте, чтобы избежать ошибок
                if (product.hasOwnProperty(field)) {
                    // @ts-ignore
                    newProducts[field] = product[field];
                }
            });
            return newProducts;
        });
        const response = {
            items: transformedProducts,
            count: countProducts,
        };
        res.json(response);
    }));
    productsRouter.get('/random', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const randomProducts = yield products_db_repository_1.__productsRepository.getRandomProducts();
        if (!randomProducts) {
            console.log('No random products found');
            return res.json({ 'message': 'No random products' });
        }
        const fieldsToKeep = ['id', 'name', 'photo', 'price', 'rating', 'oldPrice'];
        const transformedProducts = randomProducts.map(product => {
            const newProduct = {};
            fieldsToKeep.forEach(field => {
                if (product.hasOwnProperty(field)) {
                    newProduct[field] = product[field];
                }
            });
            return newProduct;
        });
        return res.status(200).json(transformedProducts);
    }));
    productsRouter.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const foundedProduct = yield products_db_repository_1.__productsRepository.getProductById(req.params.id);
        if (!foundedProduct) {
            return res.sendStatus(404).json({ 'message': 'Product not found' });
        }
        res.json(foundedProduct);
    }));
    //update requests
    productsRouter.put('/:id', validation_change_product_mw_1.validationChangeProductMw, input_validation_mw_1.inputValidationMw, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const status = products_db_repository_1.__productsRepository.updateProduct(req.body, req.params.id);
        if (!status) {
            return res.status(404).json({ 'message': 'Product not found' });
        }
        const foundedProduct = yield products_db_repository_1.__productsRepository.getProductById(req.params.id);
        return res.json({
            // @ts-ignore
            'item': foundedProduct,
            'message': 'Product updated successfully',
        });
    }));
    productsRouter.put('/desc/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const id = req.params.id;
        const desc = req.body.desc;
        const foundProduct = yield products_db_repository_1.__productsRepository.getProductById(id);
        if (!foundProduct) {
            return res.status(404).json({ 'message': 'Product not found' });
        }
        const result = yield products_db_repository_1.__productsRepository.updateDescription(id, desc);
        if (!result) {
            return res.status(400).json({ 'message': 'error' });
        }
        return res.status(200).json({ 'message': 'updated' });
    }));
    productsRouter.put('/photo/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const foundedProduct = yield products_db_repository_1.__productsRepository.getProductById(req.params.id);
        if (!foundedProduct) {
            return res.status(404).json({ 'message': 'Product not found' });
        }
        const result = yield products_db_repository_1.__productsRepository.updatePhotoPath(req.params.id, req.body.path);
        if (!result) {
            return res.status(400).json({ 'message': 'error' });
        }
        return res.status(200).json({ 'message': 'updated' });
    }));
    //delete requests
    productsRouter.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const status = yield products_db_repository_1.__productsRepository.deleteProduct(req.params.id);
        if (!+req.params.id || !status) {
            return res.status(404).json({ 'message': 'Product not found' });
        }
        return res.json({ 'message': 'Product deleted' });
    }));
    return productsRouter;
};
exports.getProductsRoutes = getProductsRoutes;
