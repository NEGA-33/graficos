const sequelize = require('../db/connection');
const { DataTypes } = require('sequelize');


const Productos = sequelize.define('Productos', {

    partNumber: {
        type: DataTypes.STRING,
        primaryKey: true,
    },

    
    productType: {
        type: DataTypes.STRING,
    },

    
    categoryCode: {
        type: DataTypes.STRING,
        field: 'categoryCode',
    },

    brandCode: {
        type: DataTypes.STRING,
        field: 'brandCode',
    },

    familyCode: {
        type: DataTypes.STRING,
        field: 'familyCode',
    },

    lineCode: {
        type: DataTypes.STRING,
        field: 'lineCode',
    },

    productSegmentCode: {
        type: DataTypes.STRING,
        field: 'productSegmentCode',
    },

    
    status: {
        type: DataTypes.STRING,
    },

    
    value: {
        type: DataTypes.DOUBLE,
    },

    
    valueCurrency: {
        type: DataTypes.STRING,
    },

   
    defaultQuantityUnits: {
        type: DataTypes.STRING,
    },

    
    name: {
        type: DataTypes.STRING,
    },

    
    description: {
        type: DataTypes.TEXT,
    },

    plannerCode: {
        type: DataTypes.STRING,
    },

    
    sourceLink: {
        type: DataTypes.STRING,
    },

},{
    
    tableName: 'product_v6',
    timestamps: false,
});

module.exports = Productos;