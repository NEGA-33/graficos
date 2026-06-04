import axios from "axios";

// URL base del backend de productos
const API_URL = 'http://localhost:5000';

// Consulta 8 — Valor total por tipo de producto
export const getValorPorTipo = async () => {
    const response = await axios.get(`${API_URL}/sum-valor-por-tipo`);
    return response.data;
}

// Consulta 6 — Cantidad de productos por moneda
export const getProductosPorMoneda = async () => {
    const response = await axios.get(`${API_URL}/count-por-moneda`);
    return response.data.data;
}

// Consulta 10 — Valor promedio por categoría
export const getPromedioPorCategoria = async () => {
    const response = await axios.get(`${API_URL}/avg-valor-por-categoria`);
    return response.data.data;
}