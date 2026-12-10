
import { Router } from "express";
import { userController } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { updateUserSchema } from "./dto/update-user.dto.js";

const router = Router();

// =====================================================
// SWAGGER TAGS
// =====================================================

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Current user profile management
 */

// =====================================================
// SWAGGER SCHEMAS
// =====================================================

/**
 * @swagger
 * components:
 *   schemas:
 *     UpdateUser:
 *       type: object
 *       properties:
 *         fullName:
 *           type: string
 *           minLength: 2
 *           maxLength: 100
 *           example: "Mobina Miri"
 *         email:
 *           type: string
 *           format: email
 *           example: "mobina@example.com"
 *         phoneNumber:
 *           type: string
 *           minLength: 10
 *           maxLength: 20
 *           example: "09123456789"
 *       minProperties: 1
 *
 *     UserProfile:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         fullName:
 *           type: string
 *           example: "Mobina Miri"
 *         email:
 *           type: string
 *           nullable: true
 *           example: "mobina@example.com"
 *         phoneNumber:
 *           type: string
 *           nullable: true
 *           example: "09123456789"
 */

// =====================================================
// GET CURRENT USER PROFILE
// =====================================================

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     description: Retrieve the profile information of the authenticated user.
 *     tags: [Users]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserProfile'
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 *       404:
 *         description: User not found
 */
router.get(
  "/me",
  authMiddleware,
  userController.getProfile
);

// =====================================================
// UPDATE CURRENT USER PROFILE
// =====================================================

/**
 * @swagger
 * /api/users/me:
 *   patch:
 *     summary: Update current user profile
 *     description: Update one or more fields of the authenticated user's profile.
 *     tags: [Users]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUser'
 *           example:
 *             fullName: "Mobina Miri"
 *             email: "mobina@example.com"
 *             phoneNumber: "09123456789"
 *     responses:
 *       200:
 *         description: User profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserProfile'
 *       400:
 *         description: Invalid input or no fields provided
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 *       404:
 *         description: User not found
 */
router.patch(
  "/me",
  authMiddleware,
  validate(updateUserSchema),
  userController.updateProfile
);

// =====================================================
// DELETE CURRENT USER ACCOUNT
// =====================================================

/**
 * @swagger
 * /api/users/me:
 *   delete:
 *     summary: Delete current user account
 *     description: Delete the authenticated user's account.
 *     tags: [Users]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User account deleted successfully
 *       401:
 *         description: Unauthorized - Authentication token is missing or invalid
 *       404:
 *         description: User not found
 */
router.delete(
  "/me",
  authMiddleware,
  userController.deleteAccount
);

export default router;
