import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SIMULATION_ITEMS, answerDisplay, formatSimClock, isAnsweredValue,
  isSimulationCorrect, scoreSimulation,
} from './simulationData.ts'

test('penilaian simulasi menghitung mcq, mcq_complex, dan short_answer', () => {
  const answers = {
    'sim-1': 'b',
    'sim-2': 'c',
    'sim-3': 'a',
    'sim-4': ['c', 'a'],
    'sim-5': ' 96 ',
    'sim-6': 'a',
  }
  const result = scoreSimulation(answers)
  assert.equal(result.total, SIMULATION_ITEMS.length)
  assert.equal(result.correct, 5)
  assert.equal(result.percent, 83)
  assert.equal(result.items.find(x => x.item.q.id === 'sim-6')?.correct, false)
})

test('jawaban kosong dan kompleks tidak lengkap dinilai salah', () => {
  assert.equal(isSimulationCorrect(SIMULATION_ITEMS[0], undefined), false)
  assert.equal(isSimulationCorrect(SIMULATION_ITEMS[3], ['a']), false)
  assert.equal(isSimulationCorrect(SIMULATION_ITEMS[3], ['c', 'a']), true)
  assert.equal(isSimulationCorrect(SIMULATION_ITEMS[4], '96'), true)
  assert.equal(isSimulationCorrect(SIMULATION_ITEMS[4], '096'), false)
})

test('helper tampilan jawaban dan jam simulasi', () => {
  assert.equal(isAnsweredValue(''), false)
  assert.equal(isAnsweredValue('a'), true)
  assert.equal(isAnsweredValue([]), false)
  assert.equal(formatSimClock(600), '10:00')
  assert.equal(formatSimClock(61), '01:01')
  assert.match(answerDisplay(SIMULATION_ITEMS[0], 'b'), /^B\. /)
  assert.equal(answerDisplay(SIMULATION_ITEMS[0], undefined), 'Belum dijawab')
})
