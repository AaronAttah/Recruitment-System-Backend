import { Router } from 'express';
import { sendMessage, getMessages, getConversation, markAsRead, getUnreadCount } from '../controller/message.controller';
import { authJWT } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { sendMessageSchema } from '../validation/message.schema';

const router = Router();

router.post('/', authJWT, validate(sendMessageSchema), sendMessage);
router.get('/', authJWT, getMessages);
router.get('/conversation/:otherUserId', authJWT, getConversation);
router.patch('/:messageId/read', authJWT, markAsRead);
router.get('/unread-count', authJWT, getUnreadCount);

export default router;
