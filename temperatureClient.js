const soap = require('soap');

const URL = 'http://localhost:8000/temperature?wsdl';

async function main() {
    try {
        const client = await soap.createClientAsync(URL);

        console.log("✅ Temperature client ready\n");

        const f = await client.CelsiusToFahrenheitAsync({ value: 25 });
        console.log("25°C → F =", f[0].result);

        const c = await client.FahrenheitToCelsiusAsync({ value: 77 });
        console.log("77°F → C =", c[0].result);

        const k = await client.CelsiusToKelvinAsync({ value: 25 });
        console.log("25°C → K =", k[0].result);

        const c2 = await client.KelvinToCelsiusAsync({ value: 300 });
        console.log("300K → C =", c2[0].result);

    } catch (err) {
        console.error("❌ Error:", err.message);
    }
}

main();