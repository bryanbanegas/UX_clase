const Publicacion = require("../models/publicacion");
const User = require("../models/user");

exports.addPublication = async (request, response) => {
    try{
        const { idUser, titulo, contenido, categoria } = request.body;
        if(!idUser || !titulo || !contenido || !categoria ){
            return response.status(400).json({ error: 'Llenar todos los campos' });
        }

        const user=await User.findByPk(idUser);
        if(!user){
            return response.status(404).json({ error: "Usuario no encontrado." });
        }

        const newPublicacion = await Publicacion.create({ idUser, titulo, contenido, categoria });

        response.status(201).json(newPublicacion);
    }catch(error){
        response.status(500).json({ message: "Problema con el servidor." });
    }
}