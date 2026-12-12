import { Router } from "express";

const router = Router();
import {searchController} from "../controllers/searchController.js"

router.post('/', searchController)



export default router;