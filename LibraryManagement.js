// Gestión de una biblioteca con JSON y callbacks

// Simulamos el "archivo" como un texto JSON
let archivoJSON = JSON.stringify({
  libros: [
    { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'Realismo mágico', disponible: true },
    { titulo: '1984', autor: 'George Orwell', genero: 'Distopía', disponible: true }
  ]
});

// Simula leer el archivo JSON (tarda 1 segundo)
function leerDatos(callback) {
  setTimeout(() => {
    const datos = JSON.parse(archivoJSON);
    callback(datos);
  }, 1000);
}

// Simula escribir en el archivo JSON (tarda 1 segundo)
function escribirDatos(datos, callback) {
  setTimeout(() => {
    archivoJSON = JSON.stringify(datos, null, 2);
    callback();
  }, 1000);
}

// Muestra todos los libros
function mostrarLibros(callback) {
  leerDatos((datos) => {
    console.log('\n📚 Inventario de libros:');
    datos.libros.forEach((libro, index) => {
      const estado = libro.disponible ? 'Disponible' : 'Prestado';
      console.log(`${index + 1}. ${libro.titulo} - ${libro.autor} [${libro.genero}] (${estado})`);
    });
    if (callback) callback();
  });
}

// Agrega un libro nuevo
function agregarLibro(titulo, autor, genero, disponible, callback) {
  leerDatos((datos) => {
    const existe = datos.libros.some((libro) => libro.titulo === titulo);
    if (existe) {
      console.log(`⚠️  "${titulo}" ya está en la biblioteca.`);
      if (callback) callback();
      return;
    }

    datos.libros.push({ titulo, autor, genero, disponible });
    escribirDatos(datos, () => {
      console.log(`✅ Libro agregado: ${titulo}`);
      if (callback) callback();
    });
  });
}

// Cambia la disponibilidad (prestado / disponible)
function actualizarDisponibilidad(titulo, nuevoEstado, callback) {
  leerDatos((datos) => {
    const libro = datos.libros.find((l) => l.titulo === titulo);

    if (!libro) {
      console.log(`❌ No se encontró el libro "${titulo}".`);
      if (callback) callback();
      return;
    }

    libro.disponible = nuevoEstado;
    escribirDatos(datos, () => {
      console.log(`🔄 "${titulo}" ahora está ${nuevoEstado ? 'disponible' : 'prestado'}.`);
      if (callback) callback();
    });
  });
}

// Ejecutamos las acciones en orden usando callbacks
// (si no, se ejecutarían al mismo tiempo y los cambios se pisarían)
mostrarLibros(() => {
  agregarLibro('El principito', 'Antoine de Saint-Exupéry', 'Fábula', true, () => {
    actualizarDisponibilidad('1984', false, () => {
      agregarLibro('1984', 'George Orwell', 'Distopía', true, () => {
        actualizarDisponibilidad('Don Quijote', true, () => {
          mostrarLibros(() => {
            console.log('\nContenido final del "archivo" JSON:');
            console.log(archivoJSON);
          });
        });
      });
    });
  });
});
