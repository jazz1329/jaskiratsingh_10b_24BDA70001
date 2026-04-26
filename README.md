# Insight

Insight is a full-stack, production-grade social discovery platform built with Next.js 15 and MongoDB. It provides a secure environment for users to publish and browse community content with a focus on high performance and network resilience.

## Technical Architecture

### Frontend
*   **Framework**: Next.js 15 (App Router)
*   **Rendering**: Server-Side Rendering (SSR) and Client-Side Rendering (CSR)
*   **Styling**: Tailwind CSS 4
*   **State Management**: Zustand (Client-side persistence)

### Backend
*   **API**: Next.js Route Handlers
*   **Database**: MongoDB Atlas
*   **ORM**: Mongoose
*   **Security**: JWT (JSON Web Tokens) for stateless authentication

## Core Features
1.  **Authentication System**: Secure registration and login using JWT session management.
2.  **Content Management**: Complete CRUD operations for post creation and discovery.
3.  **Advanced Pagination**: Efficient server-side data fetching for optimized performance.
4.  **Resilient Data Layer**: Custom DNS resolution handling for stable connectivity across restricted environments.

## Installation and Setup

### Prerequisites
*   Node.js 18.x or higher
*   pnpm or npm package manager
*   MongoDB Atlas cluster

### Local Development
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Configure environment variables in `.env.local`:
   ```env
   MONGO_URI=mongodb://<user>:<pass>@<cluster-address>
   JWT_SECRET=<your-secret-key>
   ```
4. Run the development server:
   ```bash
   pnpm dev
   ```

## Environment Variables
The following environment variables must be configured for the application to function correctly:
*   `MONGO_URI`: The connection string for your MongoDB database.
*   `JWT_SECRET`: A high-entropy string used to sign session tokens.

## Deployment on Vercel
1. Upload your code to a GitHub repository.
2. Import the project into the Vercel dashboard.
3. Add `MONGO_URI` and `JWT_SECRET` to the environment variables section in Vercel settings.
4. Deploy.

Note: In production (Vercel), the application automatically utilizes native DNS resolution. In local development, a custom DNS override is provided to resolve SRV records on restricted networks.
