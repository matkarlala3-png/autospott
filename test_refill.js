const mongoose = require('mongoose');
require('dotenv').config();
const FastagUser = require('./models/FastagUser');

async function test() {
    await mongoose.connect(process.env.MONGO_URI);
    // Set balance low
    await FastagUser.updateOne({ fastagId: 'FT12345XYZ' }, { $set: { balance: 10 } });
    console.log('Balance set to 10. Triggering entry simulation...');
    
    // Call the API
    const res = await fetch('http://localhost:5000/api/fastag/simulate-entry', { method: 'POST' });
    const data = await res.json();
    console.log('API Response:', data);
    
    process.exit(0);
}
test();
