import https from 'https';

const options = {
  hostname: 'fedskillstest.coalitiontechnologies.workers.dev',
  port: 443,
  path: '/',
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + Buffer.from('coalition:skills-test').toString('base64')
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const json = JSON.parse(data);
    const jessica = json.find(p => p.name === 'Jessica Taylor');
    console.log(JSON.stringify(jessica, null, 2));
  });
});

req.on('error', (error) => {
  console.error(error);
});

req.end();
