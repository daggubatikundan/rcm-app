import Inngest from 'inngest';

const inngest = new Inngest({ name: 'rcm-app' });

export async function run() {
    console.log('Running payment posting job (stub)');
}

if (require.main === module) run();
