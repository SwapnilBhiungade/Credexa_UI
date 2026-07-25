import React, { useState, useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_NAME } from '../config';

ChartJS.register(ArcElement, Tooltip, Legend);

const getAccountNumberFromToken = () => {
  const token = localStorage.getItem(TOKEN_NAME);
  if (token) {
    try {
      const decoded = jwtDecode(token);
      return decoded.sub;
    } catch (e) {
      console.error(e);
    }
  }
  return null;
};

const DailyTransactionPieChart = ({ transactions }) => {
  const getTodayString = () => {
    const today = new Date();
    const day = today.getDate().toString().padStart(2, '0');
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const year = today.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    if (!transactions) return;

    const sourceAccountNumber = getAccountNumberFromToken();
    const selectedDateObject = new Date(selectedDate);
    selectedDateObject.setHours(0, 0, 0, 0);

    const filtered = transactions.filter((t) => {
      const transactionDate = new Date(t.transactionDate);
      transactionDate.setHours(0, 0, 0, 0);
      return selectedDateObject.getTime() === transactionDate.getTime();
    });

    const typeData = {
      Deposit: 0,
      Withdrawal: 0,
      Transfer: 0,
      Credit: 0
    };

    filtered.forEach((t) => {
      let type = t.transactionType.slice(5); // Remove 'CASH_'
      type = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

      if (type === 'Transfer' && t.targetAccountNumber === sourceAccountNumber) {
        typeData.Credit += t.amount;
      } else {
        typeData[type] += t.amount;
      }
    });

    setChartData({
      labels: Object.keys(typeData),
      datasets: [
        {
          data: Object.values(typeData),
          backgroundColor: ['#149e61', '#484b5e', '#686b82', '#7132f5'],
          borderColor: '#ffffff',
          borderWidth: 2
        }
      ]
    });
  }, [transactions, selectedDate]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#686b82',
          font: { family: 'Plus Jakarta Sans', size: 11 }
        }
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#101114',
        bodyColor: '#686b82',
        borderColor: '#dedee5',
        borderWidth: 1
      }
    }
  };

  const hasData = chartData.datasets[0]?.data?.some((val) => val > 0);

  return (
    <div className="w-full bg-white border border-[#dedee5] p-6 rounded-[12px] shadow-sm whisper-shadow flex flex-col gap-4 text-left">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-[#101114] tracking-tight font-display">Daily Allocation</h3>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-1.5 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] text-xs font-semibold cursor-pointer"
        />
      </div>

      <div className="h-64 w-full flex items-center justify-center relative">
        {hasData ? (
          <Pie data={chartData} options={options} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#686b82] text-sm font-semibold">
            No transactions logs on this date
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyTransactionPieChart;
