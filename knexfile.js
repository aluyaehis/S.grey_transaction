const env = require('./src/config/env');

module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: env.db.host,
      user: env.db.user,
      password: env.db.password,
      database: env.db.name,
      port: env.db.port,
    },
    migrations: {
      directory: './src/migrations',
    },
  },
};







// require('dotenv').config();

// module.exports = {
//   development: {
//     client: 'mysql2',
//     connection: {
//       host: process.env.DB_HOST,
//       user: process.env.DB_USER,
//       password: process.env.DB_PASSWORD,
//       database: process.env.DB_NAME,
//       port: process.env.DB_PORT,
//     },
//     migrations: {
//       directory: './src/migrations',
//     },
//   },
//   test: {
//     client: 'mysql2',
//     connection: {
//       host: process.env.DB_HOST,
//       user: process.env.DB_USER,
//       password: process.env.DB_PASSWORD,
//       database: process.env.DB_NAME + '_test',
//       port: process.env.DB_PORT,
//     },
//     migrations: {
//       directory: './src/migrations',
//     },
//   },
// };