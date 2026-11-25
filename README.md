# mern-write-place

## Description
#### <p>mern-write-place is a MERN Stack application, implementing a blogging platform for publishing and exploring web-development content across HTML, CSS, JavaScript, React, Node.js, MongoDB, Git, and GitHub. In order for the middlewares/errorsMiddleware.js to operate with its stack trace, in the config.env file, NODE_ENV needs to be in lowercase, i.e, 'development' or 'production'.</p>

#### <p>Populate the database with users and posts. See "scripts" in package.json</p>

## Features
- Node.js
- Express.js
- MongoDB
- Nodemon
- Colors
- Dotenv
- Middlewares

### Create the config.env file in the backend / config directory
```env

# Useful Variables
PORT=5000
NODE_ENV='development'
BACKEND_URL='http://localhost'
FRONTEND_URL='http://localhost:5000'
API_ENV='/api/v1.0'
PAGINATION_LIMIT=
CURRENCY='USD'

# MongoDB Setup
MONGODB_URI=

# JSON Web Token
JWT_SECRET=
JWT_EXPIRES_TIME='604800000ms'
JWT_LIFETIME='3.1104e10ms'

# Cookie Token
COOKIE_EXPIRES_TIME=21d

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_KEY_NAME=
CLOUDINARY_URL=

# Mailtrap
MAILTRAP_TOKEN=
MAILTRAP_ENDPOINT=
MAILTRAP_RECIPIENT=
MAILTRAP_TESTBOX_ID=

MAILTRAP_NAME=
MAILTRAP_ACCOUNT_ID=

# Nodemailer
SMTP_HOST=
SMTP_PORT=
SMTP_EMAIL=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
SMTP_FROM_NAME=


```

### Start the app
```shell
npm install
```
or
```shell
yarn or yarn install
```
then
```shell
npm run server
```
or

```shell
yarn server
```

### Run production mode
```shell
npm run prod
```
or

```shell
yarn prod
```