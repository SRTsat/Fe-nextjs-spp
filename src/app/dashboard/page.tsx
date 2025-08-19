import React from 'react';
import Sidebar from '../components/sidebar';
import {
    Activity,
    Users,
    DollarSign,
    Search,
    ChevronUp,
    ChevronDown,
    ClipboardList
} from 'lucide-react';

// Komponen Card
const StatCard = ({ title, value, percentage, isPositive, icon }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 font-medium">{title}</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                    {icon}
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500 flex items-center">
                    <span className={`flex items-center ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {isPositive ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        {percentage} dari bulan lalu
                    </span>
                </p>
            </div>
        </div>
    );
};

// Komponen utama App
export default function App() {
    return (
        <div className="flex">
            {}
            <Sidebar />
            {/* Konten utama */}
            <div className="flex-1 min-h-screen bg-gray-100 p-6 ml-20 lg:ml-64 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-6 mb-8 shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-bold mb-1">Selamat datang kembali, Admin!</h2>
                                <p className="opacity-90">Sistem Pembayaran SPP - SMK Taruna Bhakti</p>
                            </div>
                            <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                <DollarSign className="h-8 w-8" />
                            </div>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <StatCard
                            title="Total Siswa"
                            value="1,248"
                            percentage="12%"
                            isPositive={true}
                            icon={<Users className="h-8 w-8 text-blue-600" />}
                        />
                        <StatCard
                            title="Pembayaran Bulan Ini"
                            value="Rp 50.000.000"
                            percentage="8%"
                            isPositive={true}
                            icon={<Activity className="h-8 w-8 text-blue-600" />}
                        />
                        <StatCard
                            title="Tunggakan"
                            value="150 Siswa"
                            percentage="5%"
                            isPositive={false}
                            icon={<ClipboardList className="h-8 w-8 text-blue-600" />}
                        />
                    </div>

                    {/* New Payments Section */}
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Pembayaran Baru</h3>
                            <div className="relative mt-4 sm:mt-0 w-full sm:w-64">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Cari Data Siswa"
                                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Placeholder for payment data */}
                        <div className="bg-gray-100 rounded-lg p-8 flex flex-col items-center justify-center">
                            <ClipboardList className="h-12 w-12 text-gray-400 mb-4" />
                            <p className="text-gray-500 mb-2">Data pembayaran akan muncul di sini</p>
                            <p className="text-sm text-gray-400">Gunakan kolom pencarian untuk menemukan siswa</p>
                        </div>

                        {/* Pagination (dummy) */}
                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 disabled:opacity-50" disabled>
                                Sebelumnya
                            </button>
                            <div className="flex space-x-1">
                                <button className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm">1</button>
                                <button className="px-3 py-1 rounded-md text-gray-600 hover:bg-gray-100 text-sm">2</button>
                                <button className="px-3 py-1 rounded-md text-gray-600 hover:bg-gray-100 text-sm">3</button>
                                <span className="px-3 py-1 text-gray-600 text-sm">...</span>
                                <button className="px-3 py-1 rounded-md text-gray-600 hover:bg-gray-100 text-sm">5</button>
                            </div>
                            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800">
                                Berikutnya
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
