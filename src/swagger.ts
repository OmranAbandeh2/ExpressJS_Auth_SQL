import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";
import { signupSchema, loginSchema } from "./schemas/userSchema";

const registry = new OpenAPIRegistry();

// Register your schema
registry.register("SignupRequest", signupSchema);
registry.register("SigninRequest", loginSchema);

// Register your route
registry.registerPath({
  method: "post",
  path: "/auth/signup",
  tags: ["Auth"],
  request: {
    body: {
      content: {
        "application/json": {
          schema: signupSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "User created successfully",
    },
    400: {
      description: "Invalid input",
    },
  },
});

// Register Signin route
registry.registerPath({
  method: "post",
  path: "/auth/signin",
  tags: ["Auth"],
  request: {
    body: {
      content: {
        "application/json": {
          schema: loginSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: "User signed in successfully",
    },
    400: {
      description: "Invalid input",
    },
    401: {
      description: "Invalid credentials",
    },
  },
});

const generator = new OpenApiGeneratorV3(registry.definitions);

export const swaggerDocument = generator.generateDocument({
  openapi: "3.0.0",
  info: {
    title: "My API Docs",
    version: "1.0.0",
  },
  servers: [{ url: "http://localhost:8000" }],
});
