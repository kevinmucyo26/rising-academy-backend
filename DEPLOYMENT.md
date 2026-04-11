# Rising Basketball Academy - Vercel Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Build Frontend
```bash
cd client
npm run build
cd ..
```

### 3. Deploy to Vercel
```bash
vercel --prod
```

## 📋 Required Environment Variables in Vercel

### Backend Environment Variables:
- `DATABASE_URL` - PostgreSQL connection string
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT signing secret
- `NODE_ENV` - Set to "production"

### Frontend Environment Variables:
- `VITE_API_URL` - Backend API URL (Vercel will auto-set)

## 🔧 Database Setup for Production

### Option 1: Vercel Postgres (Recommended)
1. Go to Vercel Dashboard → Storage → Create Database
2. Choose Postgres
3. Copy connection string to DATABASE_URL

### Option 2: External Database
1. Use Railway, Supabase, or ElephantSQL
2. Get connection string
3. Add to Vercel environment variables

## 📁 Project Structure for Vercel

```
rising-academy/
├── server/
│   └── server.js          # Backend API
├── client/
│   ├── dist/              # Built frontend
│   └── package.json        # Frontend config
├── vercel.json            # Vercel configuration
└── package.json           # Root package.json
```

## 🎯 Deployment Commands

### First Time Deployment:
```bash
vercel login
vercel link
vercel --prod
```

### Subsequent Deployments:
```bash
vercel --prod
```

## 🌐 Live URL Structure

After deployment:
- Frontend: `https://rising-basketball-academy.vercel.app`
- API: `https://rising-basketball-academy.vercel.app/api`

## 🛠️ Troubleshooting

### Common Issues:
1. **Database Connection** - Check DATABASE_URL format
2. **CORS Errors** - Verify frontend URL in CORS config
3. **Build Failures** - Check Node.js version compatibility
4. **API Routes** - Ensure /api routes work in production

### Debug Mode:
```bash
vercel logs
```

## 📊 Monitoring

### Vercel Analytics:
- Visit Vercel Dashboard
- View usage, errors, performance
- Monitor API response times

## 🎉 Success!

Your Rising Basketball Academy will be live at:
`https://rising-basketball-academy.vercel.app`

## 💡 Pro Tips

1. **Custom Domain** - Add custom domain in Vercel settings
2. **SSL Certificate** - Auto-provided by Vercel
3. **Automatic Deployments** - Connect GitHub for CI/CD
4. **Environment Variables** - Keep secrets secure in Vercel

---

**Ready to deploy! 🚀**
