const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Users } = this.entities;

    this.on('login', async (req) => {
        const { username, password } = req.data;
        
        const user = await SELECT.one.from(Users).where({ username: username });

        if (!user) {
            return req.error(401, 'Mtumiaji hayupo');
        }

        if (user.password === password) {
            return {
                status: 'Login Successful',
                role: user.role,
                userId: user.username
            };
        } else {
            return req.error(401, 'Password siyo sahihi');
        }
    });
});