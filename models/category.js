export default (sequelize, DataTypes) => {
  const Category = sequelize.define(
    "Category",
    {
      categoryId: {
        field: "category_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      parentCategoryId: {
        field: "parent_category_id",
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      code: {
        field: "code",
        type: DataTypes.CHAR(3),
        allowNull: false,
      },
      categoryName: {
        field: "category_name",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "category",
      schema: "inventory",
      timestamps: false,
    }
  );

  Category.associate = (models) => {
    Category.belongsTo(models.Category, {
      foreignKey: "parentCategoryId",
      as: "ParentCategory",
    });

    Category.hasMany(models.Category, {
      foreignKey: "parentCategoryId",
      as: "SubCategories",
    });

    Category.hasMany(models.Product, {
      foreignKey: "categoryId",
      as: "Products",
    });
  };

  return Category;
};