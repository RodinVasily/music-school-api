# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Music School API built with NestJS framework, using TypeScript. The project follows NestJS conventions with a modular architecture based on controllers, services, and modules.

## Development Commands

### Building and Running
- `npm run build` - Build the project for production
- `npm run start` - Start the application
- `npm run start:dev` - Start in watch mode (recommended for development)
- `npm run start:debug` - Start in debug mode with watch
- `npm run start:prod` - Run the production build

### Testing
- `npm run test` - Run unit tests
- `npm run test:watch` - Run unit tests in watch mode
- `npm run test:cov` - Run tests with coverage report
- `npm run test:e2e` - Run end-to-end tests
- `npm run test:debug` - Run tests in debug mode

### Code Quality
- `npm run lint` - Lint and auto-fix TypeScript files
- `npm run format` - Format code with Prettier

### Docker Commands

**IMPORTANT**: Before running Docker commands, copy `.env.example` to `.env` and configure your environment variables.

```bash
cp .env.example .env
```

**Development mode (with hot reload):**
- `docker-compose up -d` - Start all services (app + PostgreSQL) in detached mode

### Module Structure
Each feature module follows the pattern:
```
feature/
├── dto/                  # Data Transfer Objects
│   ├── create-feature.dto.ts
│   └── update-feature.dto.ts
├── entities/            # TypeORM entities
│   └── feature.entity.ts
├── feature.controller.ts
├── feature.service.ts
├── feature.module.ts
└── *.spec.ts           # Test files
```

### Modules

#### Student module

- **POST /student** - Create student with nested user object
- **GET /student** - Returns all students with their user data (relations loaded)
- **GET /student/:id** - Returns a single student by UUID with user data
- **GET /student/:id/teachers** - Returns all teachers enrolled with this student
- **GET /student/:id/lessons** - Returns all lessons for this student
- **PATCH /student/:id** - Update student (nested user updates supported)
- **DELETE /student/:id** - Delete student (cascade deletes user)

#### Teacher Module

- **POST /teacher** - Create teacher with nested user object + instrument, yearsOfExperience, intro
- **GET /teacher** - Get all teachers with user data
- **GET /teacher/:id** - Get single teacher by UUID
- **GET /teacher/:id/students** - Get all students enrolled with this teacher
- **GET /teacher/:id/lessons** - Get all lessons for this teacher (ordered by startTime)
- **PATCH /teacher/:id** - Update teacher (nested user updates supported)
- **DELETE /teacher/:id** - Delete teacher (cascade deletes user)

#### StudentToTeacher Module (Many-to-Many Relationship)

Manages the relationships between students and teachers:

- **POST /student-to-teacher** - Enroll a student with a teacher
- **GET /student-to-teacher** - Get all student-teacher relationships with full user data
- **DELETE /student-to-teacher/:id** - Remove a student-teacher relationship by relationship ID
- **DELETE /student-to-teacher/:teacherId/:studentId** - Remove a student-teacher relationship by teacher and student IDs

#### Lesson Module

Manages scheduled lessons between students and teachers:

- **POST /lesson** - Create a new lesson
- **GET /lesson** - Get all lessons (ordered by startTime ascending)
- **GET /lesson/:id** - Get a single lesson by UUID
- **POST /lesson/:id/approve** - Approve a lesson (changes status to "approved")
  - **Protected by TeacherOnlyGuard** - Requires `Teacher: true` header
  - Cannot approve a cancelled lesson (throws BadRequestException)
  - Throws ForbiddenException if teacher header is missing
- **POST /lesson/:id/cancel** - Cancel a lesson (changes status to "cancelled")
- **DELETE /lesson/:id** - Delete a lesson

#### Configuration
**Required environment variables** (see `.env.example`):
```env
# Security
PASSWORD_SALT=your-secret-salt-key-change-in-production

# CORS
WEB_URL=http://localhost:4200
```

**IMPORTANT**:
- Change PASSWORD_SALT in production to a strong, random string
- Set WEB_URL to your frontend application URL
- Never commit the actual `.env` file to version control

### Entry Point
- `src/main.ts` - Application bootstrap, creates NestJS application and starts HTTP server on port 3000 (or PORT env variable)
  - **CORS**: Enabled globally with origin from WEB_URL environment variable (credentials: true)
  - **Validation**: Global ValidationPipe for request validation
  - **Serialization**: Global ClassSerializerInterceptor for response transformation