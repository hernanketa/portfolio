// foundation/tests/carrito.test.js

// ── Funciones a testear ──────────────────────────────
const calcularTotal = (precio, cantidad) => precio * cantidad

const verificarCheckout = (cantidadProductos) => {
  if (cantidadProductos > 0) {
    return { habilitado: true, mensaje: "Checkout disponible" }
  }
  return { habilitado: false, mensaje: "Agregá productos para continuar" }
}

// ── Tests ────────────────────────────────────────────
describe("Módulo de carrito — Sauce Demo", () => {

  // Concepto AAA en acción
  it("debe calcular el total con 1 producto", () => {
    // Arrange
    const precio = 29.99
    const cantidad = 1

    // Act
    const total = calcularTotal(precio, cantidad)

    // Assert
    expect(total).toBe(29.99)
  })

  it("debe calcular el total con 3 productos", () => {
    // Arrange
    const precio = 29.99
    const cantidad = 3

    // Act
    const total = calcularTotal(precio, cantidad)

    // Assert
    expect(total).toBeCloseTo(89.97)  // toBeCloseTo para decimales
  })

  it("debe habilitar checkout cuando hay productos", () => {
    // Arrange
    const cantidad = 2

    // Act
    const resultado = verificarCheckout(cantidad)

    // Assert
    expect(resultado.habilitado).toBe(true)
    expect(resultado.mensaje).toContain("disponible")
  })

  it("debe deshabilitar checkout cuando el carrito está vacío", () => {
    // Arrange
    const cantidad = 0

    // Act
    const resultado = verificarCheckout(cantidad)

    // Assert
    expect(resultado.habilitado).toBe(false)
    expect(resultado.mensaje).toContain("Agregá productos")
  })

})