const app = require('./app');
const { port } = require('./config');

app.listen(port, () => {
  console.log('backend listening on', port);
});
