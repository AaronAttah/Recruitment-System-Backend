import { config } from 'dotenv';
config();

import { createServer } from 'http';
import app from './app';
import { sequelize } from './config/database';
import { SocketService } from './modules/messaging/socket/socket.service';
import { setSocketService as setMessageSocketService } from './modules/messaging/controller/message.controller';
import { setSocketService as setInterviewSocketService } from './modules/messaging/scheduler/interview.controller';

// // Import all models so sequelize.sync() knows about them, or you can import anywhere else lets say in the resposiroy
// import './modules/user/model/user.model';
// import './modules/user/model/userOtp.model';

const port = Number(process.env.PORT || 3001);

async function bootstrap() {
  try {
    console.log('Connecting to PostgreSQL database...');
    await sequelize.authenticate();
    // eslint-disable-next-line no-console
    console.log('✅ Database connection established');
    
    // Only sync in development - use migrations in production
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync(); // this helps us to create table in the db without having to run migrations, but must be used only in dev and  ot in prod, you must manually create migrations which when you run migraions it creates table for us in the db
      // eslint-disable-next-line no-console
      console.log('✅ Models synchronized (development mode)');
    } else {
      // eslint-disable-next-line no-console
      console.log('✅ Production mode - using migrations instead of sync');
    }

    // Create HTTP server and setup Socket.io
    const server = createServer(app);
    const socketService = new SocketService(server);
    
    // Set socket service in controllers
    setMessageSocketService(socketService);
    setInterviewSocketService(socketService);
    
    server.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`🚀 Server running on http://localhost:${port}`);
      console.log(`🗎 Swagger documentation  on http://localhost:${port}/api-docs`);
      console.log(`🔌 WebSocket server ready for real-time communication`);
    });
  } catch (error: any) {
    // eslint-disable-next-line no-console
    console.error('❌ Failed to start application');
    // eslint-disable-next-line no-console
    console.error('Database connection error:', error?.message || error);
    if (error?.stack) {
      // eslint-disable-next-line no-console
      console.error(error.stack);
    }
    process.exit(1);
  }
}

bootstrap();



