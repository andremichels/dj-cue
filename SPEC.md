# DJ Cue Stack - Specification

## Project Overview

**Project Name:** DJ Cue Stack (DJ Curator Platform)
**Description:** A web application for DJs to curate, organize, and manage their music sets with intelligent cues and transitions.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite (via Prisma)
- **Data Visualization:** D3.js
- **UI Components:** shadcn/ui

## Objectives

Build a modern platform for DJs to:
- Organize music library with metadata
- Create and manage cue points
- Plan set transitions
- Visualize energy flow and timing

## Features

### Core Features

1. **Music Library Management**
   - Import and organize tracks
   - Metadata editing (BPM, key, genre, energy)
   - Search and filter capabilities

2. **Cue Point System**
   - Add/edit cue points per track
   - Loop regions
   - Hot cues with color coding

3. **Set Builder**
   - Create ordered playlists
   - Drag-and-drop reordering
   - Transition suggestions

4. **Analytics Dashboard**
   - Energy level visualization
   - BPM/key compatibility check
   - Set duration estimation

5. **Import/Export**
   - Support for common DJ software formats
   - JSON export for backup

## Roadmap

Full roadmap available at:
https://drive.google.com/file/d/1SsuhjExDmlt21UbcGNy2ZSIa18i0onKr/view

## Project Structure

```
src/
├── app/           # Next.js App Router
├── components/   # UI components
├── lib/          # Utilities and helpers
├── types/        # TypeScript type definitions
prisma/
└── schema.prisma # Database schema
```

## Getting Started

```bash
# Install dependencies
npm install

# Setup database
npx prisma db push

# Run development server
npm run dev
```

## License

MIT