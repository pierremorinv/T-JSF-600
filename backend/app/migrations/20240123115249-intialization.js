'use strict';
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4
      },
      firstName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      lastName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
      },
      phone: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING,
        validate: {
          isIn: [['admin', 'user']]
        }
      },
      verified: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false
      },
      emailVerificationToken: {
        type: Sequelize.STRING,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Incluez les données initiales si nécessaire
    await queryInterface.bulkInsert('Users', [
      {
        id: 'exemple-id',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: bcrypt.hashSync('password123', 12),
        phone: '1234567890',
        status: 'user',
        verified: true,
        emailVerificationToken: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Ajoutez d'autres utilisateurs si nécessaire
    ]);

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('Users');

  }
};
