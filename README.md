# DJLand - Modern Radio Content Management System

A modern, React-based radio content management system (CMS) built for campus and community radio stations. This is a complete redesign of the original DJLand application with a modern UI and enhanced functionality.

## 🎙️ What is DJLand?

DJLand is an open-source radio content management system (CMS) built for campus and community radio stations. It's a web-based application used to:

- **Manage music and shows** - Create, edit, and organize radio programs
- **Schedule radio programs** - Plan and publish weekly/monthly broadcast schedules
- **Archive broadcasts** - Upload and stream past shows or episodes
- **Track volunteer hours** - Log DJ/staff hours and participation
- **Generate reports** - Create compliance reports for regulatory bodies (like CRTC in Canada)
- **Create playsheets** - Build detailed episode playlists with timing and metadata

## 🚀 Features

### Core Functionality
- **Show Management** - Create, edit, and manage radio shows with detailed metadata
- **Music Database** - Comprehensive song tracking with artist, album, and category information
- **CRTC Compliance** - Canadian content tracking and reporting features
- **SOCAN Management** - Handle Canadian music licensing requirements
- **Playsheet Creation** - Build detailed episode playlists with timing controls
- **User Management** - Role-based access and permissions system

### Modern UI/UX
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Clean Interface** - Modern, professional design with intuitive navigation
- **Real-time Updates** - Live show status and controls
- **Interactive Components** - Dynamic forms and data tables
- **Professional Branding** - Purple/blue gradient theme with clean typography

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Build Tool**: Next.js built-in bundler

## 📁 Project Structure

```
djlandsandbox/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Login page
│   ├── main/              # Main show management page
│   ├── socan/             # SOCAN licensing page
│   ├── shows/edit/        # Show editing interface
│   ├── charts/            # Music charts and reporting
│   └── episodes/          # Episode and playsheet management
├── lib/                   # Utility functions
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── README.md             # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd djlandsandbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Pages Overview

### 1. Login Page (`/`)
- Modern authentication interface
- Radio-themed branding
- Contact information for support

### 2. Main Show Page (`/main`)
- Live show controls and timing
- Music playlist management
- Ads/PSAs tracking
- Episode details and statistics

### 3. SOCAN Management (`/socan`)
- Date range selection
- SOCAN period management
- Licensing compliance tracking

### 4. Show Editing (`/shows/edit`)
- Show information management
- Member and host assignments
- Genre categorization
- Image upload functionality

### 5. Charts (`/charts`)
- Music chart analysis
- Date range filtering
- Export functionality
- Statistics dashboard

### 6. Episodes (`/episodes`)
- **Playsheet Creation** - Build detailed episode playlists
- Episode metadata management
- Import/export functionality
- Real-time editing capabilities

## 🎯 Key Features Explained

### Playsheet System
The episodes page includes a comprehensive playsheet creation system that allows DJs to:

- **Add Items** - Music, ads, PSAs, and talk segments
- **Time Management** - Precise timing controls for each item
- **Metadata Tracking** - Artist, song, album, and duration information
- **Compliance Flags** - Canadian content, female content, new music, and hit tracking
- **Real-time Editing** - Inline editing of all playsheet items
- **Import/Export** - Save and load playsheet data

### CRTC Compliance
Built-in features for Canadian radio compliance:

- **Canadian Content Tracking** - Flag and track Canadian music
- **Female Content Tracking** - Monitor female artist representation
- **New Music Tracking** - Identify and track new releases
- **Hit Tracking** - Monitor popular music selections

### Modern UI Components
- **Responsive Tables** - Scrollable data tables with hover effects
- **Interactive Forms** - Real-time validation and feedback
- **Status Indicators** - Color-coded badges for different content types
- **Professional Navigation** - Clean header with intuitive menu structure

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS with custom DJLand branding colors:

```javascript
// tailwind.config.js
colors: {
  djland: {
    50: '#f0f4ff',
    100: '#e0e9ff',
    // ... custom color palette
  }
}
```

### TypeScript
Full TypeScript support with strict type checking and modern ES6+ features.

## 📊 Data Structure

The application uses TypeScript interfaces for type safety:

```typescript
interface PlaysheetItem {
  id: number
  time: string
  artist: string
  song: string
  album: string
  duration: string
  type: 'music' | 'ad' | 'psa' | 'talk'
  cancon: boolean
  femcon: boolean
  new: boolean
  hit: boolean
}
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=your-api-url
NEXT_PUBLIC_APP_NAME=DJLand
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: admin@djland.com
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

## 🔄 Migration from Legacy DJLand

This modern version maintains all functionality from the original DJLand while providing:

- **Modern Tech Stack** - React, TypeScript, Next.js
- **Enhanced UI/UX** - Professional, responsive design
- **Better Performance** - Optimized rendering and state management
- **Improved Accessibility** - WCAG compliant components
- **Mobile Support** - Full responsive design
- **Developer Experience** - TypeScript, hot reloading, modern tooling

---

**Built with ❤️ for the radio community** 