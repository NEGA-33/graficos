'use client';
import { getProductosPorMoneda } from '@/app/Servicios/api';
import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

// Registramos los componentes necesarios para el gráfico de pie
ChartJS.register(ArcElement, Tooltip, Legend);

export default function Page() {

    const [chartData, setChartData] = useState({
        labels: [] as string[],
        datasets: [
            {
                label: 'Cantidad de Productos',
                data: [] as number[],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {

        getProductosPorMoneda()
            .then((data) => {

                // Extraemos el tipo de moneda como etiquetas
                const labels = data.map((item: any) => item.valueCurrency);
                // Extraemos la cantidad de productos por moneda
                const cantidad = data.map((item: any) => item.cantidad_productos);

                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Cantidad de Productos',
                            data: cantidad,
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1,
                        }
                    ]
                });
            });

    }, []);

    return (
        <div>
            <Pie data={chartData} />
        </div>
    );
}