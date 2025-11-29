import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { supabase } from '@/lib/customSupabaseClient'; 
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Shield, Eye, EyeOff, ShoppingCart, DollarSign, Tag, Filter, Loader2, Download } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import MonthlyReport from '@/components/MonthlyReport';

const AdminPanel = () => {
    const { toast } = useToast();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showOnlyWithCoupons, setShowOnlyWithCoupons] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            const fetchOrders = async () => {
                setIsLoading(true);
                const { data, error } = await supabase
                    .from('orders')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) {
                    console.error("Error fetching orders from Supabase:", error);
                    toast({
                        title: "Erro ao buscar pedidos",
                        description: "Não foi possível carregar os dados do Supabase. Verifique o console para mais detalhes.",
                        variant: "destructive"
                    });
                    setOrders([]);
                } else {
                    setOrders(data || []);
                }
                setIsLoading(false);
            };
            fetchOrders();
        }
    }, [isAuthenticated, toast]);

    const handleLogin = (e) => {
        e.preventDefault();
        // IMPORTANT: In a real production app, this should be an environment variable.
        if (password === 'Alph@goldlab2025') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Senha incorreta.');
        }
    };
    
    const filteredOrders = useMemo(() => {
        if (showOnlyWithCoupons) {
            return orders.filter(order => order.coupon_code);
        }
        return orders;
    }, [orders, showOnlyWithCoupons]);

    const couponStats = useMemo(() => {
        const ordersWithCoupons = orders.filter(order => order.coupon_code);
        const totalDiscountAmount = ordersWithCoupons.reduce((acc, order) => acc + (parseFloat(order.discount_amount) || 0), 0);
        
        const couponUsage = ordersWithCoupons.reduce((acc, order) => {
            const code = order.coupon_code;
            if (!acc[code]) {
                acc[code] = { count: 0, totalDiscount: 0 };
            }
            acc[code].count += 1;
            acc[code].totalDiscount += parseFloat(order.discount_amount) || 0;
            return acc;
        }, {});

        const couponUsageList = Object.entries(couponUsage)
            .map(([name, data]) => ({ name, count: data.count, totalDiscount: data.totalDiscount }))
            .sort((a, b) => b.count - a.count);

        return {
            totalOrdersWithCoupons: ordersWithCoupons.length,
            totalDiscountAmount,
            couponUsageList,
        };
    }, [orders]);

    const COLORS = ['#FFBB28', '#00C49F', '#FF8042', '#0088FE', '#AF19FF'];

    if (!isAuthenticated) {
        return (
            <>
                <Helmet>
                    <title>Admin Login - Alpha Gold</title>
                </Helmet>
                <div className="flex items-center justify-center min-h-screen bg-slate-900">
                    <div className="w-full max-w-md p-8 space-y-8 bg-slate-950 rounded-xl shadow-2xl shadow-amber-500/10">
                        <div className="text-center">
                            <Shield className="mx-auto h-12 w-12 text-amber-400" />
                            <h1 className="mt-4 text-3xl font-bold text-white">Acesso Restrito</h1>
                            <p className="mt-2 text-slate-400">Painel de Administração Alpha Gold</p>
                        </div>
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="relative">
                                <Input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    placeholder="Digite sua senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-white"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold">Entrar</Button>
                        </form>
                    </div>
                </div>
            </>
        );
    }
    
    return (
        <>
            <Helmet>
                <title>Admin Dashboard - Alpha Gold</title>
            </Helmet>
            <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6 flex flex-wrap justify-between items-center gap-4">
                         <div>
                            <h1 className="text-3xl font-bold text-amber-400">Admin Dashboard</h1>
                            <p className="text-slate-400 mt-1">Gerenciamento de Pedidos e Estatísticas</p>
                        </div>
                    </div>

                    {/* Monthly Report Section */}
                    <div className="bg-slate-950 p-6 rounded-lg shadow-lg mb-8">
                        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Download className="h-6 w-6 text-amber-400"/> Relatório Mensal de Cupons</h2>
                        <MonthlyReport allOrders={orders} />
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                       <div className="bg-slate-950 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-400">Total de Pedidos</p>
                                <ShoppingCart className="h-6 w-6 text-amber-400" />
                            </div>
                            <p className="mt-2 text-3xl font-bold">{orders.length}</p>
                        </div>
                        <div className="bg-slate-950 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-400">Pedidos com Cupom (Total)</p>
                                <Tag className="h-6 w-6 text-purple-400" />
                            </div>
                            <p className="mt-2 text-3xl font-bold">{couponStats.totalOrdersWithCoupons}</p>
                        </div>
                        <div className="bg-slate-950 p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-400">Total de Desconto (Total)</p>
                                <DollarSign className="h-6 w-6 text-red-400" />
                            </div>
                            <p className="mt-2 text-3xl font-bold">R$ {couponStats.totalDiscountAmount.toFixed(2)}</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                        {/* Coupon List */}
                        <div className="lg:col-span-2 bg-slate-950 p-6 rounded-lg shadow-lg">
                             <h3 className="font-bold mb-4 text-lg">Cupons Mais Utilizados (Total)</h3>
                             {couponStats.couponUsageList.length > 0 ? (
                                <ul className="space-y-3 max-h-80 overflow-y-auto">
                                    {couponStats.couponUsageList.map((coupon, index) => (
                                        <li key={index} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-md">
                                            <span className="font-mono text-amber-400">{coupon.name}</span>
                                            <span className="font-semibold text-white">{coupon.count}x</span>
                                        </li>
                                    ))}
                                </ul>
                             ) : (
                                <p className="text-slate-400 text-center py-8">Nenhum cupom utilizado ainda.</p>
                             )}
                        </div>
                        {/* Chart */}
                        <div className="lg:col-span-3 bg-slate-950 p-6 rounded-lg shadow-lg">
                            <h3 className="font-bold mb-4 text-lg">Distribuição de Uso de Cupons (Total)</h3>
                             <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie data={couponStats.couponUsageList} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {couponStats.couponUsageList.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    
                    {/* Orders Table */}
                    <div className="bg-slate-950 p-6 rounded-lg shadow-lg overflow-x-auto">
                         <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Histórico de Pedidos</h3>
                            <div className="flex items-center space-x-2">
                               <Filter className="w-5 h-5 text-slate-400" />
                               <Label htmlFor="coupon-filter" className="text-sm">Apenas com cupom</Label>
                               <Switch id="coupon-filter" checked={showOnlyWithCoupons} onCheckedChange={setShowOnlyWithCoupons} />
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center items-center h-64">
                                <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
                            </div>
                        ) : (
                            <table className="w-full text-left">
                               <thead>
                                    <tr className="border-b border-slate-700">
                                        <th className="p-3">Data</th>
                                        <th className="p-3">Cliente</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Cupom</th>
                                        <th className="p-3">Desconto</th>
                                        <th className="p-3">Consultor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredOrders.map(order => (
                                        <tr key={order.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                                            <td className="p-3">{new Date(order.created_at).toLocaleString('pt-BR')}</td>
                                            <td className="p-3">{order.customer_name}</td>
                                            <td className="p-3 font-semibold">R$ {parseFloat(order.total).toFixed(2)}</td>
                                            <td className="p-3">{order.coupon_code ? <span className="bg-purple-900/50 text-purple-300 px-2 py-1 rounded-full text-xs">{order.coupon_code}</span> : 'N/A'}</td>
                                            <td className="p-3 text-red-400">R$ {parseFloat(order.discount_amount).toFixed(2)}</td>
                                            <td className="p-3">{order.consultant_name}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        {!isLoading && filteredOrders.length === 0 && <p className="text-center text-slate-400 py-8">Nenhum pedido encontrado com os filtros atuais.</p>}
                    </div>

                </div>
            </div>
        </>
    );
};

export default AdminPanel;