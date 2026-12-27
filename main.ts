import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name).map((value) => value^32*((value|32)-97>>>0<26)));
