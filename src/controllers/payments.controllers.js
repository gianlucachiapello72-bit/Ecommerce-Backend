import { MercadoPagoConfig, Preference } from "mercadopago";

export const createPreference = async (req, res) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "El carrito está vacío" });
        }

        const client = new MercadoPagoConfig({
            accessToken: process.env.MP_ACCESS_TOKEN,
        });

        const preference = new Preference(client);

        const result = await preference.create({
            body: {
                items: items.map((item) => ({
                    id: String(item.productId),
                    title: item.name,
                    quantity: Number(item.quantity),
                    unit_price: Number(item.price),
                    currency_id: "ARS",
                })),
                back_urls: {
                    success: `${process.env.FRONTEND_URL}/payment/success`,
                    failure: `${process.env.FRONTEND_URL}/payment/failure`,
                    pending: `${process.env.FRONTEND_URL}/payment/pending`,
                },
                // auto_return: "approved",
                notification_url: `${process.env.BACKEND_URL}/api/payments/webhook`,
            },
        });

        res.json({ init_point: result.init_point });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const webhook = async (req, res) => {
    try {
        if (req.body?.type === "payment") {
            console.log("Notificación de pago:", req.body.data?.id);
        }
    } catch (error) {
        console.error(error.message);
    }
    res.sendStatus(200);
};