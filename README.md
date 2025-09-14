# LLM Cost Management Frontend

This project is a frontend application for managing LLM costs, built with Next.js. It aims to provide tools and interfaces for tracking, optimizing, and controlling expenditures related to large language model (LLM) usage. It provides functionalities for user management, authentication, and role-based access control.

## Features:

*   **User Management:** Create, read, update, and delete user records. Initially, this uses a local `user.json` file for data storage, replacing a MongoDB API.
*   **Authentication:** Secure user login and session management using NextAuth with credentials provider, also leveraging the `user.json` file for user validation.
*   **Role-Based Access Control (RBAC):**
    *   Defined roles (admin, manager, engineer, viewer) with specific permissions for different resources.
    *   UI for managing role permissions, featuring a `Collapse` component with "Select All" functionality for individual resources and a global "Select All Permissions" option.

## Environment Variables

To run this project, the following environment variable is needed:

*   `NEXTAUTH_SECRET`=""
