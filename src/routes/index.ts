import {Router} from "express";

const router = Router();

//Health Route
router.get("/health",(req,res)=>{
return res.status(200).json({
    success: true,
    message: "Application is healthy",
  });
});

export default router;
