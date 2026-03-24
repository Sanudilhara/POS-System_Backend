export default (sequelize, DataTypes) => {
  const CashTransaction = sequelize.define(
    "CashTransaction",
    {
      transactionId: {
        field: "transaction_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      transactionType: {
        field: "transaction_type",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      amount: {
        field: "amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      reason: {
        field: "reason",
        type: DataTypes.STRING(200),
        allowNull: true,
      },
      transactionDate: {
        field: "transaction_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      createdBy: {
        field: "created_by",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "cash_transaction",
      schema: "sales",
      timestamps: false,
    }
  );

  CashTransaction.associate = (models) => {
    CashTransaction.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    CashTransaction.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });
  };

  return CashTransaction;
};