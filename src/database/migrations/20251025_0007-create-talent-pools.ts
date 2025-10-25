import { Migration } from '../migrator';
import { DataTypes, QueryInterface } from 'sequelize';

export const up: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.createTable('talent_pools', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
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
  
  await context.addIndex('talent_pools', ['recruiterId']);
  await context.addIndex('talent_pools', ['applicantId']);
  await context.addIndex('talent_pools', ['poolName']);
  await context.addIndex('talent_pools', ['status']);
  await context.addIndex('talent_pools', ['recruiterId', 'applicantId', 'jobId'], { unique: true });
};

export const down: Migration = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('talent_pools');
};
