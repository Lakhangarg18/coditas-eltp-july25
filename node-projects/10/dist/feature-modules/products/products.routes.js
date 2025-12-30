"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = __importDefault(require("../../router/router"));
const router = (0, router_1.default)("/products");
router.get("/stool", (req, res, next) => {
    res.send("prodcuts/stool was gettable");
}, { isProtected: false, permit: "ALL" });
