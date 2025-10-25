import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class Application extends Model<InferAttributes<Application>, InferCreationAttributes<Application, { omit: 'id' }>> {
  declare id: string;
  declare applicantId: string;
  declare jobId: string;
  declare status: 'applied' | 'shortlisted' | 'interview' | 'rejected' | 'hired';
  declare answers: string | null;
}

Application.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('applied', 'shortlisted', 'interview', 'rejected', 'hired'),
      allowNull: false,
      defaultValue: 'applied',
    },
    answers: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'applications',
    modelName: 'Application',
    indexes: [
      { fields: ['applicantId'] },
      { fields: ['jobId'] },
    ],
  }
);
