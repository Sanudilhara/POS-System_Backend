export default (sequelize, DataTypes) => {
  const StockTransfer = sequelize.define(
    "StockTransfer",
    {
      transferId: {
        field: "transfer_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      transferNumber: {
        field: "transfer_number",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      fromLocationId: {
        field: "from_location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      toLocationId: {
        field: "to_location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      transferDate: {
        field: "transfer_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      note: {
        field: "note",
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      status: {
        field: "status",
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "stock_transfer",
      schema: "inventory",
      timestamps: false,
    }
  );

  StockTransfer.associate = (models) => {
    StockTransfer.belongsTo(models.Location, {
      foreignKey: "fromLocationId",
      as: "FromLocation",
    });

    StockTransfer.belongsTo(models.Location, {
      foreignKey: "toLocationId",
      as: "ToLocation",
    });

    StockTransfer.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    StockTransfer.hasMany(models.StockTransferLine, {
      foreignKey: "transferId",
      as: "StockTransferLines",
    });
  };

  return StockTransfer;
};