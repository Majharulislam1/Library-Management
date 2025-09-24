"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = require("./app/Routes/routes");
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.use('/api', routes_1.Book_Routes);
app.use('/api', routes_1.Borrow_Routes);
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format in request body",
            error: err.message,
        });
    }
    next(err);
});
app.get('/', (req, res) => {
    res.status(200).json({
        "message": "successfully Library Management Backend Running"
    });
});
exports.default = app;
