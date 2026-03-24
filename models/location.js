export default (sequelize, DataTypes) => {
  const Location = sequelize.define(
    "Location",
    {
      locationId: {
        field: "location_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      locationName: {
        field: "location_name",
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      address: {
        field: "address",
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      isMainBranch: {
        field: "is_main_branch",
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      isActive: {
        field: "is_active",
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "location",
      schema: "system",
      timestamps: false,
    }
  );

  Location.associate = (models) => {
    Location.hasMany(models.User, {
      foreignKey: "defaultLocationId",
      as: "Users",
    });

    // Add more associations as needed
  };

  return Location;
};