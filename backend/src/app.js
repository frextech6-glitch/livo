const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { requestTrackingMiddleware, metricsEndpointMiddleware } = require('./middleware/metricsMiddleware');
const logger = require('./utils/logger');

// Load OpenAPI spec
const swaggerDocument = YAML.load(path.join(__dirname, '../docs/openapi.yaml'));

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Swagger API docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Livo API Documentation',
}));

app.use('/admin', express.static(path.join(__dirname, '../public/admin')));
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/index.html'));
});

// Request tracking middleware for metrics and logging
app.use(requestTrackingMiddleware);

// Metrics endpoint for Prometheus
app.get('/metrics', metricsEndpointMiddleware);

const { getApiRateLimiter } = require('./middleware/rateLimit');
const apiRateLimiter = getApiRateLimiter();
app.use(apiRateLimiter);

app.use('/', routes);

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = app;
