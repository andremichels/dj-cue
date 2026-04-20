# DJ-Cue - Technical Specification

## Project Overview

**Name:** DJ-Cue (formerly DJoid)
**Description:** Music curator platform for DJs with library management, graph visualization, and smart sorting.
**Target Users:** DJs of all levels and genres who want analysis and visualization of their music library.

---

## Tech Stack

- **Frontend:** Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui
- **Visualization:** D3.js
- **Database:** SQLite (via Prisma)
- **API Integrations:** Spotify API, Apple Music API

---

## Data Model

### Track

```typescript
interface Track {
  id: string
  title: string
  artist: string
  album?: string
  bpm?: number           // from Spotify audio-features.tempo
  key?: string           // from Spotify audio-features.key (Camelot notation)
  keyNumeric?: number    // 0-11 = C to B
  mode?: 'major' | 'minor'
  energy?: number        // 0.0-1.0 from Spotify
  danceability?: number // 0.0-1.0
  valence?: number       // 0.0-1.0 (mood)
  loudness?: number      // dB
  acousticness?: number
  instrumentalness?: number
  speechiness?: number
  liveness?: number
  genre?: string
  duration?: number     // seconds
  coverUrl?: string
  previewUrl?: string  // 30s preview from Spotify/Apple
  spotifyId?: string   // optional link
  appleMusicId?: string // optional link
  filePath?: string    // local file reference

  createdAt: DateTime
  updatedAt: DateTime
}
```

### Playlist

```typescript
interface Playlist {
  id: string
  name: string
  description?: string
  isSmartPlaylist?: boolean // Magic Sort generated

  createdAt: DateTime
  updatedAt: DateTime
  tracks: TrackPlaylist[]
}
```

### TrackPlaylist (Join Table)

```typescript
interface TrackPlaylist {
  trackId: string
  playlistId: string
  position: number      // order in playlist
  addedAt: DateTime
}
```

### Connection (for Graph)

```typescript
interface Connection {
  id: string
  trackAId: string
  trackBId: string
  compatibilityScore: number // 0.0-1.0 calculated
  reason?: 'bpm' | 'key' | 'energy' | 'genre' // why compatible

  createdAt: DateTime
}
```

---

## API Integrations

### Spotify API

**Auth:** Client Credentials Flow (no user login needed for library analysis)

**Endpoints Used:**

| Endpoint | Returns |
|----------|---------|
| `GET /v1/search` | Track search results |
| `GET /v1/tracks/{id}` | Basic metadata |
| `GET /v1/audio-features/{id}` | BPM, Key, Energy, etc |

**Rate Limit (Free):**
- 10,000 requests/day
- Recommended: 1 request/second

**Data Available per Track:**

| Spotify Field | DJ-Cue Field |
|---------------|--------------|
| `tempo` | `bpm` |
| `key` (0-11) | `keyNumeric` → `key` (Camelot) |
| `mode` (0/1) | `mode` (minor/major) |
| `energy` | `energy` |
| `danceability` | `danceability` |
| `valence` | `valence` |
| `loudness` | `loudness` |
| `acousticness` | `acousticness` |
| `instrumentalness` | `instrumentalness` |
| `speechiness` | `speechiness` |
| `liveness` | `liveness` |

### Apple Music API (MusicKit)

**Auth:** OAuth 2.0 (Music User Token)

**Returns:** Basic metadata only (title, artist, album, duration, cover, ISRC)
**Limitation:** ❌ No BPM, Key, or Energy data.

### Serato CSV Import

**Format:** CSV with headers
**Expected Fields:** Title, Artist, Album, BPM, Key, Genre, Duration, Filename, Folder

**Sample:**
```csv
Title,Artist,Album,BPM,Key,Genre,Duration,Filename,Folder
Midnight City,M83,Hurdy Gurzy,125,Am,Synthwave,243,/music/m83-midnight-city.mp3,/Artists/M83
```

### Rekordbox XML Export

**Format:** XML (rekordbox export function)
**Location:** USB Export → Playlist/XML

---

## Features Specification

### 1. Music Library Management

**Import Methods:**
- Manual add (search Spotify)
- Bulk import from CSV (Serato, Rekordbox)
- Spotify playlist sync (OAuth)

**Fields Required for Track:**
- Title (required)
- Artist (required)
- Album (optional)
- BPM (optional, from Spotify)
- Key (optional, from Spotify)
- Energy (optional, from Spotify)

