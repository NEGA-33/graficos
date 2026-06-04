'use client';
import { getValorPorTipo } from '@/app/Servicios/api';
import { Bar } from 'react-chartjs-2';
import React, { useEffect, useState } from 'react';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Registramos los componentes necesarios para el gráfico de barras
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Page() {

    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Valor Total',
                data: [],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {

        getValorPorTipo()
            .then((data) => {

                // Extraemos el tipo de producto para el eje X
                const labels = data.data.map((item: any) => item.productType);
                // Extraemos el valor total para el eje Y
                const valores = data.data.map((item: any) => item.valor_total);

                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Valor Total',
                            data: valores,
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1,
                        }
                    ]
                });
            });

    }, []); // El [] significa que solo se ejecuta una vez al cargar la página

    return (
        <div>
            <Bar data={chartData} />
        </div>
    );
}