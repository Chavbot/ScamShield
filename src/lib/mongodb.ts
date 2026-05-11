import mongoose from 'mongoose';
import dns from 'dns';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache;
}

let cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Set Google DNS for SRV resolution
    try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch {}

    let uri = MONGODB_URI;

    // Resolve SRV records manually to use hostnames (not IPs) for SSL compatibility
    if (uri.startsWith('mongodb+srv://')) {
      const match = uri.match(/@([^/?]+)/);
      if (match) {
        try {
          const records = await new Promise<dns.SrvRecord[]>((resolve, reject) => {
            dns.resolveSrv(`_mongodb._tcp.${match[1]}`, (err, recs) => {
              if (err) reject(err); else resolve(recs);
            });
          });
          const seedList = records.map(r => `${r.name}:${r.port}`).join(',');
          // Build non-SRV URI with hostnames
          const parts = uri.split('://')[1];
          const atIdx = parts.indexOf('@');
          const slashIdx = parts.indexOf('/');
          const creds = parts.slice(0, atIdx);
          const dbAndQuery = parts.slice(slashIdx);
          uri = `mongodb://${creds}@${seedList}${dbAndQuery}&tls=true&authSource=admin`;
        } catch {}
      }
    }

    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 15000,
    };

    cached.promise = mongoose.connect(uri, opts).then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
