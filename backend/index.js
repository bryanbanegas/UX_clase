const express = require("express");
const app = express();
var logger = require('morgan');
var path = require('path');
var cookieParser = require('cookie-parser');
const sequelize = require("./config/database");
const userRoute = require("./routes/userRoutes");
const publicacionRoute = require("./routes/publicacionRoutes");

var swaggerJsDoc = require('swagger-jsdoc');
var swaggerUI = require('swagger-ui-express');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use("/api/users", userRoute);
app.use("/api/publicaciones", publicacionRoute);


app.get("/", (req, res) => {
  res.send("La API esta corriendo.");
});

const options = {
  definition: {
    openapi:"3.0.3",
    info: {
      title: "Campus Conect Api Documentation",
      version: "0.1",
  } ,
  servers: [
    {
      url: "http://localhost:3000",
    }
  ],
  components: {
    schemas: {}
  }
},
  apis: ["./routes/*.js"] 
} 

const specs = swaggerJsDoc(options)
app.use("/api-docs",swaggerUI.serve,swaggerUI.setup(specs))

sequelize
  .authenticate()
  .then(() => {
    console.log("Conectado a la base de datos Postgre");
    return sequelize.sync({ alter: true });
  })

  .then(() => {
    console.log("Modelos vinculados");
  })
  .catch((err) => console.error("DB error:", err));
app.listen(3000, () => console.log("Listening to port 3000"));