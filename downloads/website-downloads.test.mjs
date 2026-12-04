import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolveCatalog, connectDownloads } from "./website-downloads.mjs";
const current=JSON.parse(await readFile(new URL("./current.json",import.meta.url),"utf8"));
test("resolves all three primary installers in the promoted catalog",()=>{
  const result=resolveCatalog(current);
  assert.equal(result.version,current.version);
  assert.deepEqual(Object.keys(result.packages),["windows","macArm","macIntel"]);
});
test("the same website helper accepts a later stable release tag",()=>{
  const stable=structuredClone(current);
  stable.tag=`v${stable.version}`;stable.prerelease=false;
  stable.assets=stable.assets.map(asset=>({...asset,url:asset.url.replace(current.tag,stable.tag)}));
  assert.equal(resolveCatalog(stable).preview,false);
});
test("rejects off-repository URLs, versions, duplicate packages and invalid hashes",()=>{
  for(const mutate of [c=>{c.assets[0].url="https://attacker.example/download.exe";},c=>{c.version="99.0.0";},c=>{c.assets.push(c.assets[0]);},c=>{c.assets[0].sha256="bad";}]){
    const copy=structuredClone(current);mutate(copy);assert.throws(()=>resolveCatalog(copy));
  }
});
test("updates all buttons after validation and leaves fallback links on network failure",async()=>{
  const status={textContent:""};const buttons=Object.fromEntries(["windows","macArm","macIntel"].map(id=>[id,{href:"fallback",dataset:{},textContent:""}]));
  const root={querySelector:()=>status,querySelectorAll:selector=>[buttons[selector.match(/="(.*)"/)[1]]]};
  await connectDownloads(root,async()=>({ok:true,json:async()=>current}));
  assert.equal(buttons.windows.dataset.version,current.version);
  assert.equal(buttons.macArm.href,resolveCatalog(current).packages.macArm.url);
  buttons.windows.href="fallback";
  assert.equal(await connectDownloads(root,async()=>{throw Error("offline");}),null);
  assert.equal(buttons.windows.href,"fallback");
});
