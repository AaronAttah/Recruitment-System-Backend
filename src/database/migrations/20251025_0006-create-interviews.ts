import { Migration } from '../migrator';
import { DataTypes, QueryInterface } from 'sequelize';

export const up: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.createTable('interviews', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    recruiterId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    scheduledAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 60,
    },
    type: {
      type: DataTypes.ENUM('phone', 'video', 'in_person'),
      allowNull: false,
      defaultValue: 'video',
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'completed', 'cancelled', 'rescheduled'),
      allowNull: false,
      defaultValue: 'scheduled',
    },
    meetingLink: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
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
  await context.addIndex('interviews', ['jobId']);
  await context.addIndex('interviews', ['applicantId']);
  await context.addIndex('interviews', ['recruiterId']);
  await context.addIndex('interviews', ['scheduledAt']);
};

export const down: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('interviews');
};
