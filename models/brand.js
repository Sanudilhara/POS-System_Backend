export default (sequelize, DataTypes) => {
  const Brand = sequelize.define(
    "Brand",
    {
      brandId: {
        field: "brand_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      brandName: {
        field: "brand_name",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "brand",
      schema: "inventory",
      timestamps: false,
    }
  );

  Brand.associate = (models) => {
    Brand.hasMany(models.Product, {
      foreignKey: "brandId",
      as: "Products",
    });
  };

  return Brand;
};