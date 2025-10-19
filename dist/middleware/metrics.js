import hits from "../config.js";
const middlewareMetrics = (req, res, next) => {
    res.on("finish", () => {
        hits.api.fileserverHits++;
    });
    next();
};
export default middlewareMetrics;
