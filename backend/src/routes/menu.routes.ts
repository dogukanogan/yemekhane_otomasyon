import { Router } from 'express';
import * as menuController from '../controllers/menu.controller';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

// Everyone who is logged in can view menus
router.get('/', authenticate, menuController.getMenus);

// Only admins can modify menus
router.post('/', authenticate, requireAdmin, menuController.createMenu);
router.put('/:id', authenticate, requireAdmin, menuController.updateMenu);
router.delete('/:id', authenticate, requireAdmin, menuController.deleteMenu);

export default router;
