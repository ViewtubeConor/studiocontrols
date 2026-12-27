import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"];
const GROUPS = ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"];
const expected = {
  titanic:[92,6,12,80,1.4,2.1,3.9],
  macro:[76,5,8,66,1.2,2,3.25],
  supreme:[60,3,6,52,1,1.9,1.95],
  standard:[44,3,6,38,1,1.9,1.95],
  medium:[36,3,6,30,.8,1.9,1.95],
  compact:[28,2,4,24,.5,2,1.3],
  mini:[20,1.5,3,17.5,.4,1.6,.975],
  micro:[12,1,2,10,.4,1.5,.65],
};
const value = (css,tier,group) => {
  const match=css.match(new RegExp("--sc-"+tier+"-"+group+":\\s*([\\d.]+)"));
  assert.ok(match,"missing --sc-"+tier+"-"+group);
  return Number(match[1]);
};
test("all eight selectable tiers define complete root, element and nested token maps",async()=>{
 const css=await read("../tokens.css");
 for(const tier of TIERS){
  for(const group of GROUPS)value(css,tier,group);
  assert.ok(css.includes(':root[data-size="'+tier+'"]'),"root map "+tier);
  assert.ok(css.includes('[data-size="'+tier+'"]'),"element map "+tier);
  assert.ok(css.includes(':is(.sc-tier-scope,.sc-scope)[data-size="'+tier+'"]'),"nested map "+tier);
  assert.ok(css.includes("--sc-chevron-"+tier+":"),"chevron token "+tier);
 }
});
test("all eight heights increase in descending ladder order and stay on the 4px grid",async()=>{
 const css=await read("../tokens.css");
 assert.ok(css.includes("--sc-space: 4px"));
 let previous=Infinity;
 for(const tier of TIERS){
  const height=value(css,tier,"height");
  assert.equal(height%4,0,tier+" off 4px grid");
  assert.ok(height<previous,tier+" must be smaller than preceding tier");
  previous=height;
 }
});
test("each tier retains its complete geometry and 0.65 focus-to-stroke ratio",async()=>{
 const css=await read("../tokens.css");
 for(const [tier,values] of Object.entries(expected)){
  for(let i=0;i<GROUPS.length;i++)assert.equal(value(css,tier,GROUPS[i]),values[i],tier+" "+GROUPS[i]);
  assert.ok(Math.abs(value(css,tier,"focus")-value(css,tier,"stroke")*.65)<.001,tier+" focus ratio");
 }
});
test("the top global size selector exposes exactly the eight canonical tiers",async()=>{
 const html=await read("../index.html");
 const options=[...html.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(options.slice(0,8),TIERS);
});
