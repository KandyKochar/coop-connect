import jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import config from '../config.js';

const client = jwksClient({
    jwksUri: `${config.kcUrl}/realms/${config.kcRealm}/protocol/openid-connect/certs`
});

function getKey(header, callback) {
    client.getSigningKey(header.kid, (err, key) => {
        if (err) return callback(err);
        const signingKey = key.getPublicKey();
        callback(null, signingKey);
    });
}

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];

        try {
            // Try Local Secret First
            const decoded = jwt.verify(token, config.jwtSecret);
            req.user = decoded; 
            return next();
        } catch (localError) {
            // Fallback to Keycloak RS256 Verification
            jwt.verify(token, getKey, { algorithms: ['RS256'] }, (err, decoded) => {
                if (err) return res.status(401).json({ message: "Invalid Token" });

                const kcRoles = decoded.realm_access?.roles || [];
                let role = 'STUDENT'; // Default role
                if (kcRoles.includes('ADMIN')) role = 'ADMIN';
                else if (kcRoles.includes('EMPLOYER')) role = 'EMPLOYER';

                // Attach the user to req but never call User.create()
                req.user = {
                    id: decoded.sub, 
                    name: decoded.preferred_username || decoded.name,
                    role: role,
                    isKeycloak: true
                };
                next();
            });
        }
    } else {
        return res.status(401).json({ message: "No token provided" });
    }
};

export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `User role '${req.user?.role}' is not authorized to access this route` 
            });
        }
        next();
    };
};