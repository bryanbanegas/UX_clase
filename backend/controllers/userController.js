const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.getUsers = async (request, response) => {
    try{
        const users = await User.findAll();
        response.status(200).json(users);
    }catch(error){
        response.status(500).json({error: error.message});
    }
}

exports.addUser = async( request, response) => {
    try{
        const { nombre, correo, password, carrera, foto }=request.body;
        if(!nombre || !correo || !password || !carrera || !foto){
            return response.status(400).json({ error: 'Llenar todos los campos' });
        }

        const existingUser = await User.findOne({ where: { correo } });
        if (existingUser) {
            return response.status(409).json({ error: 'El usuario ya existe' });
        }

        await User.create({ nombre, correo, password, carrera, foto });
        
        response.status(201).json({ message: "Usuario creado con exito." });
    }catch(error){
        response.status(500).json({error: error.message});
    }
}