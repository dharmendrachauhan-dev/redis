import { Queue } from 'bullmq';


export const connection = {
    host: 'localhost',
    port: 6379,
};

// here you can create bunch of quesues for your jobs


export const emailQueue = new Queue('email', { connection });
