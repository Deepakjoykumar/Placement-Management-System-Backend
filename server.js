require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./src/routes/auth');
const companyRoutes = require('./src/routes/companies');
const studentRoutes = require('./src/routes/students');
const roundRoutes = require('./src/routes/rounds');
const registrationRoutes = require('./src/routes/registrations');

const app = express();
app.use(cors());
app.use(express.json({ limit: '8mb' }));

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/placement_db';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error', err);
    process.exit(1);
  });

app.get('/', (req, res) => res.send({ status: 'ok', message: 'Placement backend running' }));

// *** Mounted without v1 so your old Postman URLs will work ***
app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/rounds', roundRoutes);
app.use('/api/registrations', registrationRoutes);

// OPTIONAL: debug - list registered routes (temporary)
function listRoutes() {
  const routes = [];
  app._router.stack.forEach((layer) => {
    if (layer.route && layer.route.path) {
      const methods = Object.keys(layer.route.methods).join(',').toUpperCase();
      routes.push(`${methods} ${layer.route.path}`);
    } else if (layer.name === 'router' && layer.handle && layer.handle.stack) {
      layer.handle.stack.forEach((l) => {
        if (l.route && l.route.path) {
          const methods = Object.keys(l.route.methods).join(',').toUpperCase();
          // layer.regexp is the parent mount path; display a readable version
          const parent = (layer.regexp && layer.regexp.source) ? layer.regexp.source.replace('\\/?','').replace('(?=\\/|$)','') : '';
          routes.push(`${methods} ${parent} -> ${l.route.path}`);
        }
      });
    }
  });
  console.log('ROUTES:\n', routes.join('\n'));
}
listRoutes();


// basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error', message: err.message });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
