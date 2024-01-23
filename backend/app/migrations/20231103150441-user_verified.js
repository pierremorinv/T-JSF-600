'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.addColumn('Users', 'verified', {
      type: DataTypes.BOOLEAN,
      allowNull: false
    });
  },

  async down(queryInterface, DataTypes) {
    await queryInterface.removeColumn('Users', 'verified');
  }
};
