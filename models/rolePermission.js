export default (sequelize, DataTypes) => {
  const RolePermission = sequelize.define(
    "RolePermission",
    {
      roleId: {
        field: "role_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      permissionId: {
        field: "permission_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
    },
    {
      tableName: "role_permission",
      schema: "auth",
      timestamps: false,
    }
  );

  RolePermission.associate = (models) => {
    RolePermission.belongsTo(models.Role, {
      foreignKey: "roleId",
      as: "Role",
    });

    RolePermission.belongsTo(models.Permission, {
      foreignKey: "permissionId",
      as: "Permission",
    });
  };

  return RolePermission;
};