import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CallGenZ API",
      version: "1.0.0",
      description: "API documentation for Todo App",
      contact: {
        name: "Rahul Kanojia",
      },
    },
    servers: [
      {
        url: "http://localhost:3000/api", // Base URL for requests
        description: "Local Development Server",
      },
    ],
    // Define security globally so you can use the "Authorize" button
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [], // Apply JWT security to all endpoints by default
      },
    ],
  },
  // POINT THIS TO YOUR ROUTE FILES
  // This glob pattern finds any file ending in .routes.js inside src/modules/
  apis: ["././modules/**/*.route.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
