// One tick finishes the previous wave and starts eligible work.
function createBoard() {
  const tasks = [
    ['需求', '明确导出规格', [], '透明区域留空，编号和数量随图导出。'],
    ['算法', '压缩颜色数量', [0], '保留轮廓，合并低频色，最多使用 16 色。'],
    ['设计', '排版图纸', [0], '采用行列坐标，底部附备豆清单。'],
    ['测试', '核对图纸', [1, 2], '核对空格、色号和用量，交给负责人终审。']
  ].map(([role, name, deps, result]) => ({role, name, deps, result, state:'等待', run:0}))
  const log = []
  function change(t, state) {
    t.state = state
    log.unshift(t.role + ' · ' + t.name + ' → ' + state + ' / 第 ' + t.run + ' 轮')
  }
  function eligible(t) {
    return ['等待','退回'].includes(t.state) && t.deps.every(i => tasks[i].state === '通过')
  }
  function step() {
    for (const t of tasks) {
      if (t.state === '执行中') change(t,'待验收')
      else if (eligible(t)) { t.run++; change(t,'执行中') }
    }
  }
  function review(i, accept) {
    if (tasks[i]?.state !== '待验收') throw Error('Task is not ready for review')
    change(tasks[i], accept ? '通过' : '退回')
  }
  return {tasks, log, step, review, canStep:()=>tasks.some(t=>eligible(t)||t.state==='执行中')}
}

if (typeof module !== 'undefined') module.exports = createBoard
if (typeof document !== 'undefined') {
  const $ = s => document.querySelector(s)
  let board = createBoard()
  function render() {
    const {tasks, log} = board
    $('#progress').textContent = '已验收 ' + tasks.filter(t=>t.state==='通过').length + ' / ' + tasks.length
    $('#next').disabled = !board.canStep()
    $('main').replaceChildren(...tasks.map((t,i)=>{
      const card = document.createElement('article')
      card.dataset.state = t.state
      const pending = t.deps.filter(j=>tasks[j].state!=='通过').map(j=>tasks[j].role)
      const hint = pending.length ? '等待 ' + pending.join('、') :
        ({'等待':'可调度','执行中':'模拟执行中…','退回':'下一轮重新模拟'})[t.state] || t.result
      // Only static scenario strings are rendered here.
      card.innerHTML = '<nav><small>0'+(i+1)+' / '+t.role+'</small><em>'+t.state+'</em></nav><h3>'+t.name+'</h3><p>'+hint+'</p>'
      if (t.state==='待验收') for (const accept of [true,false]) {
        const b=document.createElement('button')
        b.textContent=accept?'通过':'退回'
        b.onclick=()=>{board.review(i,accept);render()}
        card.append(b)
      }
      return card
    }))
    $('ol').replaceChildren(...(log.length?log:['准备就绪，点击「推进一步」开始。']).map(text=>{
      const li=document.createElement('li');li.textContent=text;return li
    }))
  }
  $('#next').onclick=()=>{board.step();render()}
  $('#reset').onclick=()=>{board=createBoard();render()}
  render()
}
