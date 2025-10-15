import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import adminRoutes from './routes/adminRoutes';
import tradeRoutes from './routes/tradeRoutes';
import userRoutes from './routes/userRoutes';
import supportRoutes from './routes/supportRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/blackrock', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/trade', tradeRoutes);
app.use('/api/user', userRoutes);
app.use('/api/support', supportRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});