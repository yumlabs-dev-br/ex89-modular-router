const express = require('express');
const app = express();
app.use(express.json());

// TODO: Importe e monte os routers modulares:
// app.use('/api/v1/users',    usersRouter)
// app.use('/api/v1/products', autenticar, productsRouter)

module.exports = app;
if (require.main === module) app.listen(3000, () => console.log('http://localhost:3000'));
