import Transaction from "../models/Transaction.js";

// Create transaction
export const createTransaction = async (req, res) => {
  const { recipient, amount, currency } = req.body;

  const transaction = await Transaction.create({
    userId: req.user._id,
    recipient,
    amount,
    currency,
  });

  res.json(transaction);
};

// Delete transactions
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    await transaction.deleteOne();

    res.json({ message: "Transaction deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
// Get user transactions
export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id });

  res.json(transactions);
};