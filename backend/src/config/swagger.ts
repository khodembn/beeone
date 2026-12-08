
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "BeeOne API",
      version: "1.0.0",
      description:
        "API documentation for BeeOne Beekeeping Management System",
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Development Server",
      },
    ],

    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },

  // Scan API documentation comments
  apis: ["./src/**/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
