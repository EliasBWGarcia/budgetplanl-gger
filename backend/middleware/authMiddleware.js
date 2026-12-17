import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.includes("Bearer")) {
        return res.status(401).json({
            message: "Du skal være logget ind",
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const verifiedPayload = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = verifiedPayload.userId;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Ugyldig token",
        });
    }
}

export default authMiddleware;
