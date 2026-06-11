const redis = require('redis');

const client = redis.createClient({
    url: process.env.REDIS_URL
})

client.on("error",(error)=>{
    console.log("Redis Error:", error)
})

client.on("connect", ()=>{
    console.log("Redis Connected")
})

client.connect()

module.exports = client;