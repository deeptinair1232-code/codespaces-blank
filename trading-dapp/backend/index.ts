import express from 'express';
import { setTradeRoutes } from './routes/tradeRoutes';
import { setAdminRoutes } from './routes/adminRoutes';
import { setSupportRoutes } from './routes/supportRoutes';
import { setArbitrageRoutes } from './routes/arbitrageRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setTradeRoutes(app);
setAdminRoutes(app);
setSupportRoutes(app);
setArbitrageRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});