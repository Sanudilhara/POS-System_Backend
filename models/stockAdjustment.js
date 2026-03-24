export default (sequelize, DataTypes) => {
  const StockAdjustment = sequelize.define(
    "StockAdjustment",
    {
      stockAdjustmentId: {
        field: "stock_adjustment_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      adjustDate: {
        field: "adjust_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      userId: {
        field: "user_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      productId: {
        field: "product_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        field: "quantity",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
      reason: {
        field: "reason",
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "stock_adjustment",
      schema: "inventory",
      timestamps: false,
    }
  );

  StockAdjustment.associate = (models) => {
    StockAdjustment.belongsTo(models.User, {
      foreignKey: "userId",
      as: "User",
    });

    StockAdjustment.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    StockAdjustment.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });
  };

  return StockAdjustment;
};