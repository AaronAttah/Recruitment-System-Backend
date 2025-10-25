import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class Job extends Model<InferAttributes<Job>, InferCreationAttributes<Job, { omit: 'id' }>> {
  declare id: string;
  declare title: string;
  declare description: string;
  declare location: string;
  declare employmentType: string;
  declare company: string;
  declare recruiterId: string;
  declare requirements: string | null; // store as JSON/text
  declare status: 'open' | 'closed';
  // Associations: applications, recruiter (User), custom questions, etc.
}

Job.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    employmentType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    recruiterId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('open', 'closed'),
      allowNull: false,
      defaultValue: 'open',
    },
  },
  {
    sequelize,
    tableName: 'jobs',
    modelName: 'Job',
    indexes: [
      { fields: ['title'] },
      { fields: ['recruiterId'] },
      { fields: ['status'] },
    ],
  }
);
