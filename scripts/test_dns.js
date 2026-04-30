import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);
console.log("Using DNS servers:", dns.getServers());
dns.resolveSrv('_mongodb._tcp.cluster0.ik6boik.mongodb.net', (err, addresses) => {
    if (err) {
        console.error("Error resolving:", err);
    } else {
        console.log("Addresses:", addresses);
    }
});
