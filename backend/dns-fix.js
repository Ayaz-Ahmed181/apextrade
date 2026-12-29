const dns = require("dns");

module.exports = async function configureMongoDns(uri) {
  if (!uri.startsWith("mongodb+srv://")) return;
  const record = "_mongodb._tcp." + new URL(uri).hostname;
  try {
    const resolver = new dns.promises.Resolver({ timeout: 2000, tries: 2 });
    await resolver.resolveSrv(record);
  } catch (error) {
    if (error.code !== "ECONNREFUSED") throw error;
    // Only change this Node process's resolver when the local DNS refuses SRV.
    const fallback = process.env.MONGO_DNS_SERVER ?? "8.8.8.8";
    if (!fallback) throw error;
    dns.setServers([fallback]);
    dns.promises.setServers([fallback]);
    console.warn("Local DNS refused MongoDB SRV lookup. Using fallback DNS.");
    return { family: 4, connectTimeoutMS: 5000 };
  }
};
