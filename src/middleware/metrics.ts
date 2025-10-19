
import { Request, Response, NextFunction } from "express";
import hits from "../config.js";


const middlewareMetrics = (req: Request, res: Response, next: NextFunction) => {
  res.on("finish", () => {
    hits.api.fileserverHits++
  })
  next()
}

export default middlewareMetrics;
