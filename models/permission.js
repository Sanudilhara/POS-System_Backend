export default (sequelize, DataTypes) => {
  const Permission = sequelize.define(
    "Permission",
    {
      permissionId: {
        field: "permission_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      module: {
        field: "module",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      permissionKey: {
        field: "permission_key",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        field: "description",
        type: DataTypes.STRING(200),
        allowNull: true,
      },
    },
    {
      tableName: "permission",
      schema: "auth",
      timestamps: false,
    }
  );

  Permission.associate = (models) => {
    Permission.hasMany(models.RolePermission, {
      foreignKey: "permissionId",
      as: "RolePermissions",
    });

    Permission.hasMany(models.UserPermission, {
      foreignKey: "permissionId",
      as: "UserPermissions",
    });
  };

  return Permission;
};