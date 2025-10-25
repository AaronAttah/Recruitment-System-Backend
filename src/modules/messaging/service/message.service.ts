import { MessageRepository } from '../repository/message.repository';

export class MessageService {
  private repo = new MessageRepository();

  async sendMessage(input: any) {
    return this.repo.createMessage(input);
  }

  async getMessagesByUser(userId: string) {
    return this.repo.getMessagesByUser(userId);
  }

  async getConversation(userId1: string, userId2: string, jobId?: string) {
    return this.repo.getConversation(userId1, userId2, jobId);
  }

  async markAsRead(messageId: string) {
    return this.repo.markAsRead(messageId);
  }

  async getUnreadCount(userId: string) {
    return this.repo.getUnreadCount(userId);
  }
}
