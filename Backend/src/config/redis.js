const {createClient} = require('redis')

const redisclient = createClient({
    username: 'default',
    password: process.env.REDIS_KEY,
    socket: {
        host: 'redis-17160.c301.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 17160
    }
});

module.exports = redisclient;