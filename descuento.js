/*const aplicarDescuento = (monto) => {

    if (typeof monto !== "number") {
        return null;
    }

    if (monto > 300) {
        return monto - (monto * 0.10);
    }

    return monto;
};

module.exports = aplicarDescuento;

const DESCUENTO = 0.10;
const LIMITE = 300;*/

const aplicarDescuento = (monto) => {
  if (typeof monto !== 'number') return null;
  return monto > 300 ? monto * 0.9 : monto;
};

module.exports = aplicarDescuento;
