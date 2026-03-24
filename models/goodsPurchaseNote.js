export default (sequelize, DataTypes) => {
  const GoodsPurchaseNote = sequelize.define(
    "GoodsPurchaseNote",
    {
      goodsPurchaseNoteId: {
        field: "goods_purchase_note_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      poNumber: {
        field: "po_number",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      notes: {
        field: "notes",
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      totalAmount: {
        field: "total_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      orderBy: {
        field: "order_by",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      goodsPurchaseOrderDate: {
        field: "goods_purchase_order_date",
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW,
      },
      status: {
        field: "status",
        type: DataTypes.STRING(50),
        allowNull: true,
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
      tableName: "goods_purchase_note",
      schema: "purchasing",
      timestamps: false,
    }
  );

  GoodsPurchaseNote.associate = (models) => {
    GoodsPurchaseNote.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    GoodsPurchaseNote.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    GoodsPurchaseNote.hasMany(models.GoodsPurchaseNoteLine, {
      foreignKey: "goodsPurchaseNoteId",
      as: "GoodsPurchaseNoteLines",
    });
  };

  return GoodsPurchaseNote;
};