import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateLine} from '../src/coverage.mjs';

const ref = Array.from({length:10},(_,i)=>[i*10,0]);
test('equal lines satisfy both directions',()=>assert.deepEqual(evaluateLine(ref,ref),{tolerance:6.4,recall:1,precision:1,pass:true}));
test('a partial line is precise but fails recall',()=>{
  const e=evaluateLine(ref,ref.slice(0,3)); assert.equal(e.precision,1); assert.equal(e.recall,.3); assert.equal(e.pass,false);
});
test('a superfluous branch fails precision',()=>{
  const e=evaluateLine(ref,[...ref,[24,40],[30,40]]); assert.equal(e.recall,1); assert.ok(e.precision<.85); assert.equal(e.pass,false);
});
test('missing curves do not pass',()=>{
  assert.equal(evaluateLine(ref,[]).pass,false); assert.equal(evaluateLine([],[]).pass,false);
});
test('points at the tolerance boundary count',()=>{
  assert.equal(evaluateLine([[0,0]],[[5,0]],{palmWidth:250}).pass,true);
  assert.equal(evaluateLine([[0,0]],[[5.01,0]],{palmWidth:250}).pass,false);
});
test('invalid parameters and non-finite coordinates fail explicitly',()=>{
  assert.throws(()=>evaluateLine([[Infinity,0]],ref),TypeError);
  assert.throws(()=>evaluateLine(ref,ref,{minimum:0}),RangeError);
});
