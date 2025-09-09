import { expect } from "chai";
import sinon from "sinon";
import adoptionsController from "../../controllers/adoptions.controller.js";
import { adoptionsService } from "../../services/index.js";

describe("Adoptions Controller - Unit Tests", () => {
  let req, res;

  beforeEach(() => {
    req = { params: {} };
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub().returnsThis(),
      send: sinon.stub().returnsThis()
    };
  });

  afterEach(() => sinon.restore());

  it("DELETE - ID inválido debe devolver 400", async () => {
    req.params.aid = "123invalid";
    await adoptionsController.deleteAdoption(req, res);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.firstCall.args[0]).to.have.property("error", "Invalid adoption ID");
  });

  it("DELETE - ID inexistente debe devolver 404", async () => {
    sinon.stub(adoptionsService, "delete").resolves(null);
    req.params.aid = "64f1dffdfdfdfdfdfdfdfdfd";
    await adoptionsController.deleteAdoption(req, res);
    expect(res.status.calledWith(404)).to.be.true;
    expect(res.json.firstCall.args[0]).to.have.property("error", "Adoption not found");
  });

  it("DELETE - eliminación correcta debe devolver 200", async () => {
    sinon.stub(adoptionsService, "delete").resolves({ _id: "64f1dffdfdfdfdfdfdfdfdfd" });
    req.params.aid = "64f1dffdfdfdfdfdfdfdfdfd";
    await adoptionsController.deleteAdoption(req, res);
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.firstCall.args[0]).to.have.property("status", "success");
  });
});
