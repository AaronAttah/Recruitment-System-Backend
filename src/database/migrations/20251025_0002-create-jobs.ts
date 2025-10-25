import { Migration } from '../migrator';
import { DataTypes, QueryInterface } from 'sequelize';

export const up: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.createTable('jobs', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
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
  await context.addIndex('jobs', ['title']);
  await context.addIndex('jobs', ['recruiterId']);
  await context.addIndex('jobs', ['status']);
};

export const down: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('jobs');
};
