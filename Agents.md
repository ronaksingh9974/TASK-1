# AGENT.md

## Project: Mini Social Media Platform

### Topic

Build a **mini social media web application** where users can create profiles, publish posts, interact through comments and likes, and follow other users.

The application should be simple, responsive, and easy to understand while demonstrating the core functionality of a social media platform.

---

## 1. Technology Stack

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* Fetch API for communicating with the backend

### Backend

* Node.js
* Express.js

### Database

Use a database to persist:

* Users
* Posts
* Comments
* Followers
* Likes

A relational database such as **SQLite/MySQL/PostgreSQL** can be used. For a simple local project, SQLite is preferred.

---

# 2. Core Features

## 2.1 User Profile

Users should be able to:

* Register an account
* Log in
* View their profile
* Edit their profile
* Upload/change profile picture
* Add a username
* Add a display name
* Add a short bio
* View their posts
* View follower count
* View following count

### Profile Example

```text
--------------------------------
| Profile Picture              |
|                              |
| John Doe                     |
| @johndoe                     |
| Web Developer                |
|                              |
| 12 Posts  | 150 Followers    |
|           | 80 Following     |
--------------------------------
```

---

# 3. Authentication

Implement basic authentication.

### Required functionality

* Register
* Login
* Logout
* Current logged-in user
* Protected API endpoints

Passwords must **never be stored as plain text**.

Use a password hashing library such as:

```text
bcrypt
```

For authentication, use either:

* Session-based authentication, or
* JWT authentication

JWT is preferred for this project.

---

# 4. Posts

Users should be able to create posts.

A post should support:

* Text content
* Optional image
* Author
* Creation date/time
* Like count
* Comment count

### Post Actions

Users should be able to:

* Create a post
* View posts
* Edit their own post
* Delete their own post
* Like/unlike a post
* Comment on a post

---

# 5. Comments

Users can comment on posts.

Each comment should contain:

* Comment ID
* Post ID
* User ID
* Comment text
* Creation timestamp

Users should be able to:

* Add comments
* View comments
* Delete their own comments

Example:

```text
John Doe
Having a great day!

❤️ 25 Likes    💬 4 Comments

--------------------------------

Sarah:
Looks great!

Mike:
Awesome!

You:
[ Write a comment... ] [Post]
```

---

# 6. Like System

Implement a like/unlike system.

Users should be able to:

* Like a post
* Unlike a post
* See the total number of likes
* See whether they have already liked a post

A user must not be able to like the same post multiple times.

Use a unique constraint such as:

```text
(user_id, post_id)
```

in the likes table.

---

# 7. Follow System

Users should be able to follow and unfollow other users.

Users should be able to:

* Follow another user
* Unfollow another user
* View follower count
* View following count
* View another user's profile

A user cannot follow themselves.

A user cannot follow the same person multiple times.

Use a unique constraint such as:

```text
(follower_id, following_id)
```

---

# 8. Feed

Create a home/feed page where users can see posts.

The feed should display:

* Author profile picture
* Author name
* Post content
* Post image if available
* Post creation time
* Like count
* Comment count
* Like button
* Comment button

Example:

```text
Home

------------------------------------
John Doe                         👤
2 hours ago

Hello everyone! Welcome to my app.

❤️ 24       💬 5

[ Like ] [ Comment ]
------------------------------------

Sarah Smith                     👤
5 hours ago

Working on something exciting!

❤️ 18       💬 3

[ Like ] [ Comment ]
------------------------------------
```

---

# 9. Pages

Create the following frontend pages/views.

## Login

```text
/login.html
```

Features:

* Email/username
* Password
* Login button
* Link to registration

---

## Register

```text
/register.html
```

Features:

* Username
* Email
* Password
* Confirm password
* Register button

---

## Home

```text
/index.html
```

Features:

* Navigation bar
* Create post form
* Feed
* Like buttons
* Comment functionality
* User profile link
* Logout

---

## Profile

```text
/profile.html
```

Features:

* Profile information
* Profile picture
* Bio
* Followers
* Following
* Follow/unfollow button
* User posts

---

# 10. Database Design

Use the following tables.

## Users

```sql
users
-----
id
username
email
password_hash
display_name
bio
profile_image
created_at
updated_at
```

Constraints:

```text
id              PRIMARY KEY
username        UNIQUE
email           UNIQUE
```

---

## Posts

```sql
posts
-----
id
user_id
content
image_url
created_at
updated_at
```

Relationship:

```text
posts.user_id -> users.id
```

---

## Comments

```sql
comments
--------
id
post_id
user_id
content
created_at
updated_at
```

Relationships:

```text
comments.post_id -> posts.id
comments.user_id -> users.id
```

---

## Likes

```sql
likes
-----
id
post_id
user_id
created_at
```

