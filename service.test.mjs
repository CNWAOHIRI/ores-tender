import test from 'node:test'
import assert from 'node:assert/strict'
import {tender} from './tender/index.mjs'
test("shortfall",async()=>{
  assert.ok((r=>r.decision==='potential_blocker')(await tender({"notice":"Minimum references: 3","profile":{"references":2}})))
})
test("keep unknown",async()=>{
  assert.ok((r=>r.deadlineMissing&&r.requiresReview)(await tender({"notice":"Deadline: 2027-01-01"})))
})
test("natural language",async()=>{
  assert.ok((r=>r.decision==='potential_blocker')(await tender({"notice":"Bidders must supply at least three references.","profile":{"references":2}})))
})
