export default (sequelize, DataTypes) => {
  const StockTransferLine = sequelize.define(
    "StockTransferLine",
    {
      transferLineId: {
        field: "transfer_line_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      transferId: {
        field: "transfer_id",
        type: DataTypes.BIGINT,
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
      quantity: {
        field: "quantity",
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
      },
    },
    {
      tableName: "stock_transfer_line",
      schema: "inventory",
      timestamps: false,
    }
  );

  StockTransferLine.associate = (models) => {
    StockTransferLine.belongsTo(models.StockTransfer, {
      foreignKey: "transferId",
      as: "StockTransfer",
    });

    StockTransferLine.belongsTo(models.Product, {
      foreignKey: "productId",
      as: "Product",
    });

    StockTransferLine.belongsTo(models.ProductBatch, {
      foreignKey: "batchId",
      as: "ProductBatch",
    });
  };

  return StockTransferLine;
};