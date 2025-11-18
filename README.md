# Flux LoRA Image Generator

A beautiful Next.js application that generates AI images using the fal.ai Flux LoRA API. Create stunning images with customizable LoRA models, prompts, and safety options.

## Features

- 🎨 Generate high-quality images with AI
- 🔧 Add up to 2 LoRA models with adjustable scales
- 📐 Multiple image size options (Square, Portrait, Landscape)
- 🛡️ Optional safety checker toggle
- 🎯 Clean, modern UI with Tailwind CSS
- ⚡ Fast deployment on Vercel

## Prerequisites

Before you begin, you'll need:

1. **Node.js** installed (version 18 or higher recommended)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **A fal.ai API Key**
   - Sign up at [fal.ai](https://fal.ai/)
   - Get your API key from [fal.ai/dashboard/keys](https://fal.ai/dashboard/keys)

3. **A Vercel account** (for deployment)
   - Sign up at [vercel.com](https://vercel.com/)

## Step-by-Step Setup

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js framework
- React
- Tailwind CSS
- fal.ai SDK

### Step 2: Configure Environment Variables

1. Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp .env.local.example .env.local
```

2. Open `.env.local` and add your fal.ai API key:

```
FAL_KEY=your_actual_api_key_here
```

⚠️ **Important**: Never commit your `.env.local` file to version control. It's already in `.gitignore`.

### Step 3: Run the Development Server

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

You should see the Flux LoRA Generator interface! 🎉

### Step 4: Test the Application Locally

1. **Enter a prompt**: Describe the image you want (e.g., "A futuristic city at sunset")
2. **Add LoRAs** (optional): 
   - Click "+ Add LoRA" to add a LoRA model
   - Enter the path (e.g., `fal-ai/flux-lora`)
   - Adjust the scale slider (0.0 to 2.0)
3. **Choose image size**: Select from dropdown
4. **Safety checker**: Toggle on/off as needed
5. **Click "Generate Image"**: Wait for the image to generate
6. **Download**: Click the download button to save your image

## Deploying to Vercel

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/flux-lora-generator.git
   git push -u origin main
   ```

2. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository

3. **Configure Environment Variables**:
   - In the Vercel project settings, go to "Environment Variables"
   - Add `FAL_KEY` with your fal.ai API key
   - Select all environments (Production, Preview, Development)

4. **Deploy**:
   - Click "Deploy"
   - Wait for the deployment to complete
   - Your app will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts to:
   - Link to an existing project or create new
   - Configure project settings

4. **Add Environment Variables**:
   ```bash
   vercel env add FAL_KEY
   ```
   
   Enter your fal.ai API key when prompted.

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Usage Tips

### LoRA Models

LoRA (Low-Rank Adaptation) models allow you to customize the style of generated images. You can:

- **Use fal.ai LoRAs**: Simply enter the model name (e.g., `fal-ai/flux-lora`)
- **Use Hugging Face models**: Enter the full path (e.g., `username/model-name`)
- **Adjust scale**: 
  - Lower values (0.3-0.7): Subtle effect
  - Default (1.0): Standard effect
  - Higher values (1.3-2.0): Strong effect

### Image Sizes

- **Square (1024x1024)**: Standard square images
- **Square HD (2048x2048)**: High-resolution square images
- **Portrait 4:3 & 16:9**: Vertical orientations
- **Landscape 4:3 & 16:9**: Horizontal orientations

### Safety Checker

- ✅ **Enabled**: Filters potentially inappropriate content
- ❌ **Disabled**: Allows all content (use responsibly)

## Project Structure

```
flux-lora-generator/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts       # API endpoint for image generation
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main UI component
│   └── globals.css             # Global styles
├── public/                     # Static files
├── .env.local.example          # Environment variables template
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies and scripts
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## Troubleshooting

### "FAL_KEY is not configured" Error

- Make sure `.env.local` exists in the root directory
- Verify the key name is exactly `FAL_KEY`
- Restart the development server after adding the key

### Images Not Loading

- Check that `next.config.js` includes `fal.media` in image domains
- Verify your internet connection
- Check browser console for errors

### Deployment Issues

- Ensure environment variables are set in Vercel dashboard
- Check Vercel deployment logs for specific errors
- Verify your fal.ai API key is valid

## API Rate Limits

The fal.ai API has rate limits based on your plan:
- Free tier: Limited requests per day
- Check [fal.ai pricing](https://fal.ai/pricing) for details

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI API**: fal.ai Flux LoRA
- **Deployment**: Vercel
- **Package Manager**: npm

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

- **fal.ai Documentation**: [docs.fal.ai](https://fal.ai/docs)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)

---

Made with ❤️ using Next.js and fal.ai
