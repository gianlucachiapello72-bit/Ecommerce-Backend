import dotenv from "dotenv";
dotenv.config();

import dns from "dns";
import app from "./app.js";
import { connectDB } from "./src/config/db.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server funcionando en puerto ${PORT}`);
    });
});