import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

app.get('/', (_req, res) => {
  res.json({ service: 'calculator', endpoints: ['/health', '/api/v1/add', '/api/v1/subtract', '/api/v1/multiply', '/api/v1/divide'] });
});

// Parse a query parameter into a finite number.
// Returns null if the value is missing, empty, repeated (array), or not numeric.
function parseOperand(v: unknown): number | null {
  if (typeof v !== 'string' || v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

app.get('/api/v1/add', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: a + b });
});

app.get('/api/v1/subtract', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: a - b });
});

app.get('/api/v1/multiply', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.json({ result: a * b });
});

app.get('/api/v1/divide', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  if (b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.json({ result: a / b });
});
