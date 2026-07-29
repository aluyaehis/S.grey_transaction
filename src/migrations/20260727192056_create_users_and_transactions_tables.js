exports.up = function (knex) {
  return knex.schema
    .createTable('users', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('(UUID())'));
      table.string('email').notNullable().unique();
      table.string('password').notNullable();
      table.decimal('balance', 14, 2).defaultTo(0.00).notNullable();
      table.timestamps(true, true);
    })
    .createTable('transactions', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('(UUID())'));
      table.uuid('sender_id').nullable().references('id').inTable('users').onDelete('SET NULL');
      table.uuid('receiver_id').nullable().references('id').inTable('users').onDelete('SET NULL');
      table.enum('type', ['FUND', 'TRANSFER', 'WITHDRAW']).notNullable();
      table.decimal('amount', 14, 2).notNullable();
      table.enum('status', ['SUCCESS', 'FAILED']).defaultTo('SUCCESS');
      table.timestamps(true, true);
    });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('transactions').dropTableIfExists('users');
};