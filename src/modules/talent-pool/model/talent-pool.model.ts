import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class TalentPool extends Model<InferAttributes<TalentPool>, InferCreationAttributes<TalentPool, { omit: 'id' }>> {
  declare id: string;
  declare recruiterId: string;
  declare applicantId: string;
  declare jobId: string | null;
  declare poolName: string;
  declare tags: string | null; // JSON array of tags
  declare notes: string | null;
  declare rating: number | null; // 1-5 star rating
  declare status: 'active' | 'archived' | 'hired';
  declare addedAt: Date;
}

TalentPool.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    recruiterId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    jobId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    poolName: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'General',
    },
    tags: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 1,
        max: 5,
      },
    },
    status: {
      type: DataTypes.ENUM('active', 'archived', 'hired'),
      allowNull: false,
      defaultValue: 'active',
    },
    addedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'talent_pools',
    modelName: 'TalentPool',
    indexes: [
      { fields: ['recruiterId'] },
      { fields: ['applicantId'] },
      { fields: ['poolName'] },
      { fields: ['status'] },
      { unique: true, fields: ['recruiterId', 'applicantId', 'jobId'] }, // Prevent duplicates
    ],
  }
);
