//Angel Andres Mendoza Hurtado
//Matricula:367862
//Programacion para plataformas emergentes
//Practica: Creando un servidor TCP

const net = require('net');

const server = net.createServer((socket) => {
    console.log('cliente conectado');

    // Bienvenida
    socket.write('Bienvenido al servidor TCP!\n');

    // Mensajes
    socket.on('data', (data) => {
        console.log('Mensaje recibido del cliente: ' + data.toString());
        socket.write('Servidor recibio: ' + data);
    });

    // El cliente se desconceta
    socket.on('end', () => {
        console.log('Cliente desconectado');
    });

    // errores
    socket.on('error', (err) => {
        console.log('Error: ' + err.message);
    });
});

server.listen(3003, () => {
    console.log('Servidor TCP corriendo en el puerto 3003');
});
