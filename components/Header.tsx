
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Gerenciador Financeiro</h1>
                        <p className="text-sm text-gray-500">Sua vida financeira sob controle.</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
