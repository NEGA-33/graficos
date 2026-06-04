const express = require('express');
const ProductoModel = require('./modelos/productos');
const sequelize = require('./db/connection');

const app = express();


const cors = require('cors');
app.use(cors());

app.use(express.json());

// ============================================================
// CONSULTA 1
// Contar productos en la tabla
// SQL:
// SELECT COUNT(*) AS total_productos FROM product_v6;
// ============================================================

app.get('/count-productos', async (req, res) => {
    try {
        const result = await ProductoModel.findAll({
            attributes: [
                [sequelize.fn('COUNT', sequelize.literal('*')), 'total_productos']
            ]
        });

        res.status(200).json({
            message: 'Total de productos',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al contar productos',
            error: error.message
        });
    }
});

// ============================================================
// CONSULTA 6
// Cantidad de productos por tipo de moneda
// SQL:
// SELECT valueCurrency, COUNT(*)
// FROM product_v6
// GROUP BY valueCurrency;
// ============================================================

app.get('/count-por-moneda', async (req, res) => {
    try {
        const result = await ProductoModel.findAll({
            attributes: [
                'valueCurrency',
                [sequelize.fn('COUNT', sequelize.literal('*')), 'cantidad_productos']
            ],
            group: ['valueCurrency']
        });

        res.status(200).json({
            message: 'Cantidad de productos por moneda',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al contar productos por moneda',
            error: error.message
        });
    }
});

// ============================================================
// CONSULTA 8
// Valor total de productos por tipo
// SQL:
// SELECT productType, SUM(value)
// FROM product_v6
// GROUP BY productType;
// ============================================================

app.get('/sum-valor-por-tipo', async (req, res) => {
    try {
        const result = await ProductoModel.findAll({
            attributes: [
                'productType',
                [sequelize.fn('SUM', sequelize.col('value')), 'valor_total']
            ],
            group: ['productType']
        });

        res.status(200).json({
            message: 'Valor total por tipo de producto',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al calcular el valor total',
            error: error.message
        });
    }
});

// ============================================================
// CONSULTA 10
// Valor promedio por categoría
// SQL:
// SELECT categoryCode, AVG(value)
// FROM product_v6
// GROUP BY categoryCode;
// ============================================================

app.get('/avg-valor-por-categoria', async (req, res) => {
    try {
        const result = await ProductoModel.findAll({
            attributes: [
                'categoryCode',
                [sequelize.fn('AVG', sequelize.col('value')), 'valor_promedio']
            ],
            group: ['categoryCode']
        });

        res.status(200).json({
            message: 'Valor promedio por categoría',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al calcular el promedio por categoría',
            error: error.message
        });
    }
});


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});