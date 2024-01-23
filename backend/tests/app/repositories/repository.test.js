const Repository = require('../../../app/repositories/repository')
const {DataBaseError} = require("../../../app/helpers/errors")

describe('Repository', () => {
    describe('findAll', () => {
      it('should return all users from the database', async () => {
        // Mock the database access
        const mockModel = {
          findAll: jest.fn(() => Promise.resolve([{ id: 1, name: 'John Doe' }, { id: 2, name: 'Jane Doe' }])),
        };
  
        const repository = new Repository(mockModel);
        const users = await repository.findAll();
        expect(users).toHaveLength(2);
        expect(users[0]).toEqual({ id: 1, name: 'John Doe' });
        expect(users[1]).toEqual({ id: 2, name: 'Jane Doe' });
      });
  
      it('should throw a DataBaseError if there is an error retrieving data', async () => {
        // Mock the database access
        const mockModel = {
          findAll: jest.fn(() => Promise.reject(new Error('Database error'))),
        };
  
        const repository = new Repository(mockModel);
        await expect(repository.findAll()).rejects.toThrowError(DataBaseError);
      });
    });
    
  });