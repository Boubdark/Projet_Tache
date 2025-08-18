const jwt = require('jsonwebtoken');
const User = require('../models/User');

function sign(user) {
    return jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES || '7d',
    });
}

exports.register = async (req, res) => {
    const {email, name, password, role} = req.body;
    try {
        const exists = await User.findOne({email});
        if (exists) return res.status(409).json({message: 'Email déjà utilisé'});

        const user = await User.create({email, name, password, role});
        const token = sign(user);
        res.cookie("token", token, {
            httpOnly: true,       // inaccessible au JS côté client
            secure: process.env.NODE_ENV === "production", // HTTPS uniquement en prod
            sameSite: "strict",   // protection CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 jours
        });
        res.status(201).json({token, user: {id: user._id, email, name, role: user.role}});
    } catch (e) {
        console.error(e);
        res.status(500).json({message: 'Erreur serveur'});
    }
};

exports.login = async (req, res) => {
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email, active: true});
        if (!user) return res.status(401).json({message: 'Identifiants invalides'});

        const ok = await user.comparePassword(password);
        if (!ok) return res.status(401).json({message: 'Identifiants invalides'});

        const token = sign(user);
        res.cookie("token", token, {
            httpOnly: true,       // inaccessible au JS côté client
            secure: process.env.NODE_ENV === "production", // HTTPS uniquement en prod
            sameSite: "strict",   // protection CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 jours
        });
        res.json({token, user: {id: user._id, email: user.email, name: user.name, role: user.role}});
    } catch (e) {
        console.error(e);
        res.status(500).json({message: 'Erreur serveur'});
    }
};
