require("dotenv").config();

module.exports = {
  appName: process.env.APPNAME,
  appShortDesc: process.env.APPSHORTDESC,
  host: process.env.HOSTNAME || "localhost",
  port: process.env.PORT || 3000,
  dbPort: process.env.DBPORT,
  dbHost: process.env.DBHOST,
  dbName: process.env.DBNAME,
  sessionSecret: process.env.SESSION_SECRET,
};
