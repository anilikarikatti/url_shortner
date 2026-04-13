const express = require('express')
const cors = require('cors');
const pool = require('./db/config');
const app = express()
const port = 4000

const { connectRedis } = require('./utils');

connectRedis().catch((err) => {
  console.error('Failed to connect to Redis:', err);
  process.exit(1);
});

app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true })) 


const routes = require('./routes/index');
app.use('/api', routes)

app.use('/', routes)



// app.get('/', async(req, res) => {
// try {
//     let result = await pool.query('SELECT NOW()');
//     console.log(result.rows)
//   res.send('Hello World!')
// }
// catch (error) {
//   console.error('❌ Error occurred', error)
// }
// })

app.listen(port, () => {
  console.log(`app listening on port ${port}`)
})
