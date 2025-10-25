/* Sequelize doesn't know models exists When sequelize.sync() runs for developmenet environment, from the index.ts file(entryapp) where its implemented , 
it only syncs models that have been imported and initialized.  So we decided to import all models here just for development purpose
and once we want to switch to production we ensure that what we now run is the migrations, by disabling the sequelize.sync using the NODE_ENV enviromemnt check (production only)
*/
export { User } from '../modules/user/model/user.model';
export { UserOtp } from '../modules/user/model/userOtp.model';