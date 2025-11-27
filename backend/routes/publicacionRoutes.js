/**
 * @swagger
 * tags:
 *   name: publicaciones
 *   description: Gestion de publicaciones
 */

/**
 * @swagger
 * /api/publicaciones/addPublication:
 *   post:
 *     summary: Crear una publicacion
 *     tags: [Publicaciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               idUser: { type: integer }
 *               titulo: { type: string }
 *               contenido: { type: string }
 *               categoria: { type: string }
 *             required:
 *               - idUser
 *               - titulo
 *               - contenido
 *               - categoria
 *     responses:
 *       201:
 *         description: Publicacion creada con exito
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Publicacion creada con exito.
 *       400:
 *         description: Llenar todos los campos
 *       404:
 *         description: Usuario no existe
 *       500:
 *         description: Error del servidor 
 */

const express = require("express");
const publicacion = require("../controllers/publicacionController");
const router = express.Router();

router.post("/addPublication", publicacion.addPublication);

module.exports = router;