import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_NAME } from '../config';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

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

const TransactionLineChart = ({ transactions }) => {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    if (!transactions || transactions.length === 0) return;
    
    // Initialize years list
    const uniqueYears = Array.from(
      new Set(
        transactions.map((t) => new Date(t.transactionDate).getFullYear())
      )
    ).sort((a, b) => b - a);
    
    setYears(uniqueYears);
    if (uniqueYears.length > 0 && !uniqueYears.includes(Number(selectedYear))) {
      setSelectedYear(uniqueYears[0]);
    }
  }, [transactions]);

  useEffect(() => {
    if (!transactions) return;

    const userAccountNumber = getAccountNumberFromToken();

    // Filter transactions
    const filtered = transactions.filter((t) => {
      const date = new Date(t.transactionDate);
      return (
        date.getFullYear() === Number(selectedYear) &&
        months[date.getMonth()] === selectedMonth
      );
    });

    // Group transactions by date
    const grouped = filtered.reduce((acc, t) => {
      const dateStr = new Date(t.transactionDate).toISOString().split('T')[0];
      if (!acc[dateStr]) {
        acc[dateStr] = {
          date: new Date(t.transactionDate),
          CASH_DEPOSIT: 0,
          CASH_WITHDRAWAL: 0,
          CASH_TRANSFER: 0,
          CASH_CREDIT: 0
        };
      }

      if (t.transactionType === 'CASH_TRANSFER' && t.targetAccountNumber === userAccountNumber) {
        acc[dateStr].CASH_CREDIT += t.amount;
      } else {
        acc[dateStr][t.transactionType] += t.amount;
      }

      return acc;
    }, {});

    const sortedGroups = Object.values(grouped).sort((a, b) => a.date.getTime() - b.date.getTime());

    const labels = sortedGroups.map((g) =>
      g.date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    );

    setChartData({
      labels,
      datasets: [
        {
          label: 'Deposit',
          data: sortedGroups.map((g) => g.CASH_DEPOSIT),
          borderColor: '#149e61',
          backgroundColor: 'rgba(20, 158, 97, 0.06)',
          tension: 0.3,
          fill: true
        },
        {
          label: 'Withdrawal',
          data: sortedGroups.map((g) => g.CASH_WITHDRAWAL),
          borderColor: '#484b5e',
          backgroundColor: 'rgba(104, 107, 130, 0.06)',
          tension: 0.3,
          fill: true
        },
        {
          label: 'Fund Transfer',
          data: sortedGroups.map((g) => g.CASH_TRANSFER),
          borderColor: '#686b82',
          backgroundColor: 'rgba(104, 107, 130, 0.06)',
          tension: 0.3,
          fill: true
        },
        {
          label: 'Fund Credit',
          data: sortedGroups.map((g) => g.CASH_CREDIT),
          borderColor: '#7132f5',
          backgroundColor: 'rgba(133, 91, 251, 0.06)',
          tension: 0.3,
          fill: true
        }
      ]
    });
  }, [transactions, selectedYear, selectedMonth]);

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
        grid: { color: 'rgba(222, 222, 229, 0.4)' },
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-[#101114] tracking-tight font-display">Transaction Timeline</h3>
        
        <div className="flex gap-2">
          {/* Year selector */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-1.5 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] text-xs font-semibold cursor-pointer"
          >
            {years.length > 0 ? (
              years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))
            ) : (
              <option value={new Date().getFullYear()}>{new Date().getFullYear()}</option>
            )}
          </select>

          {/* Month selector */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-1.5 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] text-xs font-semibold cursor-pointer"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="h-64 md:h-80 w-full relative">
        {chartData.labels.length > 0 ? (
          <Line data={chartData} options={options} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#686b82] text-sm font-semibold">
            No transactions matching selected criteria
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionLineChart;
