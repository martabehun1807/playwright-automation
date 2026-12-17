import { test, expect } from "@playwright/test";

let apiContext;
let createdCarId;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: process.env.BASE_URL,
    httpCredentials: {
      username: process.env.HTTP_USERNAME,
      password: process.env.HTTP_PASSWORD,
    },
    storageState: "playwright/.auth/user.json",
  });
});

test.afterEach(async () => {
  if (createdCarId !== undefined) {
    const response = await apiContext.delete(`/api/cars/${createdCarId}`);

    createdCarId = undefined;

    expect(response.ok()).toBeTruthy();
  }
});

test.afterAll(async () => {
  await apiContext.dispose();
});

test("Should create a car with valid data", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carBrandId: 1,
      carModelId: 1,
      mileage: 122,
    },
  });

  const body = await response.json();

  createdCarId = body.data?.id;

  expect(response.status()).toBe(201);

  expect(body.status).toBe("ok");

  expect(body.data).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      carBrandId: 1,
      carModelId: 1,
      mileage: 122,
    }),
  );
});

test("Should not create a car without carBrandId", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carModelId: 1,
      mileage: 122,
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.status).toBe("error");
});

test("Should not create a car with negative mileage", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carBrandId: 1,
      carModelId: 1,
      mileage: -1,
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.status).toBe("error");
});

test("Should not create a car with mileage above maximum", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carBrandId: 1,
      carModelId: 1,
      mileage: 1000000,
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.status).toBe("error");
});

test("Should not create a car with invalid mileage type", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carBrandId: 1,
      carModelId: 1,
      mileage: "invalid",
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.status).toBe("error");
});

test("Should not create a car with nonexistent carBrandId", async () => {
  const response = await apiContext.post("/api/cars", {
    data: {
      carBrandId: 999999,
      carModelId: 1,
      mileage: 122,
    },
  });

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body.status).toBe("error");
});

test("Should not create a car without authorization", async ({
  playwright,
}) => {
  const unauthorizedContext = await playwright.request.newContext({
    baseURL: process.env.BASE_URL,
    httpCredentials: {
      username: process.env.HTTP_USERNAME,
      password: process.env.HTTP_PASSWORD,
    },
  });

  try {
    const response = await unauthorizedContext.post("/api/cars", {
      data: {
        carBrandId: 1,
        carModelId: 1,
        mileage: 122,
      },
    });

    expect(response.status()).toBe(401);

    const body = await response.json();

    expect(body.status).toBe("error");
  } finally {
    await unauthorizedContext.dispose();
  }
});
