export default (sequelize, DataTypes) => {
  const ErrorLog = sequelize.define(
    "ErrorLog",
    {
      errorLogId: {
        field: "error_log_id",
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      errorNumber: {
        field: "error_number",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      errorTime: {
        field: "error_time",
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      errorProcedure: {
        field: "error_procedure",
        type: DataTypes.STRING(128),
        allowNull: false,
      },
      errorLine: {
        field: "error_line",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      errorMessage: {
        field: "error_message",
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      tableName: "error_log",
      schema: "logging",
      timestamps: false,
    }
  );

  ErrorLog.associate = (models) => {
    // No associations for error log
  };

  return ErrorLog;
};