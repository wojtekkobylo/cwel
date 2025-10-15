"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
console.log("start");
fs_1.default.writeFileSync("test.txt", "test1 sync");
console.log("zapisano 1");
fs_1.default.writeFileSync("test.txt", "test2 Witaj sync");
console.log("zapisano 2");
console.log("end");
