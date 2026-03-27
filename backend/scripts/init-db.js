import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initializeDatabase() {
  console.log('🚀 Initializing MySQL Database...');
  
  try {
    // Connect without specifying database first
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '9763845234',
      multipleStatements: true,
    });

    console.log('✓ Connected to MySQL Server');

    // Read and execute schema - file is in root directory
    const schemaPath = path.join(__dirname, '..', '..', 'mysql_schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    console.log('📝 Creating database and tables...');
    await connection.query(schema);

    console.log('✓ Database initialized successfully!');
    console.log('');
    console.log('Database Details:');
    console.log('  Host: localhost');
    console.log('  Port: 3306');
    console.log('  Username: root');
    console.log('  Database: mindease');
    console.log('');
    console.log('Tables created:');
    console.log('  - users');
    console.log('  - user_profiles');
    console.log('  - daily_schedules');
    console.log('  - stress_assessments');
    console.log('  - recommendations');
    console.log('  - user_feedback');
    console.log('  - sessions');
    console.log('  - chat_messages');
    console.log('  - email_reminders');

    await connection.end();
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    console.error('');
    console.error('Make sure:');
    console.error('  1. MySQL Server is running');
    console.error('  2. Database credentials are correct in .env');
    console.error('  3. You have permission to create databases');
    process.exit(1);
  }
}

// Run if called directly
initializeDatabase().catch((error) => {
  console.error('❌ Database initialization failed:', error);
  process.exit(1);
});

export default initializeDatabase;
