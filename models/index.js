import { DataTypes } from 'sequelize';
import { sequelize, connectDB } from '../config/db.js';

import location from './location.js';
import role from './role.js';
import permission from './permission.js';
import user from './user.js';
import rolePermission from './rolePermission.js';
import userPermission from './userPermission.js';

import brand from './brand.js';
import category from './category.js';
import unitMeasure from './unitMeasure.js';
import product from './product.js';
import productBatch from './productBatch.js';
import locationStock from './locationStock.js';
import stockTransaction from './stockTransaction.js';
import stockAdjustment from './stockAdjustment.js';
import stockTransfer from './stockTransfer.js';
import stockTransferLine from './stockTransferLine.js';

import supplier from './supplier.js';
import goodsPurchaseNote from './goodsPurchaseNote.js';
import goodsPurchaseNoteLine from './goodsPurchaseNoteLine.js';
import goodsReceiveNote from './goodsReceiveNote.js';
import goodsReceiveNoteLine from './goodsReceiveNoteLine.js';
import supplierReturn from './supplierReturn.js';
import supplierReturnLine from './supplierReturnLine.js';

import customer from './customer.js';
import sales from './sales.js';
import salesLine from './salesLine.js';
import salesReturn from './salesReturn.js';
import salesReturnLine from './salesReturnLine.js';
import payment from './payment.js';
import salesHold from './salesHold.js';
import salesHoldLine from './salesHoldLine.js';
import cashTransaction from './cashTransaction.js';
import floatBalance from './floatBalance.js';

import expensesCategory from './expensesCategory.js';
import expenses from './expenses.js';
import customerReceivable from './customerReceivable.js';
import customerPayment from './customerPayment.js';
import customerPaymentLine from './customerPaymentLine.js';
import supplierPayment from './supplierPayment.js';
import supplierPaymentLine from './supplierPaymentLine.js';
import supplierReturnCredit from './supplierReturnCredit.js';
import supplierSettlement from './supplierSettlement.js';

import errorLog from './errorLog.js';

const Location = location(sequelize, DataTypes);
const Role = role(sequelize, DataTypes);
const Permission = permission(sequelize, DataTypes);
const User = user(sequelize, DataTypes);
const RolePermission = rolePermission(sequelize, DataTypes);
const UserPermission = userPermission(sequelize, DataTypes);

const Brand = brand(sequelize, DataTypes);
const Category = category(sequelize, DataTypes);
const UnitMeasure = unitMeasure(sequelize, DataTypes);
const Product = product(sequelize, DataTypes);
const ProductBatch = productBatch(sequelize, DataTypes);
const LocationStock = locationStock(sequelize, DataTypes);
const StockTransaction = stockTransaction(sequelize, DataTypes);
const StockAdjustment = stockAdjustment(sequelize, DataTypes);
const StockTransfer = stockTransfer(sequelize, DataTypes);
const StockTransferLine = stockTransferLine(sequelize, DataTypes);

const Supplier = supplier(sequelize, DataTypes);
const GoodsPurchaseNote = goodsPurchaseNote(sequelize, DataTypes);
const GoodsPurchaseNoteLine = goodsPurchaseNoteLine(sequelize, DataTypes);
const GoodsReceiveNote = goodsReceiveNote(sequelize, DataTypes);
const GoodsReceiveNoteLine = goodsReceiveNoteLine(sequelize, DataTypes);
const SupplierReturn = supplierReturn(sequelize, DataTypes);
const SupplierReturnLine = supplierReturnLine(sequelize, DataTypes);

const Customer = customer(sequelize, DataTypes);
const Sales = sales(sequelize, DataTypes);
const SalesLine = salesLine(sequelize, DataTypes);
const SalesReturn = salesReturn(sequelize, DataTypes);
const SalesReturnLine = salesReturnLine(sequelize, DataTypes);
const Payment = payment(sequelize, DataTypes);
const SalesHold = salesHold(sequelize, DataTypes);
const SalesHoldLine = salesHoldLine(sequelize, DataTypes);
const CashTransaction = cashTransaction(sequelize, DataTypes);
const FloatBalance = floatBalance(sequelize, DataTypes);

const ExpensesCategory = expensesCategory(sequelize, DataTypes);
const Expenses = expenses(sequelize, DataTypes);
const CustomerReceivable = customerReceivable(sequelize, DataTypes);
const CustomerPayment = customerPayment(sequelize, DataTypes);
const CustomerPaymentLine = customerPaymentLine(sequelize, DataTypes);
const SupplierPayment = supplierPayment(sequelize, DataTypes);
const SupplierPaymentLine = supplierPaymentLine(sequelize, DataTypes);
const SupplierReturnCredit = supplierReturnCredit(sequelize, DataTypes);
const SupplierSettlement = supplierSettlement(sequelize, DataTypes);

const ErrorLog = errorLog(sequelize, DataTypes);

const models = {
  Location,
  Role,
  Permission,
  User,
  RolePermission,
  UserPermission,

  Brand,
  Category,
  UnitMeasure,
  Product,
  ProductBatch,
  LocationStock,
  StockTransaction,
  StockAdjustment,
  StockTransfer,
  StockTransferLine,

  Supplier,
  GoodsPurchaseNote,
  GoodsPurchaseNoteLine,
  GoodsReceiveNote,
  GoodsReceiveNoteLine,
  SupplierReturn,
  SupplierReturnLine,

  Customer,
  Sales,
  SalesLine,
  SalesReturn,
  SalesReturnLine,
  Payment,
  SalesHold,
  SalesHoldLine,
  CashTransaction,
  FloatBalance,

  ExpensesCategory,
  Expenses,
  CustomerReceivable,
  CustomerPayment,
  CustomerPaymentLine,
  SupplierPayment,
  SupplierPaymentLine,
  SupplierReturnCredit,
  SupplierSettlement,

  ErrorLog,
};

// Call associate functions
Object.values(models).forEach(model => {
  if (model.associate) model.associate(models);
});

export default models;
export { sequelize, connectDB };