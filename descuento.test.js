/*const aplicarDescuento = require('./descuento');

describe('Función aplicarDescuento', () => {

    test('Debe aplicar 10% de descuento si el monto es mayor a 300', () => {
        expect(aplicarDescuento(400)).toBe(360);
    });

    test('No debe aplicar descuento si el monto es 300 o menor', () => {
        expect(aplicarDescuento(300)).toBe(300);
    });

    test('Debe retornar 0 si el monto es 0', () => {
        expect(aplicarDescuento(0)).toBe(0);
    });

    test('Debe retornar null si el valor no es numérico', () => {
        expect(aplicarDescuento("400")).toBeNull();
    });

});*/

const aplicarDescuento = require('./descuento');

describe('Ciclo TDD - aplicarDescuento', () => {

  test('aplica 10% de descuento si el monto es mayor a 300', () => {
    expect(aplicarDescuento(400)).toBe(360);
  });

  test('no aplica descuento si el monto es 300 o menor', () => {
    expect(aplicarDescuento(300)).toBe(300);
  });

  test('retorna null si el valor no es numerico', () => {
    expect(aplicarDescuento("400")).toBeNull();
  });

});


