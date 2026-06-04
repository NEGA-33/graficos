'use client';
import { getPromedioPorCategoria } from '@/app/Servicios/api';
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
} from 'chart.js';

// Registramos los componentes necesarios para el gráfico de línea
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function Page() {

    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Valor Promedio',
                data: [],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {

        getPromedioPorCategoria()
            .then((data) => {

                // Extraemos el código de categoría para el eje X
                const labels = data.map((item: any) => item.categoryCode);
                // Extraemos el valor promedio para el eje Y
                const promedios = data.map((item: any) => item.valor_promedio);

                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Valor Promedio',
                            data: promedios,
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
            <Line data={chartData} />
        </div>
    );
}