const { auth } = require('../firebaseAdmin');

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log('Auth Header:', authHeader ? 'Present' : 'Missing');

        if (!authHeader) {
            console.log('No authorization header');
            return res.status(401).json({ error: 'Unauthorized - No token' });
        }

        const token = authHeader.split('Bearer ')[1];
        if (!token) {
            console.log('No Bearer token');
            return res.status(401).json({ error: 'Unauthorized - Invalid format' });
        }

        console.log('Token received, verifying...');
        const decodedToken = await auth.verifyIdToken(token);
        console.log('Token verified for user:', decodedToken.uid);

        req.user = decodedToken;
        next();
    } catch (error) {
        console.error('Auth error:', error.code, error.message);
        res.status(401).json({ error: 'Unauthorized - ' + error.message });
    }
};

module.exports = authenticate;