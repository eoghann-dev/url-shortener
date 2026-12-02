import { describe, expect, it } from "vitest"
import request from "supertest"
import app from "../app.js"

describe("auth routes", () => {
  it("rejects a request without a login session", async () => {
    const response = await request(app).get("/auth/me")

    expect(response.status).toBe(401)
    expect(response.body).toEqual({ authenticated: false })
  })

  it("keeps the session after login", async () => {
    const client = request.agent(app)

    const loginResponse = await client
      .post("/auth/login")
      .send({ username: "admin", password: "password" })

    expect(loginResponse.status).toBe(200)

    const sessionResponse = await client.get("/auth/me")

    expect(sessionResponse.status).toBe(200)
    expect(sessionResponse.body).toEqual({ authenticated: true })

    await client.post("/auth/logout")
  })

  it("rejects invalid credentials", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({ username: "wrong", password: "wrong" })

    expect(response.status).toBe(401)
  })
})