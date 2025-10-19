
import { Request, Response, NextFunction } from "express";

const middleWareLogging = (req: Request, res: Response, next: NextFunction) => {
  res.on("finish", () => {
    if (res.statusCode !== 200) {
      const statusString: string = `[NON-OK] ${req.method} ${req.url} - Status: ${res.statusCode}`
      console.log(statusString)
    }
  })
  next()
}

export default middleWareLogging;
