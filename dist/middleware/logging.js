const middleWareLogging = (req, res, next) => {
    res.on("finish", () => {
        if (res.statusCode !== 200) {
            const statusString = `[NON-OK] ${req.method} ${req.url} - Status: ${res.statusCode}`;
            console.log(statusString);
        }
    });
    next();
};
export default middleWareLogging;
