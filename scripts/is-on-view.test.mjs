import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import ts from 'typescript';

const compiledExports={};
const source=readFileSync(new URL('../src/lib/isOnView.ts',import.meta.url),'utf8');
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
new Function('exports',compiled)(compiledExports);
const {isExhibitionOnView}=compiledExports;
const localTime=(year,month,day,hour=0,minute=0,second=0,millisecond=0)=>new Date(year,month-1,day,hour,minute,second,millisecond).getTime();

for(const dates of [
  {startDate:'2026-10-16',endDate:'2026-11-29'},
  {startDate:'16 October 2026',endDate:'29 November 2026'},
  {startDate:'October 16, 2026',endDate:'November 29, 2026'},
  {startDate:'16 October, 2026',endDate:'29 November, 2026'},
  {startDate:'16 Oct 2026',endDate:'29 Nov. 2026'},
])test(`Whole opening and closing days, with no next-day spill: ${dates.startDate}`,()=>{
  assert.equal(isExhibitionOnView(dates,localTime(2026,10,15,23,59,59,999)),false);
  assert.equal(isExhibitionOnView(dates,localTime(2026,10,16)),true);
  assert.equal(isExhibitionOnView(dates,localTime(2026,11,29,23,59,59,999)),true);
  assert.equal(isExhibitionOnView(dates,localTime(2026,11,30)),false);
  assert.equal(isExhibitionOnView(dates,localTime(2026,11,30,12)),false);
});
test('Cross-year and single-day exhibitions use calendar boundaries',()=>{
  const dates={startDate:'2026-11-15',endDate:'2027-04-25'};
  assert.equal(isExhibitionOnView(dates,localTime(2027,1,1)),true);
  assert.equal(isExhibitionOnView(dates,localTime(2027,4,26)),false);
  const oneDay={startDate:'2026-11-30',endDate:'2026-11-30'};
  assert.equal(isExhibitionOnView(oneDay,localTime(2026,11,30)),true);
  assert.equal(isExhibitionOnView(oneDay,localTime(2026,11,30,23,59)),true);
  assert.equal(isExhibitionOnView(oneDay,localTime(2026,12,1)),false);
});
test('Invalid, partial, missing and reversed dates cannot show as open',()=>{
  for(const dates of [
    {},{startDate:'2026-02-30',endDate:'2026-12-01'},
    {startDate:'31 February 2026',endDate:'1 December 2026'},
    {startDate:'2026-13-01',endDate:'2026-12-31'},
    {startDate:'November 2026',endDate:'December 2026'},
    {startDate:'2026-12-01',endDate:'2026-11-30'},
  ])assert.equal(isExhibitionOnView(dates,localTime(2026,11,30)),false);
  assert.equal(isExhibitionOnView({startDate:'2026-11-01',endDate:'2026-12-01'},NaN),false);
  assert.equal(isExhibitionOnView({startDate:'2026-11-01',endDate:'2026-12-01'},Infinity),false);
});
