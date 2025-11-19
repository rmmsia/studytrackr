# StudyTrackr

A web application that helps students track tasks, deadlines, and study sessions. Built with Node.js, Express, MongoDB, and EJS (**mostly to catch myself up on JS fundamentals and the MVC model for a university module.**)

## Features
- User authentication (register, login, logout)
- Task management (create, read, update, delete)
- Due date tracking
- Task status tracking (Incomplete, In Progress, Completed)
- User-specific task isolation
- Persistence with MongoDB

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Authentication**: bcrypt for password hashing
- **Session Management**: expression-session with connect-mongo
- **Frontend**: HTML, CSS, Bootstrap 5

## Project Structure

```
.
├── public
│   └── css
│       └── styles.css
├── src
│   ├── controllers
│   │   ├── aboutController.js
│   │   ├── dashboardController.js
│   │   └── homeController.js
│   ├── middleware
│   │   └── auth.js
│   ├── models
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes
│   │   ├── about.js
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   └── index.js
│   └── views
│       ├── partials
│       │   ├── footer.ejs
│       │   └── navbar.ejs
│       ├── about.ejs
│       ├── dashboard.ejs
│       ├── index.ejs
│       ├── login.ejs
│       ├── register.ejs
│       └── tasks.ejs
├── .env
├── .env.example
├── .gitignore
├── app.js
├── package-lock.json
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v22 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. **Clone the repository**

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Copy the example environment file and configure it:
```bash
cp .env.example .env
```

Then edit `.env` with your values.

4. **Start MongoDB**

Make sure MongoDB is running on your system:
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Windows
net start MongoDB
```

5. **Run the application**
```bash
node app.js
```

6. **Access the application**

Open your browser and navigate to `http://localhost:3000`