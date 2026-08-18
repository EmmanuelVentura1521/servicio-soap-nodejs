const soap = require('soap');

const url = 'http://localhost:8000/soap?wsdl';

const argumentos = {
    ClienteID: '2'
};

soap.createClient(url, function(error, client) {

    if (error) {
        console.error('Error al crear el cliente SOAP:', error);
        return;
    }

    client.GetCliente(argumentos, function(error, resultado) {

        if (error) {
            console.error('Error al consultar el cliente:', error);
            return;
        }

        console.log('Respuesta del servicio SOAP:');
        console.log('Nombre:', resultado.Nombre);
        console.log('Correo:', resultado.Correo);
    });
});