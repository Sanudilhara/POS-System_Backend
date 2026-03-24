export default (sequelize, DataTypes) => {
  const SalesHold = sequelize.define(
    "SalesHold",
    {
      holdId: {
        field: "hold_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      holdDate: {
        field: "hold_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      referenceNote: {
        field: "reference_note",
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      totalAmount: {
        field: "total_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "sales_hold",
      schema: "sales",
      timestamps: false,
    }
  );

  SalesHold.associate = (models) => {
    SalesHold.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    SalesHold.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    SalesHold.hasMany(models.SalesHoldLine, {
      foreignKey: "holdId",
      as: "SalesHoldLines",
    });
  };

  return SalesHold;
};