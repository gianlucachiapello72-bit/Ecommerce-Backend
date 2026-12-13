import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";

export const getOrders = async (req, res) => {
    try {
        const filter = req.user.role === "admin" ? {} : { userId: req.user.id };

        const orders = await Order.find(filter)
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createOrder = async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "La orden debe tener al menos un producto" });
        }

        const orderItems = [];
        let total = 0;

        for (const item of items) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({ message: "Producto no encontrado" });
            }
            if (product.stock < item.quantity) {
                return res
                    .status(400)
                    .json({ message: `Stock insuficiente para ${product.name}` });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
            });
            total += product.price * item.quantity;
        }

        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.productId, {
                $inc: { stock: -item.quantity },
            });
        }

        const order = await Order.create({
            userId: req.user.id,
            items: orderItems,
            total,
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};