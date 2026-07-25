import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_NAME } from '../config';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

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

const MonthlyTransactionChart = ({ transactions }) => {
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    if (!transactions || transactions.length === 0) return;

    const userAccountNumber = getAccountNumberFromToken();
    const monthlyData = {};

    transactions.forEach((t) => {
      const date = new Date(t.transactionDate);
      const monthYear = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
      });

      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = {
          CASH_DEPOSIT: 0,
          CASH_WITHDRAWAL: 0,
          CASH_TRANSFER: 0,
          CASH_CREDIT: 0
        };
      }

      if (t.transactionType === 'CASH_TRANSFER' && t.targetAccountNumber === userAccountNumber) {
        monthlyData[monthYear].CASH_CREDIT += t.amount;
      } else {
        monthlyData[monthYear][t.transactionType] += t.amount;
      }
    });

    const sortedMonthYears = Object.keys(monthlyData).sort((a, b) => new Date(a) - new Date(b));

    setChartData({
      labels: sortedMonthYears,
      datasets: [
        {
          label: 'Deposit',
          data: sortedMonthYears.map((my) => monthlyData[my].CASH_DEPOSIT),
          backgroundColor: '#149e61',
          borderRadius: 8
        },
        {
          label: 'Withdrawal',
          data: sortedMonthYears.map((my) => monthlyData[my].CASH_WITHDRAWAL),
          backgroundColor: '#484b5e',
          borderRadius: 8
        },
        {
          label: 'Transfer',
          data: sortedMonthYears.map((my) => monthlyData[my].CASH_TRANSFER),
          backgroundColor: '#686b82',
          borderRadius: 8
        },
        {
          label: 'Credit',
          data: sortedMonthYears.map((my) => monthlyData[my].CASH_CREDIT),
          backgroundColor: '#7132f5',
          borderRadius: 8
        }
      ]
    });
  }, [transactions]);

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
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#686b82', font: { size: 10 } }
      },
      y: {
        grid: { color: 'rgba(222, 222, 229, 0.4)' },
        ticks: { color: '#686b82', font: { size: 10 } }
      }
    }
  };

  return (
    <div className="w-full bg-white border border-[#dedee5] p-6 rounded-[12px] shadow-sm whisper-shadow flex flex-col gap-4 text-left">
      <h3 className="text-lg font-bold text-[#101114] tracking-tight font-display">Monthly Analysis</h3>
      <div className="h-64 w-full">
        {chartData.labels.length > 0 ? (
          <Bar data={chartData} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-[#686b82] text-sm font-semibold">
            No transactions logs available
          </div>
        )}
      </div>
    </div>
  );
};

export default MonthlyTransactionChart;
