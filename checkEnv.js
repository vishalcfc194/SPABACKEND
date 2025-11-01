console.log('MONGO_URI present:', !!process.env.MONGO_URI);
console.log('MONGO_URI (masked):', (process.env.MONGO_URI || '').slice(0,40) + '...'); 