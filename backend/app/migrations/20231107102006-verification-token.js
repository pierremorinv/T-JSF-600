'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.addColumn('Users', 'emailVerificationToken', {
      type: DataTypes.STRING,
      allowNull: true
    });
  },

  async down(queryInterface, DataTypes) {
    await queryInterface.removeColumn('Users', 'emailVerificationToken');
  }
};
