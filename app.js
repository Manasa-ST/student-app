const express = require('express');
const mongoose = require('mongoose');
const app = express();
mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/studentdb').then(() => console.log('MongoDB connected')).catch(console.error);
app.get('/', (req,res) => res.send(`<h1>Student Management System</h1><p>Welcome to the Student Management Application</p><p>MongoDB Status: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}</p>`));
app.listen(3000,'0.0.0.0', () => console.log('Application running on port 3000'));
