const suma = (...nums) => {

    // Caso 1: sin parámetros
    if (nums.length === 0) {
        return 0;
    }

    // Caso 2: validar que todos sean números
    for (let n of nums) {
        if (typeof n !== "number") {
            return null;
        }
    }

    // Caso 3 y 4: sumar todos los valores
    let total = 0;
    for (let n of nums) {
        total += n;
    }

    return total;
};

module.exports = suma;
