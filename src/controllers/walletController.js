const db = require('../config/db');

exports.fundAccount = async (req, res) => {
  const { amount } = req.body;
  const userId = req.user.id;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than 0' });
  }

  try {
    await db.transaction(async (trx) => {
      await trx('users').where({ id: userId }).increment('balance', amount);

      await trx('transactions').insert({
        receiver_id: userId,
        type: 'FUND',
        amount: amount,
        status: 'SUCCESS',
      });
    });

    const updatedUser = await db('users').where({ id: userId }).select('id', 'email', 'balance').first();
    return res.status(200).json({ message: 'Account funded successfully', data: updatedUser });
  } catch (error) {
    return res.status(500).json({ message: 'Funding failed', error: error.message });
  }
};

exports.withdraw = async (req, res) => {
  const { amount } = req.body;
  const userId = req.user.id;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than 0' });
  }

  try {
    const result = await db.transaction(async (trx) => {
      const user = await trx('users').where({ id: userId }).first();

      if (parseFloat(user.balance) < parseFloat(amount)) {
        throw new Error('INSUFFICIENT_FUNDS');
      }

      await trx('users').where({ id: userId }).decrement('balance', amount);

      await trx('transactions').insert({
        sender_id: userId,
        type: 'WITHDRAW',
        amount: amount,
        status: 'SUCCESS',
      });

      return await trx('users').where({ id: userId }).select('id', 'email', 'balance').first();
    });

    return res.status(200).json({ message: 'Withdrawal successful', data: result });
  } catch (error) {
    if (error.message === 'INSUFFICIENT_FUNDS') {
      return res.status(400).json({ message: 'Insufficient funds' });
    }
    return res.status(500).json({ message: 'Withdrawal failed', error: error.message });
  }
};

exports.transfer = async (req, res) => {
  const { recipientEmail, amount } = req.body;
  const senderId = req.user.id;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than 0' });
  }

  try {
    await db.transaction(async (trx) => {
      const sender = await trx('users').where({ id: senderId }).first();
      const recipient = await trx('users').where({ email: recipientEmail }).first();

      if (!recipient) {
        throw new Error('RECIPIENT_NOT_FOUND');
      }

      if (sender.id === recipient.id) {
        throw new Error('CANNOT_TRANSFER_TO_SELF');
      }

      if (parseFloat(sender.balance) < parseFloat(amount)) {
        throw new Error('INSUFFICIENT_FUNDS');
      }

      await trx('users').where({ id: senderId }).decrement('balance', amount);
      await trx('users').where({ id: recipient.id }).increment('balance', amount);

      await trx('transactions').insert({
        sender_id: senderId,
        receiver_id: recipient.id,
        type: 'TRANSFER',
        amount: amount,
        status: 'SUCCESS',
      });
    });

    return res.status(200).json({ message: 'Transfer successful' });
  } catch (error) {
    if (error.message === 'INSUFFICIENT_FUNDS') {
      return res.status(400).json({ message: 'Insufficient balance' });
    }
    if (error.message === 'RECIPIENT_NOT_FOUND') {
      return res.status(404).json({ message: 'Recipient account not found' });
    }
    if (error.message === 'CANNOT_TRANSFER_TO_SELF') {
      return res.status(400).json({ message: 'You cannot transfer funds to yourself' });
    }
    return res.status(500).json({ message: 'Transfer failed', error: error.message });
  }
};