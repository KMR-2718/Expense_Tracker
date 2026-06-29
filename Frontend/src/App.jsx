import { useState } from "react";
import {
  FaTrash,
  FaPlus,
  FaWallet,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
      },
    ]);

    setTitle("");
    setAmount("");
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-5">
      <div className="w-full max-w-2xl bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8">

        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-indigo-600 p-3 rounded-xl text-white">
            <FaWallet size={24} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Expense Tracker
            </h1>
            <p className="text-gray-500 text-sm">
              Track your daily expenses easily
            </p>
          </div>
        </div>

        {/* Total Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6 mb-6 shadow-lg">
          <p className="text-sm opacity-80">Total Expenses</p>

          <h2 className="text-4xl font-bold mt-2">
            ₹{total.toLocaleString()}
          </h2>
        </div>

        {/* Inputs */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Expense Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Button */}
        <button
          onClick={addExpense}
          className="mt-5 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02]"
        >
          <FaPlus />
          Add Expense
        </button>

        {/* Expense List */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-700 mb-4">
            Recent Expenses
          </h2>

          {expenses.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <FaMoneyBillWave
                size={50}
                className="mx-auto mb-3 opacity-40"
              />
              <p>No expenses added yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {expenses.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-gray-50 hover:bg-indigo-50 transition rounded-2xl p-4 shadow-sm border border-gray-100"
                >
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {item.title}
                    </h3>

                    <p className="text-indigo-600 font-bold">
                      ₹{item.amount.toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => removeExpense(item.id)}
                    className="bg-red-100 hover:bg-red-500 hover:text-white transition p-3 rounded-full"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}