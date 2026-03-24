export default (sequelize, DataTypes) => {
  const LocationStock = sequelize.define(
    "LocationStock",
    {
      locationStockId: {
        field: "location_stock_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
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
      batchId: {
        field: "batch_id",
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      quantityOnHand: {
        field: "quantity_on_hand",
        type: DataTypes.DECIMAL(18, 3),
        defaultValue: 0,
      },
      reorderPoint: {
        field: "reorder_point",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "location_stock",
      schema: "inventory",
      timestamps: false,
    }
  );

  LocationStock.associate = (models) => {
    LocationStock.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    LocationStock.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    LocationStock.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });
  };

  return LocationStock;
};