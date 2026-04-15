import https from 'https';

https.get('https://documenter.gw.postman.com/api/collections/11861104/2sA35G42ve?segregateAuth=true&versionTag=latest', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const json = JSON.parse(data);
    console.log(JSON.stringify(json, null, 2));
  });
});
