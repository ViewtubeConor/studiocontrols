import test from "node:test";
import assert from "node:assert/strict";
import {rankLocations,locationDataset} from "../location-input.js";

test("prefix matches sort ahead of word-start and substring matches",()=>{
 const results=rankLocations("new",locationDataset,18).map(x=>x.name);
 assert.deepEqual(results.slice(0,12),["New York","New York City","New Jersey","New Hampshire","New Mexico","New Orleans","New Haven","Newark","Newport Beach","New Amsterdam Bar","New Delhi","New Zealand"]);
});
test("results are capped at eight by default",()=>assert.equal(rankLocations("new").length,8));
test("matching is case insensitive",()=>assert.equal(rankLocations("LON")[0].name,"London"));
test("empty query returns no options",()=>assert.deepEqual(rankLocations(""),[]));
test("dataset records have the complete public shape",()=>{for(const item of locationDataset)assert.deepEqual(Object.keys(item),["id","name","secondary","type"]);});

import {moveLocationActiveIndex,locationChangeDetail,NO_MATCHING_LOCATIONS,replaceLocationProvider} from "../location-input.js";

test("keyboard navigation wraps and supports Home and End",()=>{
 assert.equal(moveLocationActiveIndex("ArrowDown",-1,3),0);
 assert.equal(moveLocationActiveIndex("ArrowUp",0,3),2);
 assert.equal(moveLocationActiveIndex("Home",2,3),0);
 assert.equal(moveLocationActiveIndex("End",0,3),2);
 assert.equal(moveLocationActiveIndex("ArrowDown",0,0),-1);
});
test("selection event detail carries the complete record",()=>{
 const record={id:"new-york",name:"New York",secondary:"New York",type:"CITY"};
 assert.deepEqual(locationChangeDetail(record),record);
 assert.equal(locationChangeDetail(null),null);
});
test("empty-state message is the required disabled-row label",()=>assert.equal(NO_MATCHING_LOCATIONS,"NO MATCHING LOCATIONS"));
test("provider seam replaces the async provider without network assumptions",async()=>{
 let called="";
 const target={setProvider(fn){this.provider=fn;}};
 replaceLocationProvider(target,async query=>{called=query;return [];});
 assert.deepEqual(await target.provider("New"),[]);
 assert.equal(called,"New");
 assert.throws(()=>replaceLocationProvider(target,null),/must be a function/);
});
