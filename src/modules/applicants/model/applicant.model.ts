import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class Applicant extends Model<InferAttributes<Applicant>, InferCreationAttributes<Applicant, { omit: 'id' }>> {
  declare id: string;
  declare userId: string;
  declare resumeUrl: string | null;
  declare skills: string | null; // parsed
  declare matchScore: number | null;
  declare profile: string | null; // parsed summary (JSON/text)
}

Applicant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    resumeUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    skills: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    matchScore: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    profile: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'applicants',
    modelName: 'Applicant',
    indexes: [
      { fields: ['userId'] },
    ],
  }
);
