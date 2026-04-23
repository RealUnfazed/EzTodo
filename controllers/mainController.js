const config = require("../config");

module.exports = {
  getInformation: (req, res) => {
    if (!req.session.user) {
      res.render("todo-index", {
        appName: config.appName,
        appShortDesc: config.appShortDesc,
        loggedIn: false,
      });
    } else {
      res.render("todo-index", {
        appName: config.appName,
        appShortDesc: config.appShortDesc,
        username: req.session.user.username,
        email: req.session.user.email,
        loggedIn: true,
      });
    }
  },

  getProfile: (req, res) => {
    res.render("todo-profile", {
      appName: config.appName,
      appShortDesc: config.appShortDesc,
      username: req.session.user.username,
      email: req.session.user.email,
      joindate: req.session.user.joindate,
      loggedIn: true,
    });
  },
};