Constraint:

```text
UNIQUE(post_id, user_id)
```

This prevents duplicate likes.

---

## Followers

```sql
followers
---------
id
follower_id
following_id
created_at
```

Constraint:

```text
UNIQUE(follower_id, following_id)
```

Also ensure:

```text
follower_id != following_id
```

---

# 11. API Design

Build a REST API using Express.js.

## Authentication

### Register

```http
POST /api/auth/register
```

Request:

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Login

```http
POST /api/auth/login
```

Request:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Logout

```http
POST /api/auth/logout
```

---

### Current User

```http
GET /api/auth/me
```

---

# 12. User API

### Get User

```http
GET /api/users/:id
```

### Update Profile

```http
PUT /api/users/:id
```

Only the authenticated user can update their own profile.

### Get User Posts

```http
GET /api/users/:id/posts
```

---

# 13. Post API

### Create Post

```http
POST /api/posts
```

Request:

```json
{
  "content": "Hello world!"
}
```

---

### Get Feed

```http
GET /api/posts
```

---

### Get Single Post

```http
GET /api/posts/:id
```

---

### Update Post

```http
PUT /api/posts/:id
```

Only the post owner can update it.

---

### Delete Post

```http
DELETE /api/posts/:id
```

Only the post owner can delete it.

---

# 14. Like API

### Like Post

```http
POST /api/posts/:id/like
```

### Unlike Post

```http
DELETE /api/posts/:id/like
```

### Get Like Status

```http
GET /api/posts/:id/like
```

---

# 15. Comment API

### Get Comments

```http
GET /api/posts/:id/comments
```

### Create Comment

```http
POST /api/posts/:id/comments
```

Request:

```json
{
  "content": "Great post!"
}
```

### Delete Comment

```http
DELETE /api/comments/:id
```

Only the comment owner can delete it.

---

# 16. Follow API

### Follow User

```http
POST /api/users/:id/follow
```

### Unfollow User

```http
DELETE /api/users/:id/follow
```

### Get Followers

```http
GET /api/users/:id/followers
```

### Get Following

```http
GET /api/users/:id/following
```

### Follow Status

```http
GET /api/users/:id/follow-status
```

---

# 17. Recommended Project Structure

```text
social-media-app/
│
├── AGENT.md
├── package.json
├── .env
├── .gitignore
│
├── server/
│   ├── server.js
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   ├── Comment.js
│   │   ├── Like.js
│   │   └── Follower.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── users.routes.js
│   │   ├── posts.routes.js
│   │   ├── comments.routes.js
│   │   └── followers.routes.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── users.controller.js
│   │   ├── posts.controller.js
│   │   ├── comments.controller.js
│   │   └── followers.controller.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   │
│   └── database/
│       ├── schema.sql
│       └── seed.sql
│
└── public/
    ├── index.html
    ├── login.html
    ├── register.html
    ├── profile.html
    │
    ├── css/
    │   └── style.css
    │
    └── js/
        ├── api.js
        ├── auth.js
        ├── feed.js
        ├── profile.js
        └── posts.js
```

---

# 18. Frontend Requirements

Use **plain HTML, CSS, and JavaScript**.

Do not use React, Vue, Angular, or another frontend framework.

JavaScript should communicate with Express using:

```javascript
fetch()
```

Example:

```javascript
const response = await fetch('/api/posts');

const posts = await response.json();
```

---

# 19. UI Requirements

The UI should be:

* Clean
* Modern
* Responsive
* Mobile-friendly
* Easy to navigate

Include:

### Navigation

```text
[Logo]   Home   Profile   Search   Logout
```

### Post Card

Each post should have:

```text
Profile Image
Username
Time

Post Content

[Like] [Comment]

Likes: 10
Comments: 4
```

Buttons should provide visual feedback when clicked.

---

# 20. Security Requirements

The application should follow basic security practices.

### Passwords

Never store plain-text passwords.

Use:

```text
bcrypt
```

### Authentication

Protect endpoints that require a logged-in user.

### Authorization

Users can only:

* Edit their own profile
* Edit their own posts
* Delete their own posts
* Delete their own comments

### Input Validation

Validate:

* Username
* Email
* Password
* Post content
* Comment content

Reject empty or invalid input.

### SQL Injection

Use parameterized queries or a database ORM/query builder.

Never concatenate user input directly into SQL queries.

### Environment Variables

Keep secrets in `.env`.

Example:

```env
PORT=3000
JWT_SECRET=your_secret_here
DATABASE_URL=./database.sqlite
```

Never commit `.env` to Git.

---

# 21. Error Handling

API responses should use appropriate HTTP status codes.

Examples:

```text
200 OK
201 Created
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
500 Internal Server Error
```

Return consistent JSON responses.

