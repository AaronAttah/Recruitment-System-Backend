import { Sequelize } from 'sequelize';
import { dbConfig } from './index';

const database =dbConfig.database
const username =dbConfig.username
const password =dbConfig.password
const host = dbConfig.host
const port = dbConfig.port


// const database ="postgres"
// const username ="postgres.xhmqbibdqcgffxvjqijv"
// const password ="univesp-pi3"
// const host = "aws-0-us-east-2.pooler.supabase.com"
// const port = 5432


export const sequelize = new Sequelize(database, username, password, {
  host,
  port,
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});



