const request = require("supertest");
const app = require("./app");

describe("Express API", () => {
    test("GET / should return Hello Express!", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Hello Express!");
    });

    test("GET /api should return JSON", async () => {
        const response = await request(app).get("/api");

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({
            success: true,
            message: "API OK"
        });
    });

    test("Unknown route should return 404", async () => {
        const response = await request(app).get("/unknown");

        expect(response.statusCode).toBe(404);
    });
});