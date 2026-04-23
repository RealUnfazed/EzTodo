const config = require("../config");
const User = require("../models/User");
const bcryptor = require("./bcryptController");

function checkPasswordStrength(password) {
  const minLength = 8;

  if (!password) {
    return { isValid: false, message: "Password cannot be empty." };
  }

  if (password.length < minLength) {
    return {
      isValid: false,
      message: `Password must be at least ${minLength} characters.`,
    };
  }

  if (!/[A-Z]/.test(password)) {
    return {
      isValid: false,
      message: "Password must contain at least one uppercase letter.",
    };
  }

  if (!/[a-z]/.test(password)) {
    return {
      isValid: false,
      message: "Password must contain at least one lowercase letter.",
    };
  }

  if (!/[0-9]/.test(password)) {
    return {
      isValid: false,
      message: "Password must contain at least one number.",
    };
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      isValid: false,
      message:
        "Password must contain at least one special character (e.g., ., -, etc.).",
    };
  }

  return { isValid: true, message: "Password is strong." };
}

function validateUsername(username) {
  const minLen = 4;
  const maxLen = 20;

  const bannedWords = [
    "admin",
    "root",
    "system",
    "api",
    "login",
    "register",
    "support",
    "sales",
    "info",
    "contact",
    "blog",
    "shop",
  ];

  if (!username) {
    return { isValid: false, message: "Username cannot be empty." };
  }

  if (username.length < minLen || username.length > maxLen) {
    return {
      isValid: false,
      message: `Username must be between ${minLen} and ${maxLen} characters.`,
    };
  }

  const validCharsRegex = /^[a-zA-Z0-9_]+$/;
  if (!validCharsRegex.test(username)) {
    return {
      isValid: false,
      message:
        "Username can only contain English letters, numbers, and underscores (_).",
    };
  }

  if (username.startsWith("_") || username.endsWith("_")) {
    return {
      isValid: false,
      message: "Username cannot start or end with an underscore.",
    };
  }

  if (bannedWords.includes(username.toLowerCase())) {
    return {
      isValid: false,
      message: "This username is not allowed. Please choose another.",
    };
  }

  return { isValid: true, message: "Username is valid." };
}

function validateEmail(email) {
  if (!email) {
    return { isValid: false, message: "Email cannot be empty." };
  }

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: "Invalid email format." };
  }

  return { isValid: true, message: "Email is valid." };
}

module.exports = {
  register: async (req, res) => {
    var { username, password, email } = req.body;
    console.log(username);
    var userCheck = validateUsername(username);
    if (!userCheck.isValid) {
      return res.send(userCheck.message);
    }
    var passCheck = checkPasswordStrength(password);
    if (!passCheck.isValid) {
      return res.send(passCheck.message);
    }
    var emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      return res.send(emailCheck.message);
    }
    var isUserExist = await User.findOne({ username });
    var isEmailExist = await User.findOne({ email });
    if (isUserExist || isEmailExist) {
      res.send("An account with these details already exists!");
    } else {
      var hashedPassword = await bcryptor.hashIt(password);
      console.log(hashedPassword);
      var user = new User({ username, password: hashedPassword, email });
      await user.save();
      res.redirect("/auth?success=1");
    }
  },
  login: async (req, res) => {
    var { username, password } = req.body;
    var isUser = await User.findOne({ username });
    if (!isUser || !(await isUser.comparePassword(password))) {
      res.send(
        "Username or password is wrong. I'm not telling you which one, don't get cheeky!"
      );
    } else {
      req.session.user = {
        uid: isUser._id,
        username,
        email: isUser.email,
        joindate: isUser.joined_at,
      };
      res.redirect("../");
    }
  },
  logout: (req, res) => {
    req.session.destroy((err) => {
      res.redirect("../");
    });
  },
  auth: (req, res) => {
    res.render("todo-auth", {
      appName: config.appName,
      appShortDesc: config.appShortDesc,
      req: req,
    });
  },
};
