"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";
import { Expense } from "../types";
import { Wallet } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/expenses";

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(API_URL);
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const handleSaveExpense = async (expenseData: Omit<Expense, "id">) => {
    try {
      if (editingExpense) {
        await axios.put(`${API_URL}/${editingExpense.id}`, expenseData);
        setEditingExpense(null);
      } else {
        await axios.post(API_URL, expenseData);
      }
      fetchExpenses();
    } catch (error) {
      console.error("Error saving expense:", error);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const filteredExpenses = filterCategory === "All" 
    ? expenses 
    : expenses.filter(exp => exp.category === filterCategory);

  const categories = ["All", "Food", "Transport", "Shopping", "Entertainment", "Health", "Others"];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <Wallet size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Expense Tracker</h1>
              <p className="text-sm text-gray-500">Manage your finances easily</p>
            </div>
          </div>
          <div className="mt-4 sm:mt-0 text-center sm:text-right">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Balance</p>
            <p className="text-3xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Form & Chart */}
          <div className="lg:col-span-1 space-y-8">
            <ExpenseForm 
              onSave={handleSaveExpense} 
              editingExpense={editingExpense} 
              onCancelEdit={() => setEditingExpense(null)} 
            />
            <ExpenseChart expenses={expenses} />
          </div>

          {/* Right Column - List & Filters */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-md border border-gray-100 mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Recent Expenses</h2>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <label className="text-sm text-gray-600">Filter by:</label>
                <select 
                  className="border border-gray-300 rounded-lg p-2 text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <ExpenseList 
              expenses={filteredExpenses} 
              onEdit={setEditingExpense} 
              onDelete={handleDeleteExpense} 
            />
          </div>

        </div>
      </div>
    </div>
  );
}
