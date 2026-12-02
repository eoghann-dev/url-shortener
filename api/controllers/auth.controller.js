import { verifyCredentials } from "../services/auth.services.js";

export async function login(req, res, next) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: "Username and password are required" });
  }

  if (!(await verifyCredentials(username, password))) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  
  req.session.regenerate((error) => {
    if (error) return next(error);

    req.session.authenticated = true;

    req.session.save((error) => {
      if (error) return next(error);

      res.status(200).json({ message: "Login successful" });
    });
  });
}

export async function logout(req, res, next) {
  try {
    req.session.destroy((error) => {
        if (error) return next(error);
        res.status(200).json({ message: "Logout successful" });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getCurrentSession(req, res) {
  try {
    if (!req.session.authenticated) {
      return res.status(401).json({ "authenticated": false });
    }
    res.status(200).json({ "authenticated": true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
