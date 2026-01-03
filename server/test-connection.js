/**
 * MongoDB Connection Test
 * This script tests ONLY the MongoDB connection
 * Run this to verify your MongoDB Atlas credentials
 */

require('dotenv').config();
const mongoose = require('mongoose');

console.log('\n🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', process.env.MONGODB_URI.replace(/:[^:@]+@/, ':****@'));

mongoose
    .connect(process.env.MONGODB_URI)
    .then((conn) => {
        console.log('\n✅ SUCCESS! MongoDB Connected Successfully!');
        console.log(`📍 Host: ${conn.connection.host}`);
        console.log(`📁 Database: ${conn.connection.name}`);
        console.log('\n🎉 Your credentials are correct!\n');
        process.exit(0);
    })
    .catch((error) => {
        console.log('\n❌ FAILED! Could not connect to MongoDB');
        console.log(`\n📋 Error Details:`);
        console.log(`   Type: ${error.name}`);
        console.log(`   Message: ${error.message}`);

        if (error.message.includes('bad auth')) {
            console.log('\n💡 Solution:');
            console.log('   1. Go to MongoDB Atlas (https://cloud.mongodb.com/)');
            console.log('   2. Click "Database Access" in the left menu');
            console.log('   3. Find user "rayhanctp_db_user"');
            console.log('   4. Click "Edit" and verify/reset the password');
            console.log('   5. Update the password in the .env file');
            console.log('   6. Also check "Network Access" and add your IP or 0.0.0.0/0');
        }

        console.log('\n');
        process.exit(1);
    });
