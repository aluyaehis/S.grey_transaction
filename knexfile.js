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
