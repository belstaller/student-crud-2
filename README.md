# Student CRUD Migration

A full-stack TypeScript application for managing student data with CRUD operations and database migrations. Built with modern web technologies including React, Node.js, Express, PostgreSQL, and Prisma.

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **React Query** - Server state management and caching
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **TypeScript** - Type-safe server development
- **Prisma** - Modern database ORM and migration tool
- **PostgreSQL** - Relational database
- **Joi** - Data validation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **Rate Limiting** - API rate limiting

## Features

- ✅ **Complete CRUD Operations** - Create, Read, Update, Delete students
- ✅ **Advanced Search & Filtering** - Search by name/email, filter by status
- ✅ **Pagination** - Efficient data loading with pagination
- ✅ **Data Validation** - Client and server-side validation
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Type Safety** - Full TypeScript coverage
- ✅ **Database Migrations** - Prisma-powered schema management
- ✅ **Error Handling** - Comprehensive error handling and user feedback
- ✅ **Loading States** - User-friendly loading indicators
- ✅ **Statistics Dashboard** - Overview of student data

## Project Structure

```
├── src/
│   ├── client/           # React frontend
│   │   ├── src/
│   │   │   ├── components/   # Reusable UI components
│   │   │   ├── pages/        # Page components
│   │   │   ├── utils/        # Utility functions and API client
│   │   │   └── main.tsx      # Application entry point
│   │   ├── index.html        # HTML template
│   │   └── public/           # Static assets
│   ├── server/           # Express backend
│   │   ├── config/           # Database configuration
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Express middleware
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── validation/       # Request validation schemas
│   │   └── index.ts          # Server entry point
│   └── shared/           # Shared TypeScript types
│       └── types/            # Type definitions
├── prisma/               # Database schema and migrations
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Database seeding
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # This file
```

## Quick Start

### Prerequisites

- Node.js 18.x or higher
- PostgreSQL 12.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-crud-migration
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your database connection string:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/student_crud_db?schema=public"
   PORT=3001
   NODE_ENV=development
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ALLOWED_ORIGINS=http://localhost:5173
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Run database migrations
   npm run db:migrate
   
   # Seed the database with sample data
   npm run db:seed
   ```

### Development

1. **Start the development server**
   ```bash
   npm run dev
   ```
   
   This will start:
   - Frontend (React) at: http://localhost:5173
   - Backend (Express) at: http://localhost:3001

2. **Access the application**
   - Main application: http://localhost:5173
   - API endpoints: http://localhost:3001/api
   - Health check: http://localhost:3001/api/health

### Production Build

```bash
# Build both client and server
npm run build

# Start production server
npm start
```

## API Endpoints

### Students API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students with filtering and pagination |
| GET | `/api/students/stats` | Get student statistics |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

### Query Parameters (GET /api/students)

- `search` - Search by name or email
- `isActive` - Filter by active status (true/false)
- `sortBy` - Sort field (firstName, lastName, email, enrollmentDate)
- `sortOrder` - Sort order (asc, desc)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

## Database Schema

The application uses a single `Student` model with the following fields:

```typescript
model Student {
  id             String    @id @default(cuid())
  firstName      String    @db.VarChar(100)
  lastName       String    @db.VarChar(100)
  email          String    @unique @db.VarChar(255)
  phone          String?   @db.VarChar(20)
  dateOfBirth    DateTime? @db.Date
  address        String?   @db.Text
  enrollmentDate DateTime  @default(now())
  isActive       Boolean   @default(true)
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
}
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development servers (client + server) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run server:dev` | Start server in development mode |
| `npm run server:build` | Build server for production |
| `npm run client:dev` | Start client development server |
| `npm run client:build` | Build client for production |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:migrate:deploy` | Deploy migrations (production) |
| `npm run db:migrate:reset` | Reset database and apply all migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run type-check` | Run TypeScript type checking |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `PORT` | Server port | 3001 |
| `NODE_ENV` | Environment mode | development |
| `JWT_SECRET` | JWT secret key | Required in production |
| `ALLOWED_ORIGINS` | CORS allowed origins | http://localhost:5173 |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the API endpoints and examples above

---

**Happy coding! 🎓📚**