async function verifyToken(token) {
    try {
        const response = await fetch("http://localhost:8080/api/dashboard", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return response.ok;
    } catch (error) {
        console.error("JWT verifikationen fejlede:", error);
        return false;
    }
}

export default verifyToken;
