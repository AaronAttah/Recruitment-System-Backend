import { Migration } from '../migrator';
import { DataTypes, QueryInterface } from 'sequelize';

export const up: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.createTable('messages', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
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
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  });
  await context.addIndex('messages', ['senderId']);
  await context.addIndex('messages', ['recipientId']);
  await context.addIndex('messages', ['jobId']);
};

export const down: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('messages');
};
