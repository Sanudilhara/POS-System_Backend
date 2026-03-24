export default (sequelize, DataTypes) => {
  const UnitMeasure = sequelize.define(
    "UnitMeasure",
    {
      unitMeasureId: {
        field: "unit_measure_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      unitMeasureCode: {
        field: "unit_measure_code",
        type: DataTypes.CHAR(5),
        allowNull: false,
      },
      name: {
        field: "name",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      baseUnit: {
        field: "base_unit",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      noOfUnit: {
        field: "no_of_unit",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      updatedDate: {
        field: "updated_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "unit_measure",
      schema: "inventory",
      timestamps: false,
    }
  );

  UnitMeasure.associate = (models) => {
    UnitMeasure.hasMany(models.Product, {
      foreignKey: "unitMeasureId",
      as: "Products",
    });

    UnitMeasure.belongsTo(models.UnitMeasure, {
      foreignKey: "baseUnit",
      as: "BaseUnit",
    });

    UnitMeasure.hasMany(models.UnitMeasure, {
      foreignKey: "baseUnit",
      as: "DerivedUnits",
    });
  };

  return UnitMeasure;
};