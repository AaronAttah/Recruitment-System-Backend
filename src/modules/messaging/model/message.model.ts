import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class Message extends Model<InferAttributes<Message>, InferCreationAttributes<Message, { omit: 'id' }>> {
  declare id: string;
  declare senderId: string;
  declare recipientId: string;
  declare jobId: string | null;
  declare content: string;
  declare messageType: 'text' | 'interview_invite' | 'status_update';
  declare isRead: boolean;
}

Message.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    senderId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    recipientId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    jobId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    messageType: {
      type: DataTypes.ENUM('text', 'interview_invite', 'status_update'),
      allowNull: false,
      defaultValue: 'text',
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'messages',
    modelName: 'Message',
    indexes: [
      { fields: ['senderId'] },
      { fields: ['recipientId'] },
      { fields: ['jobId'] },
    ],
  }
);
