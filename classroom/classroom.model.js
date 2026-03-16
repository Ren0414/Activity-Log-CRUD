const { DataTypes } = require('sequelize');

module.exports = model;

function model(sequelize) {
    const attributes = {
        name: { 
            type: DataTypes.STRING, 
            allowNull: false 
        },
        subject: { 
            type: DataTypes.STRING, 
            allowNull: false 
        },
        description: { 
            type: DataTypes.TEXT, 
            allowNull: true 
        },
        roomNumber: { 
            type: DataTypes.STRING, 
            allowNull: true 
        },
        capacity: { 
            type: DataTypes.INTEGER, 
            allowNull: false 
        },
        teacherId: { 
            type: DataTypes.INTEGER, 
            allowNull: false 
        },
        isActive: { 
            type: DataTypes.BOOLEAN, 
            defaultValue: true 
        }
    };
    
    const options = {
        timestamps: true
    };
    
    return sequelize.define('Classroom', attributes, options);
}