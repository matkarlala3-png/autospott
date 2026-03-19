const mongoose = require('mongoose');
require('dotenv').config();
const Feedback = require('./models/Feedback');

async function check() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const feedbacks = await Feedback.find();
        console.log('--- ALL FEEDBACKS IN DB ---');
        console.log(JSON.stringify(feedbacks, null, 2));
        console.log('---------------------------');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
check();
