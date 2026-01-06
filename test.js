const suma = require('./suma'); // IMPORTANTE

let passedTests = 0;
let failedTests = 0;
let totalTests = 4;
// TEST 1
console.log("Test 1: La funcion debe retornar null si algun parametro no es numerico");

let testResult1 = suma("2", 2);
if (testResult1 === null) {
    console.log("Test 1 passed");
    passedTests++;
} else {
    console.log("Test 1 failed");
    failedTests++;
}

// TEST 2
console.log("Test 2: La funcion debe retornar 0 si no recibe parametros");

let testResult2 = suma();
if (testResult2 === 0) {
    console.log("Test 2 passed");
    passedTests++;
} else {
    console.log("Test 2 failed");
    failedTests++;
}

// TEST 3
console.log("Test 3: La funcion debe retornar la suma correcta");

let testResult3 = suma(1, 2);
if (testResult3 === 3) {
    console.log("Test 3 passed");
    passedTests++;
} else {
    console.log("Test 3 failed");
    failedTests++;
}

// TEST 4
console.log("Test 4: La funcion debe sumar multiples valores");

let testResult4 = suma(1, 2, 3, 4, 5);
if (testResult4 === 15) {
    console.log("Test 4 passed");
    passedTests++;
} else {
    console.log("Test 4 failed");
    failedTests++;
}

// RESUMEN
console.log("---------------------------------------------------------");
console.log("Passed tests: " + passedTests);
console.log("Failed tests: " + failedTests);
console.log("Total tests: " + totalTests);