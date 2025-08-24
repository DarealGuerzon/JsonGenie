# JSONGenie - App Idea Generator

A full-stack web application that helps you generate structured app ideas with JSON output and Product Requirements Documents (PRD). Built with Next.js, Node.js/Express, and MongoDB.

## Features

- **Multi-step Form**: Interactive 5-step wizard for app idea creation
- **App Basics**: Define app name, type, and target platforms
- **User Roles**: Configure user types and permissions
- **Features**: Select core app features and capabilities
- **Integrations**: Choose third-party services and technical requirements
- **Monetization**: Select revenue strategy
- **JSON Output**: Generate structured JSON configuration
- **PRD Generation**: Create Product Requirements Documents
- **Database Storage**: Save and retrieve app ideas
- **Modern UI**: Clean, responsive design with Tailwind CSS

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Rate Limiting** - API protection

## Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd JSONGenie
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/jsongenie?retryWrites=true&w=majority
   NODE_ENV=development
   ```

4. **Set up MongoDB Atlas**
   - Create a MongoDB Atlas account
   - Create a new cluster
   - Get your connection string
   - Replace the MONGODB_URI in your .env file

## Running the Application

### Development Mode
```bash
# Run both frontend and backend concurrently
npm run dev

# Or run them separately:
npm run server  # Backend on http://localhost:5000
npm run client  # Frontend on http://localhost:3000
```

### Production Mode
```bash
# Build the frontend
npm run build

# Start the production server
npm start
```

## API Endpoints

### App Ideas
- `GET /api/app-ideas` - Get all app ideas
- `GET /api/app-ideas/:id` - Get single app idea
- `POST /api/app-ideas` - Create new app idea
- `PUT /api/app-ideas/:id` - Update app idea
- `DELETE /api/app-ideas/:id` - Delete app idea

### Health Check
- `GET /api/health` - API health status

## Project Structure

```
JSONGenie/
├── backend/
│   ├── models/
│   │   └── AppIdea.js
│   ├── routes/
│   │   └── appIdeas.js
│   ├── server.js
│   ├── package.json
│   └── env.example
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ProgressBar.tsx
│   │   └── steps/
│   │       ├── AppBasics.tsx
│   │       ├── UserRoles.tsx
│   │       ├── Features.tsx
│   │       ├── Integrations.tsx
│   │       ├── Monetization.tsx
│   │       └── Results.tsx
│   ├── lib/
│   │   └── api.ts
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
├── package.json
└── README.md
```

## Usage

1. **Start the application** using `npm run dev`
2. **Open your browser** and navigate to `http://localhost:3000`
3. **Follow the 5-step process**:
   - App Basics: Define your app name, type, and platforms
   - User Roles: Configure user types and permissions
   - Features: Select core features and capabilities
   - Integrations: Choose third-party services
   - Monetization: Select revenue strategy
4. **Review your results** in JSON format or as a PRD
5. **Copy or download** your generated configuration

## Customization

### Adding New Features
1. Update the `featureCategories` object in `Features.tsx`
2. Add new options to the relevant arrays

### Adding New Integrations
1. Update the `thirdPartyServices` array in `Integrations.tsx`
2. Update the `technicalRequirements` array as needed

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `globals.css` for custom styles

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue in the GitHub repository.
