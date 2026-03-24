export default (sequelize, DataTypes) => {
  const GoodsReceiveNote = sequelize.define(
    "GoodsReceiveNote",
    {
      goodsReceiveNoteId: {
        field: "goods_receive_note_id",
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      goodsReceiveNoteNumber: {
        field: "goods_receive_note_number",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      supplierId: {
        field: "supplier_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      invoiceNumber: {
        field: "invoice_number",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      notes: {
        field: "notes",
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      discountAmount: {
        field: "discount_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      totalAmount: {
        field: "total_amount",
        type: DataTypes.DECIMAL(18, 2),
        allowNull: false,
      },
      receivedBy: {
        field: "received_by",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      goodsReceiveNoteDate: {
        field: "goods_receive_note_date",
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW,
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
      tableName: "goods_receive_note",
      schema: "purchasing",
      timestamps: false,
    }
  );

  GoodsReceiveNote.associate = (models) => {
    GoodsReceiveNote.belongsTo(models.Location, {
      foreignKey: "locationId",
      as: "Location",
    });

    GoodsReceiveNote.belongsTo(models.Supplier, {
      foreignKey: "supplierId",
      as: "Supplier",
    });

    GoodsReceiveNote.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "CreatedByUser",
    });

    GoodsReceiveNote.hasMany(models.GoodsReceiveNoteLine, {
      foreignKey: "goodsReceiveNoteId",
      as: "GoodsReceiveNoteLines",
    });

    GoodsReceiveNote.hasMany(models.ProductBatch, {
      foreignKey: "goodsReceiveNoteLineId",
      as: "ProductBatches",
    });
  };

  return GoodsReceiveNote;
};