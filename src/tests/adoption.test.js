import chai from "chai";
import supertest from "supertest";
import app from "../app.js";
import { usersService, petsService, adoptionsService } from "../services/index.js";

const expect = chai.expect;
const request = supertest(app);

let testUsers = [];
let testPets = [];
let adoptionIds = [];

describe("Adoption Router", () => {

  before(async () => {
    await adoptionsService.deleteAll();
    await petsService.deleteAll();
    await usersService.deleteAll();

    for (let i = 0; i < 5; i++) {
      const user = await usersService.create({
        first_name: `Test${i}`,
        last_name: `User${i}`,
        email: `testuser_${i}_${Date.now()}@example.com`,
        password: "123456",
        role: "user",
        pets: []
      });
      testUsers.push(user);

      const pet = await petsService.create({
        name: `Firulais${i}`,
        specie: "Dog",
        image: "",
        birthDate: "2018-01-01",
        adopted: false
      });
      testPets.push(pet);
    }
  });

  it("GET /api/adoptions - Debe devolver todas las adopciones (vacío al inicio)", async () => {
    const res = await request.get("/api/adoptions");
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body.payload).to.be.an("array").that.is.empty;
  });

  it("POST /api/adoptions/:uid/:pid - Debe crear adopciones solo para 2 usuarios y mascotas", async () => {
    for (let i = 0; i < 2; i++) {
      const res = await request.post(`/api/adoptions/${testUsers[i]._id}/${testPets[i]._id}`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("status", "success");
      expect(res.body).to.have.property("message", "Pet adopted");

      const adoptions = await adoptionsService.getAll();
      adoptionIds.push(adoptions[i]?._id.toString());
      expect(adoptionIds[i]).to.be.a("string");
    }
  });

  it("GET /api/adoptions/:aid - Debe devolver adopciones por ID", async () => {
    for (let aid of adoptionIds) {
      const res = await request.get(`/api/adoptions/${aid}`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("status", "success");
      expect(res.body.payload).to.have.property("_id", aid);
    }
  });

  it("GET /api/adoptions/:aid con ID inválido debe dar error 400", async () => {
    const res = await request.get("/api/adoptions/invalid-id-123");
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("status", "error");
  });

  it("GET /api/adoptions/:aid con ID válido pero inexistente debe dar 404", async () => {
    const res = await request.get("/api/adoptions/64f1dffdfdfdfdfdfdfdfdfd");
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("status", "error");
  });

  it("POST /api/adoptions/:uid/:pid con pet ya adoptado debe dar error 400", async () => {
    const res = await request.post(`/api/adoptions/${testUsers[0]._id}/${testPets[0]._id}`);
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("status", "error");
    expect(res.body).to.have.property("error", "Pet is already adopted");
  });

  it("POST /api/adoptions con usuario inexistente debe dar 404", async () => {
    const res = await request.post(`/api/adoptions/64f1dffdfdfdfdfdfdfdfdfd/${testPets[0]._id}`);
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("status", "error");
  });

  it("POST /api/adoptions con mascota inexistente debe dar 404", async () => {
    const res = await request.post(`/api/adoptions/${testUsers[0]._id}/64f1dffdfdfdfdfdfdfdfdfd`);
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("status", "error");
  });

  it("DELETE /api/adoptions/:aid - Debe eliminar adopciones", async () => {
    for (let aid of adoptionIds) {
      const res = await request.delete(`/api/adoptions/${aid}`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("status", "success");
      expect(res.body.payload).to.have.property("_id", aid);

      const check = await request.get(`/api/adoptions/${aid}`);
      expect(check.status).to.equal(404);
    }
  });

  it("DELETE /api/adoptions/:aid con ID inexistente debe dar 404", async () => {
    const res = await request.delete("/api/adoptions/64f1dffdfdfdfdfdfdfdfdfd");
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("status", "error");
  });

  it("DELETE /api/adoptions/:aid con ID inválido debe dar 400", async () => {
    const res = await request.delete("/api/adoptions/invalid-id-123");
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("status", "error");
  });

});
