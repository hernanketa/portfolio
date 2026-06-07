// api-tests/tests/usuarios.test.js
const request = require("supertest")

const BASE_URL = "https://jsonplaceholder.typicode.com"

describe("API Usuarios — JSONPlaceholder", () => {

  // GET — obtener usuario existente
  it("debe retornar un usuario con status 200", async () => {
    // Arrange
    const userId = 1

    // Act
    const respuesta = await request(BASE_URL)
      .get(`/users/${userId}`)

    // Assert
    expect(respuesta.status).toBe(200)
    expect(respuesta.body.id).toBe(userId)
    expect(respuesta.body.name).toBeDefined()
    expect(respuesta.body.email).toBeDefined()
  })

  // GET — usuario que no existe
  it("debe retornar 404 para usuario inexistente", async () => {
    // Arrange
    const userId = 9999

    // Act
    const respuesta = await request(BASE_URL)
      .get(`/users/${userId}`)

    // Assert
    expect(respuesta.status).toBe(404)
  })

  // GET — lista de usuarios
 it("debe retornar una lista de usuarios", async () => {
  const respuesta = await request(BASE_URL).get("/users")

  // Verificamos estructura, no cantidad
  expect(respuesta.status).toBe(200)
  expect(Array.isArray(respuesta.body)).toBe(true)
  // Si hay usuarios, verificamos que tienen la estructura correcta
  if (respuesta.body.length > 0) {
    expect(respuesta.body[0].id).toBeDefined()
    expect(respuesta.body[0].name).toBeDefined()
    expect(respuesta.body[0].email).toBeDefined()
  }
})

  // POST — crear usuario
  it("debe crear un usuario y retornar 201", async () => {
    // Arrange
    const nuevoUsuario = {
      name: "QA Automation",
      username: "qa_auto",
      email: "qa@automation.com"
    }

    // Act
    const respuesta = await request(BASE_URL)
      .post("/users")
      .send(nuevoUsuario)
      .set("Content-Type", "application/json")

    // Assert
    expect(respuesta.status).toBe(201)
    expect(respuesta.body.name).toBe("QA Automation")
    expect(respuesta.body.id).toBeDefined()
  })

describe("API Usuarios — validación múltiple", () => {

  // Datos de prueba — cada objeto es un caso
  const usuariosValidos = [
    { id: 1, nombreEsperado: "Leanne Graham" },
    { id: 2, nombreEsperado: "Ervin Howell" },
    { id: 3, nombreEsperado: "Clementine Bauch" }
  ]

  // Un solo test que corre 3 veces con distintos datos
  usuariosValidos.forEach(({ id, nombreEsperado }) => {
    it(`debe retornar el usuario ${id} correctamente`, async () => {
      const respuesta = await request(BASE_URL).get(`/users/${id}`)

      expect(respuesta.status).toBe(200)
      expect(respuesta.body.id).toBe(id)
      expect(respuesta.body.name).toBe(nombreEsperado)
    })
  })

})

})