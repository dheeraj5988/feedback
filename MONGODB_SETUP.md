# MongoDB Setup Guide for Feedback Collector

## ✅ MongoDB is Already Installed

MongoDB is installed on your system at `/opt/homebrew/bin/mongod`.

## 🚀 Quick Start - Start MongoDB

### Option 1: Start MongoDB as a Service (Recommended)

If MongoDB was installed via Homebrew, you can start it as a service:

```bash
# Start MongoDB service
brew services start mongodb-community

# Or if you have mongodb-community@7.0 (or other version)
brew services start mongodb-community@7.0

# Check if it's running
brew services list | grep mongodb
```

### Option 2: Start MongoDB Manually

```bash
# Create data directory if it doesn't exist
mkdir -p ~/data/db

# Start MongoDB server
mongod --dbpath ~/data/db
```

Keep this terminal window open while MongoDB is running.

### Option 3: Use MongoDB Atlas (Cloud - No Local Installation Needed)

If you prefer a cloud solution:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a free cluster
4. Get your connection string
5. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback-collector
   ```

## 🔍 Verify MongoDB is Running

Open a new terminal and run:

```bash
# Check MongoDB version
mongosh --eval "db.version()"

# Or connect to MongoDB shell
mongosh
```

If you see version info or connect successfully, MongoDB is running!

## 📝 Configure Your Project

Your `backend/.env` file is already configured for local MongoDB:

```env
MONGODB_URI=mongodb://localhost:27017/feedback-collector
PORT=5002
```

This means:
- **Host**: localhost
- **Port**: 27017 (MongoDB default)
- **Database**: feedback-collector

## 🎯 Test the Connection

1. Start MongoDB (using one of the options above)
2. Start your backend server:
   ```bash
   cd backend
   npm start
   ```
3. You should see: `MongoDB Connected: ...`

## 🛑 Stop MongoDB

If running as a service:
```bash
brew services stop mongodb-community
```

If running manually:
- Press `Ctrl+C` in the terminal where MongoDB is running

## 📚 Common Issues

### Issue: "Port 27017 already in use"
**Solution**: Another MongoDB instance is running. Stop it first:
```bash
brew services stop mongodb-community
# Or find and kill the process
lsof -ti:27017 | xargs kill
```

### Issue: "Permission denied" for data directory
**Solution**: Create and set permissions:
```bash
mkdir -p ~/data/db
chmod 755 ~/data/db
```

### Issue: MongoDB not found after installation
**Solution**: Add MongoDB to your PATH or reinstall:
```bash
brew install mongodb-community
```

## 🔄 Alternative: Install MongoDB (if not installed)

If MongoDB wasn't actually installed, install it:

```bash
# Install MongoDB Community Edition
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community
```

## ✅ Next Steps

Once MongoDB is running:

1. ✅ MongoDB is running
2. ✅ Backend `.env` is configured
3. Start backend: `cd backend && npm start`
4. Start frontend: `cd frontend && npm start`
5. Test submitting feedback!
