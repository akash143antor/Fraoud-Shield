# FraudShield BD

Premium courier fraud checker for Bangladesh eCommerce.

## Deploy to Vercel (3 steps)

1. **Upload this folder to GitHub**
2. **Import in Vercel** → vercel.com/new
3. **Add Environment Variable** (optional for production):
   - Key: `FRAUDBD_API_KEY`
   - Value: your real API key from fraudbd.com
   - Without this, sandbox/demo data is used automatically

## Local test
Just open `public/index.html` in browser — note: API calls
need to be run via `vercel dev` locally for the /api/check route to work.

## Structure
```
fraudshield/
├── api/
│   └── check.js       ← Serverless proxy (calls FraudBD)
├── public/
│   └── index.html     ← Frontend
└── vercel.json        ← Routing config
```

## Couriers Supported
- Pathao, RedX, Steadfast, Paperfly
