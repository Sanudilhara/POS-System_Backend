export default (sequelize, DataTypes) => {
  const Role = sequelize.define(
    "Role",
    {
      roleId: {
        field: "role_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      roleName: {
        field: "role_name",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
    },
    {
      tableName: "roles",
      schema: "auth",
      timestamps: false,
    }
  );

  Role.associate = (models) => {
    Role.hasMany(models.User, {
      foreignKey: "userRole",
      as: "Users",
    });

    Role.hasMany(models.RolePermission, {
      foreignKey: "roleId",
      as: "RolePermissions",
    });
  };

  return Role;
};