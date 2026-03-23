require("dotenv").config();

const sequelize = require("./db");
const Usuario = require("./models/Usuario");
const Publicacion = require("./models/Publicacion");

// Definir relaciones
Usuario.hasMany(Publicacion);
Publicacion.belongsTo(Usuario);

// Función principal
async function main() {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos exitosa");

    await sequelize.sync();
    console.log("Base de datos sincronizada");

    const nuevoUsuario = await Usuario.create({
      nombre: "Carlos",
      email: "carlos@example.com",
    });

    console.log("Usuario creado:", nuevoUsuario.toJSON());

    // 2. Crear publicación asociada
    const nuevaPublicacion = await nuevoUsuario.createPublicacion({
      titulo: "Las Geometrías Sagradas",
      contenido:
        "Las geometrías sagradas son patrones geométricos que, a lo largo de la historia, distintas culturas han considerado “especiales” porque representarían el orden fundamental del universo, la naturaleza o incluso lo espiritual. No es que tengan poderes comprobados científicamente, pero sí combinan matemáticas, simbolismo y estética de una forma muy potente.",
    });

    console.log("Publicación creada:", nuevaPublicacion.toJSON());

    // 3. Obtener usuario con publicaciones (Eager Loading)
    const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
      include: Publicacion,
    });

    console.log("\n Usuario con publicaciones:");
    console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

    // 4. Obtener publicaciones desde instancia
    const publicaciones = await nuevoUsuario.getPublicacions();
    console.log("\n Publicaciones del usuario:");
    console.log(publicaciones.map((p) => p.toJSON()));
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await sequelize.close();
    console.log("Conexión cerrada");
  }
}

main();
