import express from 'express';
import cors from 'cors';
import credentialRoutes from './routes/credentialRoutes';
import errorHandler from './middleware/errorHandler';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/credential', credentialRoutes);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Credential issuance service running on port ${port}`);
});
