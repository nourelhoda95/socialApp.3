"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
const module_1 = require("./module");
const DB_1 = require("./DB");
function bootstrap(app, express) {
    app.use(express.json());
    (0, DB_1.connectDB)();
    app.use("/auth", module_1.authRouter);
    app.use("/user", module_1.userRouter);
    app.use("/{*dummy}", (req, res, next) => {
        return res.status(404).json({ message: "invalid router", success: false });
    });
    app.use((error, req, res, next) => {
        return res.status(error.statusCode || 500).json({ message: error.message, success: false });
    });
}
