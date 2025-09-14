const indexR = require("./index");
const usersU = require("./users"); 
const usersT = require("./toys");


exports.routesInit = (app) => {
  app.use("/",indexR);
  app.use("/users",usersU);
  app.use("/toys",usersT);

}


