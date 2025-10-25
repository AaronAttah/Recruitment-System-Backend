import { Message } from '../model/message.model';

export class MessageRepository {
  async createMessage(data: Message) {
    return Message.create(data);
  }

  async getMessagesByUser(userId: string) {
    const { Op } = require('sequelize');
    return Message.findAll({
      where: {
        [Op.or]: [
          { senderId: userId },
          { recipientId: userId }
        ]
      },
      order: [['createdAt', 'DESC']]
    });
  }

  async getConversation(userId1: string, userId2: string, jobId?: string) {
    const whereClause: any = {
      $or: [
        { senderId: userId1, recipientId: userId2 },
        { senderId: userId2, recipientId: userId1 }
      ]
    };
    if (jobId) whereClause.jobId = jobId;

    return Message.findAll({
      where: whereClause,
      order: [['createdAt', 'ASC']]
    });
  }

  async markAsRead(messageId: string) {
    const message = await Message.findByPk(messageId);
    if (!message) return null;
    return message.update({ isRead: true });
  }

  async getUnreadCount(userId: string) {
    return Message.count({
      where: {
        recipientId: userId,
        isRead: false
      }
    });
  }
}
