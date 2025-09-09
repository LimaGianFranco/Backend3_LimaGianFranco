import { Router } from 'express';
import PetsDAO from '../dao/Pets.dao.js';

const router = Router();
const petsDAO = new PetsDAO();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pet:
 *       type: object
 *       required:
 *         - name
 *         - specie
 *         - birthDate
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *           example: Firulais
 *         specie:
 *           type: string
 *           example: Dog
 *         birthDate:
 *           type: string
 *           example: 2018-01-01
 *         adopted:
 *           type: boolean
 *           example: false
 *         owner:
 *           type: string
 *           example: 64f1abc123def4567890abcd
 */

/**
 * @swagger
 * /pets:
 *   get:
 *     summary: Obtener todas las mascotas
 *     tags: [Pets]
 *     responses:
 *       200:
 *         description: Lista de mascotas
 *   post:
 *     summary: Crear una nueva mascota
 *     tags: [Pets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pet'
 *     responses:
 *       201:
 *         description: Mascota creada
 *       400:
 *         description: Datos incompletos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /pets/{pid}:
 *   put:
 *     summary: Actualizar una mascota por ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pet'
 *     responses:
 *       200:
 *         description: Mascota actualizada
 *       404:
 *         description: Mascota no encontrada
 *       500:
 *         description: Error interno del servidor
 *   delete:
 *     summary: Eliminar una mascota por ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mascota eliminada
 *       404:
 *         description: Mascota no encontrada
 *       500:
 *         description: Error interno del servidor
 */

router.get('/', async (req, res) => {
  try {
    const pets = await petsDAO.get();
    res.json({ status: 'success', payload: pets });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const pet = await petsDAO.save(req.body);
    res.status(201).json({ status: 'success', payload: pet });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.put('/:pid', async (req, res) => {
  try {
    const updated = await petsDAO.update(req.params.pid, req.body);
    res.json({ status: 'success', payload: updated });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.delete('/:pid', async (req, res) => {
  try {
    const deleted = await petsDAO.delete(req.params.pid);
    res.json({ status: 'success', payload: deleted });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
