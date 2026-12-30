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
