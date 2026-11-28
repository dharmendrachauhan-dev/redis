import {Worker} from 'bullmq';
import {connection} from './queue.js';

const worker = new Worker("emails", async (job) => {
    conole.log(`Processing job ${job.id} of type ${job.name} and ${job.data}`);
    (await new Promise((resolve) => setTimeout(resolve, 1500)),
      console.log("Email job completed", job.id, job.name, job.data));
    { connection }
})


worker.on("completed", (job) => {
    console.log(`Job has completed!,  ${job.id} , ${job.name} , ${job.data}`);
});


worker.on("failed", (job, err) => {
    console.log(`Job has failed!,  ${job.id} , ${job.name} , ${job.data}, ${err}`);
})