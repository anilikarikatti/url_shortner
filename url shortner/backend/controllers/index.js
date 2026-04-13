
const { nanoid } = require('nanoid');
const { v4: uuidv4 } = require('uuid');
const pool = require('../db/config');
const { redisClient } = require('../utils');
const create = async (req, res) => {
    try {
        
        const { originalUrl } = req.body;   
        let id = uuidv4()
        let code = nanoid(8);
        let shorturl = code;

        // console.log("Coming to this api " , originalUrl , id , code , shorturl);
        

        const result = await pool.query('INSERT INTO urls (id, long_url , short_code , user_id ) VALUES ($1, $2, $3, $4) RETURNING *', [id,originalUrl, shorturl, '12345']);

        console.log(result.rows , "result here");
        
        res.status(201).json(result.rows[0]);       
        
    }                  
    catch (error) {
        console.error('❌ Error occurred', error);     
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


const getUrl = async (req, res) => {
    try {
        const time = new Date();
        console.log(time , "time here");
        const { id } = req.params;   
        
        const cachedData = await redisClient.get(id);
        if (cachedData) {
            console.log('Cache hit');
            return res.redirect(cachedData);
        }
        console.log("DB HIT", );
        
        // console.log(id , "id here");
        const result = await pool.query('SELECT long_url FROM urls WHERE short_code = $1', [id]); 
        
        // console.log(result , "result here");    
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'URL not found' });
        }   
        await redisClient.set(id, result.rows[0].long_url, { EX: 3600 }); // Cache for 1 hour
        res.redirect(result.rows[0].long_url);
        // res.status(200).json(result.rows[0]);
        
        
    }
    catch (error) {
        // console.error('❌ Error occurred', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = {
    create , 
    getUrl
}