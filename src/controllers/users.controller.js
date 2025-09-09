import { usersService } from "../services/index.js";
import { createHash } from "../utils/hash.js";

const getAllUsers = async (req, res) => {
  try {
    const users = await usersService.getAll();
    res.status(200).send({ status: "success", payload: users });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const userId = req.params.uid;
    const user = await usersService.getBy({ _id: userId });
    if (!user) return res.status(404).send({ status: "error", error: "User not found" });
    res.status(200).send({ status: "success", payload: user });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).send({ status: "error", error: "Faltan campos obligatorios" });
    }
    const hashedPassword = createHash(password);
    const newUser = await usersService.create({ first_name, last_name, email, password: hashedPassword, role: role || "user" });
    res.status(201).send({ status: "success", payload: newUser });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const userId = req.params.uid;
    const updateBody = req.body;
    if (updateBody.password) updateBody.password = createHash(updateBody.password);
    const user = await usersService.getBy({ _id: userId });
    if (!user) return res.status(404).send({ status: "error", error: "User not found" });
    await usersService.update(userId, updateBody);
    res.status(200).send({ status: "success", message: "User updated" });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.uid;
    const user = await usersService.getBy({ _id: userId });
    if (!user) return res.status(404).send({ status: "error", error: "User not found" });
    await usersService.delete(userId);
    res.status(200).send({ status: "success", message: "User deleted" });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export default { getAllUsers, getUser, createUser, updateUser, deleteUser };
