# Adagn Project

## Overview

This Project contains  a full-stack application utilizing a powerful tech stack: NX workspace, NestJS, NextJS, and  Prisma. This combination offers a scalable, modern architecture suitable for complex applications.

## Features

- **NX Workspace**: Efficient monorepo management for sharing code and tools.
- **NestJS**: A versatile, progressive Node.js framework for building efficient and scalable server-side applications.
- **NextJS**: A React-based framework for building user-friendly and performant web applications.
- **Prisma**: Next-generation ORM for Node.js and TypeScript, simplifying database workflows.


## Getting Started

### Prerequisites

- Node.js (version 18)
- pnpm
- Docker

### Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/your-name/your-repo.git

   ```

2. **Install Dependencies**

   ```bash
   pnpm install
   ```

3. **Environment Configuration**

   Set up your `.env` file based on the provided `.env.example`.

4. **Startup the Stack**

   ```bash
   pnpm dev:docker:up
   ```

5. **Run Migrations**

   ```bash
   pnpm migrate:deploy
   ```

### Running the Application

- **Development Mode**

  ```bash
  pnpm dev:api
  # or
  pnpm dev:www
  ```

- **Production Build**

  ```bash
  pnpm build:api
  # or
  pnpm build:www
  ```

## Documentation

- [NX Workspace](https://nx.dev/)
- [NestJS Documentation](https://nestjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)

## Contributing

Contributions are welcome.
