export default (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      userId: {
        field: "user_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      defaultLocationId: {
        field: "default_location_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      fullName: {
        field: "full_name",
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      username: {
        field: "username",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      passwordHash: {
        field: "password_hash",
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      userRole: {
        field: "user_role",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      isActive: {
        field: "is_active",
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      createdDate: {
        field: "created_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedDate: {
        field: "updated_date",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      lastLogin: {
        field: "last_login",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "user",
      schema: "auth",
      timestamps: false,
    }
  );

  User.associate = (models) => {
    User.belongsTo(models.Location, {
      foreignKey: "defaultLocationId",
      as: "DefaultLocation",
    });

    User.belongsTo(models.Role, {
      foreignKey: "userRole",
      as: "Role",
    });

    User.hasMany(models.UserPermission, {
      foreignKey: "userId",
      as: "UserPermissions",
    });

    // Add more associations as needed
  };

  return User;
};