import dotenv from "dotenv";
dotenv.config();

import dns from "dns";
import bcrypt from "bcrypt";
import { connectDB } from "./src/config/db.js";
import User from "./src/models/User.model.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const seed = async () => {
    await connectDB();

    const hashed = await bcrypt.hash("1234", 10);

    await User.deleteMany({ email: { $in: ["admin@admin.com", "cliente@cliente.com"] } });

    await User.insertMany([
        {
            name: "Administrador",
            email: "admin@admin.com",
            password: hashed,
            role: "admin",
        },
        {
            name: "Cliente Prueba",
            email: "cliente@cliente.com",
            password: hashed,
            role: "client",
        },
    ]);

    console.log("Usuarios de prueba creados");
    process.exit();
};

seed();