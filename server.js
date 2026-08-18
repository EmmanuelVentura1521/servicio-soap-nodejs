const http = require('http');
const soap = require('soap');
const fs = require('fs');

// Base de datos simulada de clientes
const clientes = {
    "1": {
        Nombre: "Juan Pérez",
        Correo: "juan@gmail.com"
    },
    "2": {
        Nombre: "María López",
        Correo: "maria@gmail.com"
    },
    "3": {
        Nombre: "Carlos Hernández",
        Correo: "carlos@gmail.com"
    }
};

// Servicio SOAP
const servicio = {
    ClienteService: {
        ClientePort: {

            GetCliente: function(args) {

                const id = args.ClienteID;
                const cliente = clientes[id];

                if (cliente) {
                    return {
                        Nombre: cliente.Nombre,
                        Correo: cliente.Correo
                    };
                }

                return {
                    Nombre: "Cliente no encontrado",
                    Correo: ""
                };
            }

        }
    }
};

// Leer el archivo WSDL
const xml = fs.readFileSync('servicio.wsdl', 'utf8');

// Crear servidor HTTP
const server = http.createServer(function(request, response) {
    response.end("Servidor SOAP funcionando");
});

// Puerto del servidor
server.listen(8000, function() {

    soap.listen(server, '/soap', servicio, xml);

    console.log("Servidor SOAP funcionando");
    console.log("http://localhost:8000/soap?wsdl");

});