import React, { useState, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Download, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/components/ui/use-toast';

const MonthlyReport = ({ allOrders }) => {
    const { toast } = useToast();
    const [date, setDate] = useState(new Date());

    const monthlyStats = useMemo(() => {
        const selectedMonth = date.getMonth();
        const selectedYear = date.getFullYear();

        const ordersInMonth = allOrders.filter(order => {
            const orderDate = new Date(order.created_at);
            return orderDate.getMonth() === selectedMonth && orderDate.getFullYear() === selectedYear;
        });
        
        const ordersWithCouponsInMonth = ordersInMonth.filter(order => order.coupon_code);

        const totalNetSales = ordersInMonth.reduce((acc, order) => acc + (parseFloat(order.total) || 0), 0);
        const totalDiscountAmount = ordersWithCouponsInMonth.reduce((acc, order) => acc + (parseFloat(order.discount_amount) || 0), 0);

        const couponUsage = ordersWithCouponsInMonth.reduce((acc, order) => {
            const code = order.coupon_code;
            if (!acc[code]) {
                acc[code] = { count: 0, totalDiscount: 0, totalOrderValue: 0 };
            }
            acc[code].count += 1;
            acc[code].totalDiscount += parseFloat(order.discount_amount) || 0;
            acc[code].totalOrderValue += parseFloat(order.total) || 0;
            return acc;
        }, {});
        
        const couponUsageList = Object.entries(couponUsage)
            .map(([name, data]) => ({ 
                name, 
                count: data.count, 
                totalDiscount: data.totalDiscount,
                totalOrderValue: data.totalOrderValue,
            }))
            .sort((a, b) => b.count - a.count);

        return {
            totalOrdersWithCoupons: ordersWithCouponsInMonth.length,
            totalDiscountAmount,
            couponUsageList,
            totalNetSales,
        };
    }, [allOrders, date]);

    const handleDownloadPdf = () => {
        if (monthlyStats.totalOrdersWithCoupons === 0) {
            toast({
                title: "Nenhum dado de cupom para o relatório",
                description: "Não há pedidos com cupons no mês selecionado para gerar um relatório de cupons.",
                variant: "destructive"
            });
            return;
        }

        const doc = new jsPDF();
        const monthYear = format(date, "MMMM 'de' yyyy", { locale: ptBR });
        const fileName = `relatorio_cupons_${format(date, "yyyy_MM")}.pdf`;

        // Title
        doc.setFontSize(18);
        doc.text(`Relatório de Cupons - ${monthYear}`, 14, 22);

        // Summary
        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`Total de Pedidos com Cupom: ${monthlyStats.totalOrdersWithCoupons}`, 14, 32);
        doc.text(`Valor Total de Desconto (Cupons): R$ ${monthlyStats.totalDiscountAmount.toFixed(2)}`, 14, 38);
        doc.text(`Vendas Líquidas Totais (Mês): R$ ${monthlyStats.totalNetSales.toFixed(2)}`, 14, 44);

        // Table
        const tableColumn = ["NOME DO CUPOM", "FREQUENCIA", "VALOR TOTAL DO MÊS DO RESPECTIVO CUPOM", "TOTAL DE DESCONTOS DO MÊS DO RESPECTIVO CUPOM"];
        const tableRows = monthlyStats.couponUsageList.map(item => [
            item.name,
            item.count,
            `R$ ${item.totalOrderValue.toFixed(2)}`,
            `R$ ${item.totalDiscount.toFixed(2)}`
        ]);

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 55,
            theme: 'striped',
            headStyles: { fillColor: [255, 187, 40] }, // Amber color
        });

        doc.save(fileName);
        toast({
            title: "Download Iniciado",
            description: `O arquivo ${fileName} está sendo baixado.`
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className="w-full sm:w-[280px] justify-start text-left font-normal bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white"
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {format(date, "MMMM 'de' yyyy", { locale: ptBR })}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-700">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            locale={ptBR}
                            initialFocus
                            captionLayout="dropdown-buttons"
                            fromYear={2020}
                            toYear={new Date().getFullYear() + 1}
                            classNames={{
                              caption_label: 'hidden',
                              caption_dropdowns: 'flex gap-2 p-2',
                              dropdown_month: 'bg-slate-800 p-1 rounded',
                              dropdown_year: 'bg-slate-800 p-1 rounded',
                            }}
                        />
                    </PopoverContent>
                </Popover>
                <Button onClick={handleDownloadPdf} className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold">
                    <Download className="mr-2 h-4 w-4" />
                    Baixar Relatório de Cupons
                </Button>
            </div>
            
            <div className="bg-slate-800/50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-400">Vendas Líquidas Totais ({format(date, "MMMM", { locale: ptBR })})</p>
                    <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
                <p className="mt-2 text-3xl font-bold">R$ {monthlyStats.totalNetSales.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default MonthlyReport;