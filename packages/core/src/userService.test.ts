import { describe, it, expect, beforeEach } from 'vitest';
import { UserService } from './services/userService';
import type { User } from './types';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('getUsers', () => {
    it('should return empty array initially', async () => {
      // Arrange
      // Act
      const users = await userService.getUsers();

      // Assert
      expect(users).toEqual([]);
    });

    it('should return all users after creating some', async () => {
      // Arrange
      const user1 = await userService.createUser({
        name: 'John',
        email: 'john@example.com',
      });
      const user2 = await userService.createUser({
        name: 'Jane',
        email: 'jane@example.com',
      });

      // Act
      const users = await userService.getUsers();

      // Assert
      expect(users).toHaveLength(2);
      expect(users).toContainEqual(user1);
      expect(users).toContainEqual(user2);
    });
  });

  describe('getUserById', () => {
    it('should return null for non-existent user', async () => {
      // Arrange
      const nonExistentId = 'non-existent';

      // Act
      const user = await userService.getUserById(nonExistentId);

      // Assert
      expect(user).toBeNull();
    });

    it('should return user by id', async () => {
      // Arrange
      const createdUser = await userService.createUser({
        name: 'John',
        email: 'john@example.com',
      });

      // Act
      const user = await userService.getUserById(createdUser.id);

      // Assert
      expect(user).toEqual(createdUser);
    });
  });

  describe('createUser', () => {
    it('should create user with generated id', async () => {
      // Arrange
      const userData = { name: 'John', email: 'john@example.com' };

      // Act
      const user = await userService.createUser(userData);

      // Assert
      expect(user.id).toBeDefined();
      expect(user.name).toBe(userData.name);
      expect(user.email).toBe(userData.email);
    });
  });

  describe('updateUser', () => {
    it('should update existing user', async () => {
      // Arrange
      const user = await userService.createUser({
        name: 'John',
        email: 'john@example.com',
      });
      const updates = { name: 'John Updated' };

      // Act
      const updatedUser = await userService.updateUser(user.id, updates);

      // Assert
      expect(updatedUser).toEqual({ ...user, name: 'John Updated' });
    });

    it('should return null for non-existent user', async () => {
      // Arrange
      const nonExistentId = 'non-existent';
      const updates = { name: 'Updated' };

      // Act
      const result = await userService.updateUser(nonExistentId, updates);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user', async () => {
      // Arrange
      const user = await userService.createUser({
        name: 'John',
        email: 'john@example.com',
      });

      // Act
      const result = await userService.deleteUser(user.id);

      // Assert
      expect(result).toBe(true);
      const deletedUser = await userService.getUserById(user.id);
      expect(deletedUser).toBeNull();
    });

    it('should return false for non-existent user', async () => {
      // Arrange
      const nonExistentId = 'non-existent';

      // Act
      const result = await userService.deleteUser(nonExistentId);

      // Assert
      expect(result).toBe(false);
    });
  });
});
