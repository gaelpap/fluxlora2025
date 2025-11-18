# Quick Start Guide

Get your Flux LoRA Generator running in 5 minutes!

## 1️⃣ Install Dependencies

```bash
npm install
```

## 2️⃣ Get Your API Key

1. Go to [fal.ai](https://fal.ai/)
2. Sign up or login
3. Navigate to [Dashboard → Keys](https://fal.ai/dashboard/keys)
4. Copy your API key

## 3️⃣ Create Environment File

Create a file named `.env.local` in the root directory:

```
FAL_KEY=paste_your_api_key_here
```

## 4️⃣ Run Development Server

```bash
npm run dev
```

## 5️⃣ Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Try It Out!

1. Enter a prompt like: "A serene lake at sunset with mountains"
2. (Optional) Add a LoRA model
3. Choose your image size
4. Click "Generate Image"
5. Wait for your AI-generated masterpiece!

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add `FAL_KEY` environment variable
5. Deploy!

See `DEPLOYMENT.md` for detailed deployment instructions.

## 📖 Need More Help?

- Full setup guide: See `README.md`
- Deployment guide: See `DEPLOYMENT.md`
- API documentation: [fal.ai/docs](https://fal.ai/docs)

