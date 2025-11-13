"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const products_router_1 = require("../routes/products-router");
const users_router_1 = require("../routes/users-router");
const auth_router_1 = require("../routes/auth-router");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const feedback_router_1 = require("../routes/feedback-router");
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const cart_router_1 = require("../routes/cart-router");
const sessions_router_1 = require("../routes/sessions-router");
const orders_router_1 = require("../routes/orders-router");
//config express
exports.app = (0, express_1.default)();
const corsOptions = {
    origin: ['https://madara-shop.vercel.app/', 'http://localhost:5173'],
    optionsSuccessStatus: 200,
    credentials: true
};
const jsonMiddleware = express_1.default.json();
exports.app.use(jsonMiddleware);
exports.app.use((0, cookie_parser_1.default)());
exports.app.use((0, cors_1.default)(corsOptions));
// Так как photos теперь в одной папке с файлом сервера, используем __dirname
const staticPath = path_1.default.join(__dirname, 'photos');
exports.app.use('/photos', express_1.default.static(staticPath));
exports.app.use('/products', (0, products_router_1.getProductsRoutes)());
exports.app.use('/users', (0, users_router_1.getUsersRoutes)());
exports.app.use('/auth', (0, auth_router_1.getAuthRoutes)());
exports.app.use('/feedback', (0, feedback_router_1.feedbackRouter)());
exports.app.use('/cart', (0, cart_router_1.getCartRoutes)());
exports.app.use('/sessions', (0, sessions_router_1.getSessionsRoutes)());
exports.app.use('/orders', (0, orders_router_1.getOrdersRouter)());
//create requests
