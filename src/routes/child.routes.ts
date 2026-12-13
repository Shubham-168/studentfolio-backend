import {Router} from 'express';

import {
    createChild,
    getMyChildren,
} from "../controllers/child.controller";

import { authenticateParent } from '../middlewares/auth.middleware';

const router = Router();

router.post("/", authenticateParent, createChild);
router.get('/', authenticateParent, getMyChildren);

export default router;