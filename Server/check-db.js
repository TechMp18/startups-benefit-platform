const mongoose = require('mongoose');

// The standard local URI
const MONGO_URI = 'mongodb://localhost:27017/startup_benefits';

console.log('⏳ Testing MongoDB Connection...');
console.log(`Target: ${MONGO_URI}`);

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('\n✅ SUCCESS: MongoDB is running and accepting connections!');
        console.log('You can now start your server with "npm run dev".');
        process.exit(0);
    })
    .catch(err => {
        console.log('\n❌ ERROR: Could not connect to MongoDB.');
        console.log('---------------------------------------------------');
        console.log('Possible causes:');
        console.log('1. MongoDB is not installed.');
        console.log('2. The "MongoDB Server" service is not running.');
        console.log('3. It is running on a different port (not 27017).');
        console.log('---------------------------------------------------');
        console.log('Technical Error:', err.message);
        process.exit(1);
    });
