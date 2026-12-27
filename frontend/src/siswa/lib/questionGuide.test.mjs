import test from 'node:test'
import assert from 'node:assert/strict'
import { questionGuideFor } from './questionGuide.ts'

test('setiap tipe soal punya label dan panduan menjawab', () => {
  for (const type of ['mcq', 'mcq_complex', 'matching', 'short_answer', 'essay']) {
    const guide = questionGuideFor(type)
    assert.ok(guide.label && guide.label !== 'Soal Ujian')
    assert.ok(guide.summary.length > 10)
    assert.ok(guide.steps.length >= 3)
    assert.ok(guide.tip.length > 5)
  }
})

test('tipe tidak dikenal tetap mendapat panduan umum', () => {
  const guide = questionGuideFor('unknown')
  assert.equal(guide.label, 'Soal Ujian')
  assert.ok(guide.steps.length >= 3)
})
