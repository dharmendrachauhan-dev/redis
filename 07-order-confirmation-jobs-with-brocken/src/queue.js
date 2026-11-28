import { Queue } from 'bullmq';


const connection = {
    host: 'localhost',
    port: 6379,
};

// here you can create bunch of quesues for your jobs


const emailQueue = new Queue('email', { connection });

module.exports = {
    emailQueue,
    connection,
};
