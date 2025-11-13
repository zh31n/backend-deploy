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
exports.feedbackRouter = void 0;
const express_1 = __importDefault(require("express"));
const feedback_service_1 = require("../services/feedback-service");
const feedbackRouter = () => {
    const feedbackRouter = express_1.default.Router();
    feedbackRouter.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const foundedFeedBackItems = yield feedback_service_1.feedbackService.getFeedbackItems();
        if (!foundedFeedBackItems) {
            return res.status(404).json('feedback not found');
        }
        res.status(200).json(foundedFeedBackItems);
    }));
    return feedbackRouter;
};
exports.feedbackRouter = feedbackRouter;
