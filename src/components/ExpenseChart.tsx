import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Expense } from '../types';

interface ExpenseChartProps {
  expenses: Expense[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#FF6666'];

export default function ExpenseChart({ expenses }: ExpenseChartProps) {
  if (expenses.length === 0) {
    return null;
  }

  
  let categoryData: { name: string, value: number }[] = [];
  
  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];
    
    
    let foundIndex = -1;
    for (let j = 0; j < categoryData.length; j++) {
      if (categoryData[j].name === expense.category) {
        foundIndex = j;
        break;
      }
    }
    
    if (foundIndex !== -1) {
      
      categoryData[foundIndex].value += expense.amount;
    } else {
     
      categoryData.push({ name: expense.category, value: expense.amount });
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">Expenses by Category</h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: any) => `$${Number(value).toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
