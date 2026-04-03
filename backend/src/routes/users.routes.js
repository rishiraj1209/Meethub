import { Router } from "express";
import { addUserHistory, getUserHistory, login, register } from "../controllers/users.controller.js";


const router = Router();

router.route('/login').post(login);
router.route('/register').post(register);
router.route('/get_all_activity').get(getUserHistory);
router.route('/add_to_activity').post(addUserHistory);

export default router;