import test from 'node:test'
import assert from 'node:assert/strict'
import { birthLabel, formatDateID, initialsOf, safePhotoPath } from './identity.ts'

test('inisial peserta memakai dua kata pertama', () => {
  assert.equal(initialsOf('Ahmad Fauzi'), 'AF')
  assert.equal(initialsOf('  siti  nur  aisyah '), 'SN')
  assert.equal(initialsOf(''), 'S')
})

test('tanggal lahir diformat tanpa pergeseran zona waktu', () => {
  assert.equal(formatDateID('2008-04-05'), '5 April 2008')
  assert.equal(formatDateID('2010-12-31'), '31 Desember 2010')
  assert.equal(formatDateID('bukan-tanggal'), 'bukan-tanggal')
  assert.equal(birthLabel('Ponorogo', '2008-04-05'), 'Ponorogo, 5 April 2008')
  assert.equal(birthLabel('', '2008-04-05'), '5 April 2008')
  assert.equal(birthLabel('Ponorogo', ''), 'Ponorogo')
  assert.equal(birthLabel('', ''), '—')
})

test('path foto hanya menerima media internal yang aman', () => {
  assert.equal(safePhotoPath('/api/v1/media/t/foto.png'), '/api/v1/media/t/foto.png')
  assert.equal(safePhotoPath('https://evil.example/foto.png'), null)
  assert.equal(safePhotoPath('/api/v1/media/../secret.png'), null)
  assert.equal(safePhotoPath(''), null)
})
