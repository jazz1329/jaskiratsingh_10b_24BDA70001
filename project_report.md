# Project Report: Insight

## 1. Project Title
**Insight** – A Modern Full-Stack Content Sharing Platform

## 2. Introduction
Insight is a production-grade web application designed for creating and sharing community-driven content. It provides a seamless user experience for authors to publish their thoughts and for readers to discover new perspectives. The project emphasizes security, database resilience, and a clean, accessible user interface.

## 3. Problem Statement & Motivation
Many developers face "DNS SRV" resolution errors (e.g., `querySrv ECONNREFUSED`) when connecting to MongoDB Atlas from local environments or restricted networks. This project was motivated by the need to build a robust application that can bypass institutional or ISP-level DNS restrictions while maintaining a modern feature set.

## 4. Objectives
- **Stable Connectivity**: Implement a custom DNS resolution layer to ensure reliable database connections.
- **Secure Authentication**: Provide safe user registration and login using industry-standard JWT protocols.
- **Clean UI/UX**: Develop a minimal, focused interface using a modern design system.
- **Scalable Content**: Enable paginated content stream for high-volume post management.

## 5. Technical Stack
| Category | Technology |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Components** | Base UI + Shadcn |
| **Database** | MongoDB Atlas / Mongoose |
| **State Management** | Zustand |
| **Authentication** | JSON Web Tokens (JWT) via `jose` |

## 6. Key Features
- **User Authentication**: Secure signup and login with password hashing and session management.
- **Post Management**: Full CRUD capabilities for authorized users to share stories.
- **Dynamic Feed**: An interactive stream of community posts with server-side pagination.
- **Resilient DB Sync**: Automatic DNS overriding to Google Public DNS (`8.8.8.8`) to prevent connection dropouts.
- **Integrated Logging**: Server-side error capturing for rapid debugging and maintenance.

## 7. System Architecture
1. **Client Layer**: React-based components with Zustand for client-side state and Sonner for notifications.
2. **API Layer**: Next.js Route Handlers acting as a secure serverless backend.
3. **Data Layer**: MongoDB Atlas for persistent storage, interfaced through Mongoose models.
4. **Security Layer**: Middleware-based JWT verification to protect sensitive routes.

## 8. Implementation Highlights
One of the most significant technical achievements of this project is the **Network Resilience Module** found in `src/lib/db.ts`. By utilizing the `node:dns` module, the application forces the resolution of database hostnames through trusted servers, effectively eliminating the "500 Internal Server Error" often caused by local network DNS failures.

## 9. Conclusion
Insight demonstrates a successful integration of modern web technologies with a focus on solving real-world infrastructure challenges. It serves as a blueprint for resilient full-stack applications that require high availability and secure user interactions.
