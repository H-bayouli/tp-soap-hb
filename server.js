const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 8000;
// Implémentation des opérations du service
const calculatorService = {
    CalculatorService: {
        CalculatorPort: {
            // Opération Addition
            Add: function(args) {
                const result = parseFloat(args.a) + parseFloat(args.b);
                console.log(`Add: ${args.a} + ${args.b} = ${result}`);
                return { result: result };  
            },
            // Opération Soustraction
            Subtract: function(args) {
                const result = parseFloat(args.a) - parseFloat(args.b);
                console.log(`Subtract: ${args.a} - ${args.b} = ${result}`);
                return { result: result };
            },
            // Opération Multiplication
            Multiply: function(args) {
                const result = parseFloat(args.a) * parseFloat(args.b);
                console.log(`Multiply: ${args.a} * ${args.b} = ${result}`);
                return { result: result };
            },
            // Opération Division
            Divide: function(args) {
                if (parseFloat(args.b) === 0) {
                    throw {
                        Fault: {
                            Code: { Value: 'DIVIDE_BY_ZERO' },
                            Reason: { Text: 'Division par zéro impossible' }
                        }
                    };
                }
                const result = parseFloat(args.a) / parseFloat(args.b);
                console.log(`Divide: ${args.a} / ${args.b} = ${result}`);
                return { result: result };
            },
            //opération reste de la division
            Modulo: function(args) {
                if (parseFloat(args.b) === 0) {
                    throw {
                        Fault: {
                            Code: { Value: 'DIVIDE_BY_ZERO' },
                            Reason: { Text: 'Division par zéro impossible' }
                        }
                    };
                }
                const result = parseFloat(args.a) % parseFloat(args.b);
                console.log(`Modulo: ${args.a} % ${args.b} = ${result}`);
                return { result: result };
            },
            // Opération puissance
            Power: function(args) {
                const result = parseFloat(args.a) ** parseFloat(args.b);
                console.log(`Power: ${args.a} ^ ${args.b} = ${result}`);
                return { result: result };
            }
        }
    }
};

// Temperature Service
const temperatureService = {
    TemperatureService: {
        TemperaturePort: {

            CelsiusToFahrenheit(args) {
                const result = (args.value * 9/5) + 32;
                console.log(`C→F: ${args.value} = ${result}`);
                return { result };
            },

            FahrenheitToCelsius(args) {
                const result = (args.value - 32) * 5/9;
                console.log(`F→C: ${args.value} = ${result}`);
                return { result };
            },

            CelsiusToKelvin(args) {
                const result = args.value + 273.15;
                console.log(`C→K: ${args.value} = ${result}`);
                return { result };
            },

            KelvinToCelsius(args) {
                const result = args.value - 273.15;
                console.log(`K→C: ${args.value} = ${result}`);
                return { result };
            }

        }
    }
};

function isBinary(num){
    for (i=0;i<length(num);i++){
        if(num[i] !== "1" || num[i] !== "0"){
            return false;
        }
    }
    return true;
}

const dataService = {
    DataService: {
        DataPort: {
            DecimalToBinary(args) {
                const result = args.value.toString(2);
                console.log(`binary of ${args.value} is ${result}`)
                return {result};
            },

            BinaryToDecimal(args) {
                if(!isBinary(args.value.toString())){
                    throw {
                        Fault: {
                            Code: { Value: 'Non_Binary' },
                            Reason: { Text: 'value is not binary' }
                        }
                    };
                }
                const result = parseInt(args.value.toString(),2);
                console.log(`decimal of ${args.value} is ${result}`);
                return {result};
            }
        }
    }
}


// Lire le fichier WSDL
const wsdlPath = path.join(__dirname, 'calculator.wsdl');
const tempWsdl = fs.readFileSync(path.join(__dirname, 'temperature.wsdl'), 'utf8');
const dataWsdl = fs.readFileSync(path.join(__dirname, 'data.wsdl'), 'utf8');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

// Démarrer le serveur
app.listen(PORT, function() {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    // Créer le service SOAP
    const server = soap.listen(app, '/calculator', calculatorService, wsdl);
    console.log(`🚀 WSDL disponible sur http://localhost:${PORT}/calculator?wsdl`);
    
    // Log des requêtes entrantes (debug)
    soap.listen(app, '/temperature', temperatureService, tempWsdl);
    console.log(`🌡️ Temperature WSDL: http://localhost:${PORT}/temperature?wsdl`);

    soap.listen(app, '/data', dataService, dataWsdl);
    console.log(`data WSDL: http://localhost:${PORT}/data?wsdl`);
    
    server.log = function(type, data) {
        console.log(`[${type}]`, data);
    };
});