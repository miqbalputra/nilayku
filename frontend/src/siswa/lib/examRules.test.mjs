import test from 'node:test'
import assert from 'node:assert/strict'
import { studentExamRuleItems } from './examRules.ts'

test('aturan poin 3 dan 4 tidak menyebut nominal poin atau ambang pelanggaran', () => {
  const items = studentExamRuleItems({ anti_cheat_enabled: true, require_android_app: true })
  const texts = items.map(i => i.text).join('\n')
  assert.match(texts, /Setiap pindah tab atau keluar dari layar ujian adalah pelanggaran/)
  assert.match(texts, /nilai akan dikurangi setiap melakukan pelanggaran/)
  assert.match(texts, /Setiap pelanggaran akan dilaporkan kepada pengawas dan pengawas menerima notifikasi/)
  assert.equal(/poin per pelanggaran|maksimal \d+|lebih dari \d+ detik|Setelah \d+ pelanggaran/i.test(texts), false)
})

test('anti-cheat nonaktif menghapus aturan pelanggaran layar', () => {
  const items = studentExamRuleItems({ anti_cheat_enabled: false })
  const texts = items.map(i => i.text).join('\n')
  assert.equal(texts.includes('pindah tab'), false)
  assert.equal(texts.includes('dilaporkan kepada pengawas'), false)
  assert.match(texts, /Kerjakan sendiri/)
})
