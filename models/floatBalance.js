export default (sequelize, DataTypes) => {
  const FloatBalance = sequelize.define(
    "FloatBalance",
    {
      id: {
        field: "id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      cashierId: {
        field: "cashier_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      floatId: {
        field: "float_id",
        type: DataTypes.STRING(50),
        primaryKey: true,
      },
      dateTime: {
        field: "date_time",
        type: DataTypes.DATE,
        primaryKey: true,
      },
      openAmount: {
        field: "open_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      closeAmount: {
        field: "close_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      tableName: "float_balance",
      schema: "sales",
      timestamps: false,
    }
  );

  FloatBalance.associate = (models) => {
    FloatBalance.belongsTo(models.User, {
      foreignKey: "cashierId",
      as: "Cashier",
    });
  };

  return FloatBalance;
};