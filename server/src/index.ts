import 'dotenv/config';
import { app } from './app';
import { initDb } from './services/logger';
initDb().then(() => app.listen(process.env.PORT || 3000, () => console.log('API ready'))).catch((error: unknown) => {
  console.error('Database initialization failed:', error);
  process.exit(1);
});