Example:

```json
{
  "success": false,
  "message": "Post not found"
}
```

---

# 22. Development Requirements

Create a `package.json` with the required dependencies.

Recommended packages:

```text
express
bcrypt
jsonwebtoken
cors
dotenv
sqlite3
```

Use `nodemon` as a development dependency.

Example scripts:

```json
{
  "scripts": {
    "start": "node server/server.js",
    "dev": "nodemon server/server.js"
  }
}
```

---

# 23. Database Relationships

The application should follow these relationships:

```text
USER
 │
 ├── has many POSTS
 │       │
 │       ├── has many COMMENTS
 │       │
 │       └── has many LIKES
 │
 ├── follows many USERS
 │
 └── is followed by many USERS
```

---

# 24. Feed Behavior

The home feed should show posts in reverse chronological order.

Default:

```text
Newest posts first
```

Each post should include:

* Author information
* Content
* Image when available
* Like count
* Comment count
* Current user's like status

---

# 25. Follow Behavior

When a user follows another user:

```text
User A → follows → User B
```

The database should create:

```text
follower_id = A
following_id = B
```

When unfollowing, remove that relationship.

Do not allow:

```text
User A → follows → User A
```

---

# 26. Like Behavior

When the user clicks Like:

```text
POST /api/posts/:id/like
```

Create a record in `likes`.

When the user clicks Unlike:

```text
DELETE /api/posts/:id/like
```

Remove the record.

The UI should update the like count without requiring a full page refresh.

---

# 27. Comment Behavior

When a user submits a comment:

1. Validate the content.
2. Send it to the backend.
3. Save it to the database.
4. Return the new comment.
5. Add the comment to the UI.
6. Update the comment count.

Avoid unnecessary page reloads.

---

# 28. Code Quality

Follow these principles:

* Keep routes, controllers, models, and middleware separated.
* Use async/await where appropriate.
* Keep functions small and focused.
* Avoid duplicated code.
* Use meaningful variable and function names.
* Add comments only where they improve understanding.
* Keep frontend JavaScript modular.
* Do not put database queries directly inside frontend code.

---

# 29. Acceptance Criteria

The project is complete when all of the following work:

### Authentication

* [ ] User can register.
* [ ] User can log in.
* [ ] User can log out.
* [ ] Passwords are hashed.
* [ ] Protected API routes reject unauthenticated requests.

### Profiles

* [ ] User can view a profile.
* [ ] User can edit their profile.
* [ ] Profile shows post count.
* [ ] Profile shows follower count.
* [ ] Profile shows following count.

### Posts

* [ ] User can create posts.
* [ ] User can view posts.
* [ ] User can edit their own posts.
* [ ] User can delete their own posts.
* [ ] Posts display author information.

### Comments

* [ ] User can comment on posts.
* [ ] Comments appear under posts.
* [ ] User can delete their own comments.
* [ ] Comment counts update correctly.

### Likes

* [ ] User can like posts.
* [ ] User can unlike posts.
* [ ] Like counts are accurate.
* [ ] Duplicate likes are prevented.

### Following

* [ ] User can follow another user.
* [ ] User can unfollow another user.
* [ ] Duplicate follows are prevented.
* [ ] Users cannot follow themselves.
* [ ] Follower/following counts are accurate.

### UI

* [ ] Responsive layout.
* [ ] Mobile-friendly.
* [ ] Navigation works.
* [ ] Loading states are handled.
* [ ] API errors are displayed to users.
* [ ] No unnecessary page reloads for likes/comments/follows.

---

# 30. Agent Instructions

When implementing this project:

1. First create the project structure.
2. Initialize the Node.js project.
3. Install required dependencies.
4. Configure the Express server.
5. Configure the database.
6. Create database tables and relationships.
7. Implement authentication.
8. Implement user/profile APIs.
9. Implement post APIs.
10. Implement comment APIs.
11. Implement like APIs.
12. Implement follow APIs.
13. Build the frontend pages.
14. Connect frontend JavaScript to the REST API.
15. Add responsive styling.
16. Test every feature.
17. Fix API and UI errors.
18. Verify authorization rules.
19. Verify database constraints.
20. Ensure the application can be started with:

```bash
npm run dev
```

The final application should be a **fully functional mini social media platform**, not just a static UI mockup.

---

# 31. Definition of Done

The project should run locally using:

```bash
npm install
npm run dev
```

Then the application should be accessible through:

```text
http://localhost:3000
```

A new user should be able to:

```text
Register
   ↓
Login
   ↓
Create Profile
   ↓
Create Post
   ↓
Like Posts
   ↓
Comment on Posts
   ↓
Visit Other Profiles
   ↓
Follow Users
   ↓
View Feed
   ↓
Logout
```

All data must persist in the database.
