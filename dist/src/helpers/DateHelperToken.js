"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dateHelperToken = void 0;
const dateHelperToken = (date1, date2) => {
    // Преобразуем даты в секунды (timestamp)
    const timestamp1 = Math.floor(date1.getTime() / 1000); // Округляем вниз
    const timestamp2 = Math.floor(date2.getTime() / 1000);
    // Сравниваем timestamps
    return timestamp1 === timestamp2;
};
exports.dateHelperToken = dateHelperToken;
