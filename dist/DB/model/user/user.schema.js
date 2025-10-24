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
exports.userSchema = void 0;
const mongoose_1 = require("mongoose");
const enum_1 = require("../../../utiliti/common/enum");
const email_1 = require("../../../utiliti/email");
exports.userSchema = new mongoose_1.Schema({
    firstName: { type: String, minlength: 2, maxlength: 20, required: true, trim: true },
    lastName: { type: String, minlength: 2, maxlength: 20, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: function () {
            if (this.userAgent === enum_1.USER_AGENT.google) {
                return false;
            }
            return true;
        } },
    credentialUpdateAt: { type: Date, default: Date.now },
    phoneNumber: { type: String },
    role: { type: String, enum: enum_1.SYS_ROLE, default: enum_1.SYS_ROLE.user },
    gender: { type: String, enum: enum_1.GENDER, default: enum_1.GENDER.male },
    userAgent: { type: String, enum: enum_1.USER_AGENT, default: enum_1.USER_AGENT.local },
    otp: { type: String },
    otpExpireAt: { type: Date },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true, toJSON: {
        virtuals: true,
    }, toObject: {
        virtuals: true,
    } });
exports.userSchema.virtual("fullName").get(function () {
    return this.firstName + " " + this.lastName;
})
    .set(function (value) {
    this.firstName = value.split(" ")[0];
    this.lastName = value.split(" ")[1];
});
exports.userSchema.pre("save", function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (this.userAgent !== enum_1.USER_AGENT.google && this['isNew'] == true)
            yield (0, email_1.sendMail)({
                to: this.email,
                subject: "confirm email",
                html: `<h1>your otp is ${(this.otp)}</h1>

`
            });
    });
});
