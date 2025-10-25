import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class Interview extends Model<InferAttributes<Interview>, InferCreationAttributes<Interview, { omit: 'id' }>> {
  declare id: string;
  declare jobId: string;
  declare applicantId: string;
  declare recruiterId: string;
  declare scheduledAt: Date;
  declare duration: number; // in minutes
  declare type: 'phone' | 'video' | 'in_person';
  declare status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  declare meetingLink: string | null;
  declare notes: string | null;
}

Interview.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
      defaultValue: 60, // 60 minutes default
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
  },
  {
    sequelize,
    tableName: 'interviews',
    modelName: 'Interview',
    indexes: [
      { fields: ['jobId'] },
      { fields: ['applicantId'] },
      { fields: ['recruiterId'] },
      { fields: ['scheduledAt'] },
    ],
  }
);
