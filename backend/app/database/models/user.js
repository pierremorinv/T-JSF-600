'use strict';
const bcrypt = require('bcryptjs')

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
    }
  }
  
  User.init({
    // Model attributes are defined here
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      set(value) {
        this.setDataValue('email', value?.trim())
      },
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate : {
        len : [0 , 100]
      },
      set(value) {
        this.setDataValue('password', value ? bcrypt.hashSync(value, 12) : null)
      }
    },
    phone: {
      type: DataTypes.STRING
    },
    status : {
      type : DataTypes.STRING,
      validate : {
        isIn : [["admin","user"]]
      }
    },
    verified : {
        type : DataTypes.BOOLEAN,
        defaultValue : false,
        allowNull : false,
    },
    emailVerificationToken: {
      type: DataTypes.STRING,
      allowNull : true
    },
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};