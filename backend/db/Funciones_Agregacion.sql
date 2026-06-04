USE graficos;

-- 1. Contar productos en la tabla
SELECT COUNT(*) AS total_productos
FROM product_v6;

-- 2. Calcular el valor total de todos los productos
SELECT SUM(value) AS valor_total
FROM product_v6;

-- 3. Obtener el valor promedio de los productos
SELECT AVG(value) AS valor_promedio
FROM product_v6;

-- 4. Encontrar el valor más alto
SELECT MAX(value) AS valor_mas_alto
FROM product_v6;

-- 5. Encontrar el valor más bajo
SELECT MIN(value) AS valor_mas_bajo
FROM product_v6;

-- 6. Contar el número de productos de cada tipo de moneda
SELECT
    TRIM(valueCurrency) AS moneda,
    COUNT(*) AS cantidad_productos
FROM product_v6
GROUP BY TRIM(valueCurrency);

-- 7. Calcular el valor promedio de los productos por moneda
SELECT
    TRIM(valueCurrency) AS moneda,
    AVG(value) AS valor_promedio
FROM product_v6
GROUP BY TRIM(valueCurrency);

-- 8. Obtener el valor total de los productos por productType
SELECT
    productType,
    SUM(value) AS valor_total
FROM product_v6
GROUP BY productType;

-- 9. Encontrar el valor máximo y mínimo por productType
SELECT
    productType,
    MAX(value) AS valor_maximo,
    MIN(value) AS valor_minimo
FROM product_v6
GROUP BY productType;

-- 10. Calcular el valor promedio por categoryCode
SELECT
    `category.code` AS categoria,
    AVG(value) AS valor_promedio
FROM product_v6
GROUP BY `category.code`;

-- 11. Contar productos disponibles en cada status
SELECT
    status,
    COUNT(*) AS cantidad_productos
FROM product_v6
GROUP BY status;

-- 12. Calcular el valor total por brandCode
SELECT
    `brand.code` AS marca,
    SUM(value) AS valor_total
FROM product_v6
GROUP BY `brand.code`;

-- 13. Obtener el número total de códigos únicos
SELECT COUNT(DISTINCT partNumber) AS total_codigos_unicos
FROM product_v6;

-- 14. Calcular el valor promedio y cantidad por lineCode
SELECT
    `line.code` AS linea,
    COUNT(*) AS cantidad_productos,
    AVG(value) AS valor_promedio
FROM product_v6
GROUP BY `line.code`;

-- 15. Encontrar el valor más alto por plannerCode
SELECT
    plannerCode,
    MAX(value) AS valor_mas_alto
FROM product_v6
GROUP BY plannerCode;