**Search & Filter:**
- By artist, title, album
- By BPM range (e.g., 120-130)
- By Key (Camelot wheel)
- By Energy range
- By Genre

### 2. The Graph (Visualization)

**Purpose:** Visualize connections between tracks to find transitions.

**Graph Structure:**
- Nodes = Tracks
- Edges = Compatibility connections
- Edge weight = compatibilityScore

**Compatibility Calculation:**
```
score = (bpmMatch * 0.4) + (keyMatch * 0.3) + (energyMatch * 0.2) + (genreMatch * 0.1)

bpmMatch = 1 - (|bpmA - bpmB| / 50)  // Within 50 BPM = good
keyMatch = Camelot wheel proximity     // Adjacent or same = good
energyMatch = 1 - |energyA - energyB|
genreMatch = same genre ? 1 : 0
```

**Visualization:**
- D3.js force-directed graph
- Nodes: Track covers or initials
- Edges: Colored by compatibility (green=high, yellow=medium, red=low)
- Interactions: Click node to see track info, drag to rearrange

### 3. Magic Sort

**Purpose:** Automatically organize a playlist by selected criteria.

**Sort Options:**
- By BPM (ascending/descending)
- By Key (Camelot progression)
- By Energy (gradient)
- By Duration
- Mixed/Adaptive (smooth transitions)

**Camelot Progression Algorithm:**
```
1. Start with track X
2. Find adjacent keys on wheel (+1, -1, same)
3. Sort by energy/danceability for flow
4. Return ordered playlist
```

### 4. Import/Export

**Formats Supported:**

| Format | Import | Export |
|--------|--------|--------|
| Spotify Playlist | ✅ | ✅ |
| Apple Music Playlist | ✅ | ✅ |
| Serato CSV | ✅ | ✅ |
| JSON | ✅ | ✅ |

---

## UI/UX Specification

### Pages

1. **Library** - Grid of tracks with filters
2. **Graph** - D3 visualization
3. **Playlist Editor** - Drag-drop reorder
4. **Settings** - API connections, preferences

### Components

- Track Card: Cover + Title + Artist + BPM + Key badge
- Filter Sidebar: BPM slider, Key selector, Energy slider
- Graph Canvas: Full-screen D3 canvas
- Playlist Tracks: Sortable list with drag handles

### Color Scheme

- Primary: #1a1a2e (dark blue)
- Accent: #e94560 (pink/red for energy)
- Background: #0f0f1a (dark)
- Text: #ffffff / #a0a0a0

### Key Display (Camelot)

| Numeric | Standard | Camelot |
|----------|----------|---------|
| 0 | C | 8B |
| 1 | C# / Db | 3B |
| 2 | D | 10B |
| 3 | D# / Eb | 5B |
| 4 | E | 12B |
| 5 | F | 7B |
| 6 | F# / Gb | 2B |
| 7 | G | 9B |
| 8 | G# / Ab | 4B |
| 9 | A | 11B |
| 10 | A# / Bb | 6B |
| 11 | B | 1B |

Mode: 1 = major (B), 0 = minor (m)

---

## API Endpoints Needed

### Backend (Next.js API Routes)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tracks` | List all tracks |
| POST | `/api/tracks` | Create track |
| GET | `/api/tracks/[id]` | Get track |
| PUT | `/api/tracks/[id]` | Update track |
| DELETE | `/api/tracks/[id]` | Delete track |
| POST | `/api/tracks/import` | Bulk import |
| GET | `/api/connections` | Get graph connections |
| POST | `/api/connections/calculate` | Calculate all connections |
| GET | `/api/playlists` | List playlists |
| POST | `/api/playlists` | Create playlist |
| GET | `/api/playlists/[id]` | Get playlist with tracks |
| PUT | `/api/playlists/[id]/reorder` | Reorder tracks |
| POST | `/api/playlists/[id]/magic-sort` | Auto-sort |
| GET | `/api/spotify/search` | Search Spotify |
| GET | `/api/spotify/audio-features` | Get audio features |
| POST | `/api/serato/import` | Import CSV |

---

## Getting Started

```bash
# Install
npm install

# Setup database
npx prisma db push

# Environment variables
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=

# Run
npm run dev
```

---

## References

- Spotify Web API: https://developer.spotify.com/documentation/web-api
- Spotify Audio Features: https://developer.spotify.com/documentation/web-api/reference/get-audio-features
- Camelon Wheel: https:// Mixed In Key theory
- Serato CSV Export: File → Export → To CSV
- Rekordbox XML: USB Export → XML format