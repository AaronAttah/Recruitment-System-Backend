import { Migration } from '../migrator';
import { DataTypes, QueryInterface } from 'sequelize';

export const up: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.createTable('applicants', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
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
  await context.addIndex('applicants', ['userId']);
};

export const down: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('applicants');
};
