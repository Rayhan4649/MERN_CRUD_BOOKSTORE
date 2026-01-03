# MongoDB Connection Troubleshooting

## Current Issue
Authentication failed with error: "bad auth : authentication failed"

## Possible Solutions

### 1. Verify MongoDB Atlas Credentials
The current connection string uses:
- Username: `rayhanctp_db_user`
- Password: `CocYDqTOIFkoy9Sb`

**Action Required:** Please verify in MongoDB Atlas that:
1. The database user exists
2. The password is correct
3. The user has read/write permissions to the database

### 2. Check Database User Permissions
In MongoDB Atlas:
1. Go to Database Access
2. Find user `rayhanctp_db_user`
3. Ensure it has "Atlas admin" or at least "Read and write to any database" role

### 3. Update Password (if needed)
If the password has changed or is incorrect:
1. Go to MongoDB Atlas → Database Access
2. Edit the user `rayhanctp_db_user`
3. Update the password
4. Copy the new connection string
5. Update the `.env` file with the new credentials

### 4. Whitelist IP Address
Ensure your current IP address is whitelisted:
1. Go to MongoDB Atlas → Network Access
2. Add your current IP or use `0.0.0.0/0` for testing (allow all IPs)

### 5. Alternative Connection String Format
If the above doesn't work, try this format in `.env`:

```env
MONGODB_URI=mongodb+srv://rayhanctp_db_user:CocYDqTOIFkoy9Sb@cluster0.8eimtlv.mongodb.net/bookstore?retryWrites=true&w=majority
```

## Testing Connection
Once credentials are verified, restart the server:
```bash
npm start
```

You should see:
```
Server is running on port 5000
MongoDB Connected: cluster0-shard-00-00.8eimtlv.mongodb.net
```
