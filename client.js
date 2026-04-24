const soap = require('soap');
const WSDL_URL = 'http://localhost:8000/calculator?wsdl';
const URL = 'http://localhost:8000/temperature?wsdl';
const DATA_URL = 'http://localhost:8000/data?wsdl';
async function main() {
    try {
        // Créer le client SOAP
        const client = await soap.createClientAsync(WSDL_URL);
        console.log('✅ Client SOAP connecté !');
        console.log('🚀 Opérations disponibles:',
        Object.keys(client.CalculatorService.CalculatorPort));
        console.log('\n--- Tests des opérations ---\n');
        // Test Addition
        const addResult = await client.AddAsync({ a: 10, b: 5 });
        console.log(`Addition: 10 + 5 = ${addResult[0].result}`);
        // Test Soustraction
        const subResult = await client.SubtractAsync({ a: 10, b: 3 });
        console.log(`Soustraction: 10 - 3 = ${subResult[0].result}`);
        // Test Multiplication
        const mulResult = await client.MultiplyAsync({ a: 4, b: 7 });
        console.log(`Multiplication: 4 × 7 = ${mulResult[0].result}`);
        // Test Division
        const divResult = await client.DivideAsync({ a: 20, b: 4 });
        console.log(`Division: 20 ÷ 4 = ${divResult[0].result}`);
        // Test reste de division
        const modResult = await client.ModuloAsync({ a: 10, b:3 });
        console.log(`reste de la division: 10 % 3 = ${modResult[0].result}`);
        // la puissance
        const powResult = await client.PowerAsync({ a: 10, b:3 });
        console.log(`reste de la division: 10 ^ 3 = ${powResult[0].result}`);
        // Test Division par zéro (erreur)
        console.log('\n--- Test erreur: Division par zéro ---');
        try {
            await client.DivideAsync({ a: 10, b: 0 });
        } catch (error) {
            console.log('❌ Erreur capturée:',
            error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
        }
        console.log("\n");
        const client2 = await soap.createClientAsync(URL);
        
        console.log("✅ Temperature client ready\n");

        const f = await client2.CelsiusToFahrenheitAsync({ value: 25 });
        console.log("25°C → F =", f[0].result);

        const c = await client2.FahrenheitToCelsiusAsync({ value: 77 });
        console.log("77°F → C =", c[0].result);

        const k = await client2.CelsiusToKelvinAsync({ value: 25 });
        console.log("25°C → K =", k[0].result);

        const c2 = await client2.KelvinToCelsiusAsync({ value: 300 });
        console.log("300K → C =", c2[0].result);
        console.log("\n");
        const clinet3= await soap.createClientAsync(DATA_URL);

        const b= await clinet3.DecimalToBinaryAsync({ value: 12 });
        console.log("12 → binary =", b[0].result);
        const d = await clinet3.BinaryToDesimalAsync({ value: 101 });
        console.log("101 → decimal =", d[0].result);
    } catch (error) {
        console.error('Erreur de connexion:', error.message);
    }
}
main();