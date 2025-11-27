/**
 * @swagger
 * tags:
 *   name: usuarios
 *   description: Agregar Usuario
 */

/**
 * @swagger
 * /api/users/addUser:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               nombre: { type: string }
 *               correo: { type: string }
 *               password: { type: string }
 *               carrera: { type: string }
 *               foto: { type: string }
 *             required:
 *               - nombre
 *               - correo
 *               - password
 *               - carrera
 *               - foto
 *     responses:
 *       201:
 *         description: Usuario creado con éxito
 *         content:
 *           application.json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuario creado con exito.
 *       400:
 *         description: Usuario creado con éxito
 *       409:
 *         description: Conflicto, usuario con mismo email
 *       500:
*          description: Error del servidor
 */
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/getUsers", userController.getUsers);
router.post("/addUser", userController.addUser);

module.exports = router;