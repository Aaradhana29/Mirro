import jwt from "jsonwebtoken";
import User from "../models/User.js";
export default async function protect(req, res, next) {
    try {
        const h = req.headers.authorization || "";
        if (!h.startsWith("Bearer "))
            return res.status(401).json({ message: "Authentication required" });
        const d = jwt.verify(h.slice(7), process.env.JWT_SECRET);
        const u = await User.findById(d.id);
        if (!u) return res.status(401).json({ message: "User not found" });
        req.user = u;
        next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
