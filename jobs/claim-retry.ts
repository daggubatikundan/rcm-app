import Inngest from 'inngest';

const inngest = new Inngest({ name: 'rcm-app' });

export async function run() {
    // Hook this to Inngest functions or Vercel Cron in production
    console.log('Running claim retry job (stub)');
}

if (require.main === module) run();
