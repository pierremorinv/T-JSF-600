'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.addColumn('Users', 'status', {
      type: DataTypes.STRING,
      validate : {
        isIn : ["admin","user"]
      },
      allowNull: true
    });
  },

  async down(queryInterface, DataTypes) {
    await queryInterface.removeColumn('Users', 'status');
  }
};
