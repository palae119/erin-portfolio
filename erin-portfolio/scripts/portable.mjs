import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects} from '../lib/archive.mjs';
import {renderPage} from '../lib/views.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.join(root,'preview');
fs.mkdirSync(out,{recursive:true});
for(const name of ['art','interactions.js'])fs.cpSync(path.join(root,'public',name),path.join(out,name),{recursive:true});
fs.copyFileSync(path.join(root,'app/globals.css'),path.join(out,'style.css'));
fs.copyFileSync(path.join(root,'app/icon.svg'),path.join(out,'icon.svg'));
const pages=[['','Erin — Palae Thwe','Graphic design portfolio of Palae Thwe.'],['work','Work index','Explore packaging, identities, illustrations and posters.'],['about','About Erin','Biography, education and design experience.'],['contact','Contact Erin','Get in touch with Palae Thwe.'],...projects.map(p=>['projects/'+p.slug,p.title,p.subtitle])];
for(const [route,title,description] of pages){
  const base=route?'../'.repeat(route.split('/').length):'./';
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Portfolio</title><meta name="description" content="${description}"><link rel="icon" href="${base}icon.svg"><link rel="stylesheet" href="${base}style.css"><script defer src="${base}interactions.js"></script></head><body>${renderPage(route,base,true)}</body></html>`;
  const folder=path.join(out,route);
  fs.mkdirSync(folder,{recursive:true});
  fs.writeFileSync(path.join(folder,'index.html'),html);
}
console.log(pages.length+' pages generated.');
