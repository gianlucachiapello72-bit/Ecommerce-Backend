import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

const toSafeUser = (user) => {
    const obj = user.toObject();
    delete obj.password;
    return obj;
};

export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: "ID inválido" });
    }
};

export const createUser = async (req, res) => {
    try {
        const { password, ...rest } = req.body;

        if (!password || password.length < 4) {
            return res
                .status(400)
                .json({ message: "La contraseña debe tener al menos 4 caracteres" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            ...rest,
            password: hashedPassword,
            role: "user",
        });

        res.status(201).json(toSafeUser(user));
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Ese email ya está registrado" });
        }
        res.status(400).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Email o contraseña incorrectos" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Email o contraseña incorrectos" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token, user: toSafeUser(user) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (req.user.role !== "admin" && req.user.id !== id) {
            return res.status(403).json({ message: "No puedes editar a otro usuario" });
        }

        const { password, role, ...data } = req.body;

        if (password) {
            data.password = await bcrypt.hash(password, 10);
        }
        if (role && req.user.role === "admin") {
            data.role = role;
        }
        if (req.file) {
            data.image = req.file.path;
        }

        const user = await User.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        }).select("-password");

        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json({ message: "Usuario eliminado" });
    } catch (error) {
        res.status(400).json({ message: "ID inválido" });
    }
};