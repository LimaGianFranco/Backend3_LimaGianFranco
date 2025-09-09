import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Users, Pets y Adoptions",
      version: "1.0.0",
      description: "Documentación completa de la API de Users, Pets y Adoptions",
    },
    servers: [{ url: "http://localhost:8080/api" }],
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: { type: "string" },
            first_name: { type: "string" },
            last_name: { type: "string" },
            email: { type: "string" },
            role: { type: "string" },
          },
        },
        Pet: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            specie: { type: "string" },
            birthDate: { type: "string", format: "date" },
            adopted: { type: "boolean" },
          },
        },
        Adoption: {
          type: "object",
          properties: {
            _id: { type: "string" },
            owner: { type: "string" },
            pet: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
  },
  apis: [
    "./src/routes/users.router.js",
    "./src/routes/adoption.router.js",
    "./src/routes/pets.router.js",
  ],
};

const swaggerSpec = swaggerJSDoc(options);

export const swaggerDocs = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("📄 Swagger disponible en: http://localhost:8080/api-docs");
};
