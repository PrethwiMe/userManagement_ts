import { Router } from "express";
const router = Router();
import {newUser,addUser,deleteUserByEmail} from '../controllers/index.js'

router.get("/", newUser );
router.post('/users',addUser)
router.post('/deleteUser',deleteUserByEmail)

export default router;
export{}