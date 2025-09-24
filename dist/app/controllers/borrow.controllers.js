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
exports.get_total_quantity = exports.buy_book = void 0;
const borrow_models_1 = __importDefault(require("../models/borrow.models"));
const buy_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const book = req.body;
        const buy_a_book = yield borrow_models_1.default.create(book);
        res.status(201).json({
            success: true,
            "message": "Book borrowed successfully",
            data: buy_a_book
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
            for (const field in err.errors) {
                errors[field] = {
                    message: err.errors[field].message,
                    name: err.errors[field].name,
                    properties: err.errors[field].properties,
                    kind: err.errors[field].kind,
                    path: err.errors[field].path,
                    value: err.errors[field].value,
                };
            }
            return res.status(400).json({
                message: "Validation failed",
                success: false,
                error: {
                    name: err.name,
                    errors,
                },
            });
        }
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});
exports.buy_book = buy_book;
const get_total_quantity = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quantity_summary = yield borrow_models_1.default.aggregate([
            {
                $group: {
                    _id: "$book",
                    totalQuantity: { $sum: "$quantity" }
                }
            },
            {
                $lookup: {
                    from: "book_schemas",
                    localField: "_id",
                    foreignField: "_id",
                    as: "bookDetails"
                }
            },
            {
                $unwind: "$bookDetails"
            },
            {
                $project: {
                    _id: 0,
                    book: {
                        title: "$bookDetails.title",
                        isbn: "$bookDetails.isbn"
                    },
                    totalQuantity: 1
                }
            }
        ]);
        res.status(200).json({
            success: true,
            message: "Borrowed books summary retrieved successfully",
            data: quantity_summary
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
            for (const field in err.errors) {
                errors[field] = {
                    message: err.errors[field].message,
                    name: err.errors[field].name,
                    properties: err.errors[field].properties,
                    kind: err.errors[field].kind,
                    path: err.errors[field].path,
                    value: err.errors[field].value,
                };
            }
            return res.status(400).json({
                message: "Validation failed",
                success: false,
                error: {
                    name: err.name,
                    errors,
                },
            });
        }
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});
exports.get_total_quantity = get_total_quantity;
