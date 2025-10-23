
import React from 'react';
import { FinancialData } from '../types';
import { calculateTotals } from '../services/financeService';
import { formatCurrency } from '../utils/formatters';

interface DashboardProps {
    data: FinancialData;
}

const StatCard: React.FC<{ title: string; value: string; colorClass: string, icon: React.ReactNode }> = ({ title, value, colorClass, icon }) => (
    <div className="bg-white rounded-xl shadow p-6 flex items-start">
        <div className={`rounded-full p-3 mr-4 ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ data }) => {
    const { totalIncome, balance, toPayThisMonth, totalPaidThisMonth } = calculateTotals(data);

    const CashIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    );
    const WalletIcon = () => (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
    );

    const ExclamationIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
    );
    
    const CheckCircleIcon = () => (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">Visão Geral do Mês</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Entradas do Mês" value={formatCurrency(totalIncome)} colorClass="bg-green-100" icon={<CashIcon />} />
                <StatCard title="Pago este Mês" value={formatCurrency(totalPaidThisMonth)} colorClass="bg-indigo-100" icon={<CheckCircleIcon />} />
                <StatCard title="A Pagar neste Mês" value={formatCurrency(toPayThisMonth)} colorClass="bg-yellow-100" icon={<ExclamationIcon />} />
                <StatCard title="Saldo Atual" value={formatCurrency(balance)} colorClass="bg-blue-100" icon={<WalletIcon />} />
            </div>
        </div>
    );
};

export default Dashboard;

