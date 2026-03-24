export default (sequelize, DataTypes) => {
  const UserPermission = sequelize.define(
    "UserPermission",
    {
      userId: {
        field: "user_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      permissionId: {
        field: "permission_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      isGranted: {
        field: "is_granted",
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "user_permission",
      schema: "auth",
      timestamps: false,
    }
  );

  UserPermission.associate = (models) => {
    UserPermission.belongsTo(models.User, {
      foreignKey: "userId",
      as: "User",
    });

    UserPermission.belongsTo(models.Permission, {
      foreignKey: "permissionId",
      as: "Permission",
    });
  };

  return UserPermission;
};