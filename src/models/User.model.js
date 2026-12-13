import mongoose from "mongoose";
const { Schema, model } = mongoose

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100
    },
    email: {
        type: String,
        unique: true,
        required: true,
        minLength: 2,
        maxLength: 150,
        trim: true,
        lowercase: true,
        index: true, 
        match: [/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/, "Por favor ingresa un email válido"]
    },
    password: {
        type: String,
        required: true,
        minLength: 4,
        maxLength: 128,
        trim: true
    },
    role: {
        type: String,
        default: "client",
        enun: ["client", "admin"],
    },
    birthDate: {
        type: Date,
        validate: {
                validator: function (fecha) {
                    const limite = new Date();
                    limite.setFullYear(limite.getFullYear() - 18);
                    return fecha < limite;
                },
            message: "Debes ser mayor de 18 años para registrarte"
        }
    },
    avatar: {
    type: String,
    default: "",
    trim: true,
},
province: {
    type: String,
    trim: true,
},
}, { timestamps: true })

const User = model("User", userSchema)

export default User;