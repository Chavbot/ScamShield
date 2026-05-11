// Fix DNS resolution for MongoDB Atlas on Windows
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  console.log('DNS fix applied: using Google DNS');
} catch (e) {
  console.log('DNS fix failed:', e.message);
}
