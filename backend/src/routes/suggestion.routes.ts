import { Router } from 'express';
import { submitSuggestion, getSuggestions, deleteSuggestion } from '../controllers/suggestion.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();
router.post('/', authenticate, submitSuggestion);
router.get('/', authenticate, getSuggestions);
router.delete('/:id', authenticate, deleteSuggestion);

export default router;
