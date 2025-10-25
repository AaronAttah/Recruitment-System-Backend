import { DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../../../config/database';

export class UserOtp extends Model<InferAttributes<UserOtp>, InferCreationAttributes<UserOtp, { omit: 'id' }>> {
  declare id: string;
  declare email: string;
  declare otp: string;

  
}

UserOtp.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING(320),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: false,
    },

  },
  {
    sequelize,
    tableName: 'userotps',
    modelName: 'UserOtp',
    indexes: [
      { unique: true, fields: ['email'] },
    ],
  }
);




