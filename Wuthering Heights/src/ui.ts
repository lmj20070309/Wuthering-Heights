import { RelationshipGraph } from './graph';
import { Network } from 'vis-network';
import { DataSet } from 'vis-data';
import { profiles } from './profiles';
import { addPerson, deletePerson, updatePerson, addRelation, deleteRelation, updateRelation } from './change';
import { RelationType } from './types';  

export function initUI(graph: RelationshipGraph): void {
  const select1 = document.getElementById('person1') as HTMLSelectElement;
  const select2 = document.getElementById('person2') as HTMLSelectElement;
  const queryBtn = document.getElementById('queryBtn') as HTMLButtonElement;
  const drawArea = document.getElementById('network') as HTMLDivElement;

  if (!select1 || !select2 || !queryBtn || !drawArea) {
    console.error('页面元素缺失，请检查 id');
    return;
  }

  const allPeople = graph.getname();
  allPeople.forEach(p => {
    select1.add(new Option(p.name, p.id));
    select2.add(new Option(p.name, p.id));
  });

  if (allPeople.some(p => p.id === 'heathcliff')) select1.value = 'heathcliff';
  if (allPeople.some(p => p.id === 'catherine')) select2.value = 'catherine';

  let network: Network | null = null;

  const renderGraph = () => {
    const id1 = select1.value;
    const id2 = select2.value;
    if (!id1 || !id2) return;

    const subgraph = graph.getneighbor(id1, id2);

    const nodes = new DataSet(
      subgraph.nodes.map(n => ({
        id: n.id,
        label: n.label,   
        color: n.iscenter
          ? { background: '#fbc105', border: '#1a3a5c' }
          : { background: '#f3e9af', border: '#666' },
        font: { size: n.iscenter ? 20 : 16, color: n.iscenter ? '#ffc403' : '#594207' },
        shape: 'dot',
        size: n.iscenter ? 40 : 25,
      }))
    );

    const edges = new DataSet(
      subgraph.edges.map((e, index) => ({
        id: `${e.from}_${e.to}_${index}`,
        from: e.from,
        to: e.to,
        label: e.label,
        font: { align: 'middle', size: 10 },
        arrows: 'to',
        smooth: true,
      }))
    );

    if (network) {
      network.destroy();
      network = null;
    }

    const data = { nodes, edges };
    const options = {
      physics: {
        solver: 'forceAtlas2Based',
        forceAtlas2Based: {
          gravitationalConstant: -50,
          centralGravity: 0.01,
          springLength: 150,
          springConstant: 0.08,
        },
        stabilization: { iterations: 200 },
      },
      edges: {
        color: '#888',
        width: 2,
      },
      interaction: { hover: true, tooltipDelay: 200 },
      layout: { improvedLayout: true },
    };

    network = new Network(drawArea, data, options);

    // ────────── 悬浮窗逻辑 ──────────
    const tooltip = document.getElementById('tooltip')!;
    const tooltipImage = document.getElementById('tooltipImage') as HTMLImageElement;
    const tooltipName = document.getElementById('tooltipName')!;
    const tooltipSummary = document.getElementById('tooltipSummary')!;
    const tooltipPlot = document.getElementById('tooltipPlot')!;

    network.on('click', function (params) {
      if (params.nodes.length === 0) {
        tooltip.style.display = 'none';
        return;
      }

      const nodeId = params.nodes[0];
      const profile = profiles[nodeId];
      if (!profile) {
        tooltip.style.display = 'none';
        return;
      }

      const person = graph.name[nodeId];
      const displayName = person ? person.name : nodeId;

      tooltipName.textContent = displayName;
      tooltipSummary.textContent = '📖 ' + profile.summary;
      tooltipPlot.textContent = '📜 ' + profile.plot;

      // 图片
      if (profile.image) {
        const testImg = new Image();
        testImg.onload = () => {
          tooltipImage.src = profile.image!;
          tooltipImage.style.display = 'block';
        };
        testImg.onerror = () => {
          tooltipImage.style.display = 'none';
        };
        testImg.src = profile.image;
      } else {
        tooltipImage.style.display = 'none';
      }

      // 定位
      const nodePosition = network!.getPosition(nodeId);
      const domPosition = network!.canvasToDOM({ x: nodePosition.x, y: nodePosition.y });
      const containerRect = drawArea.getBoundingClientRect();
      tooltip.style.left = (containerRect.left + domPosition.x + 20) + 'px';
      tooltip.style.top = (containerRect.top + domPosition.y - 30) + 'px';
      tooltip.style.display = 'block';
    });

    // 拖动画布时隐藏悬浮窗
    network.on('dragStart', function () {
      tooltip.style.display = 'none';
    });
  };

  queryBtn.addEventListener('click', renderGraph);
  renderGraph();
  // 弹窗管理
const manageBtn = document.getElementById('manageBtn') as HTMLButtonElement;
const overlay = document.getElementById('modalOverlay') as HTMLDivElement;
const closeModalBtn = document.getElementById('closeModalBtn') as HTMLButtonElement;

// 弹窗内部元素
const modalNewId = document.getElementById('modalNewId') as HTMLInputElement;
const modalNewName = document.getElementById('modalNewName') as HTMLInputElement;
const modalAddPersonBtn = document.getElementById('modalAddPersonBtn') as HTMLButtonElement;
const modalPersonList = document.getElementById('modalPersonList') as HTMLDivElement;
const modalRel1 = document.getElementById('modalRel1') as HTMLSelectElement;
const modalRel2 = document.getElementById('modalRel2') as HTMLSelectElement;
const modalRelType = document.getElementById('modalRelType') as HTMLInputElement;
const modalAddRelBtn = document.getElementById('modalAddRelBtn') as HTMLButtonElement;
const modalRemoveRelBtn = document.getElementById('modalRemoveRelBtn') as HTMLButtonElement;
const modalUpdateRelBtn = document.getElementById('modalUpdateRelBtn') as HTMLButtonElement;

// 刷新弹窗内部数据（人物列表、下拉框）
function refreshModal() {
  const all = graph.getname();

  // 更新弹窗内人物列表
  modalPersonList.innerHTML = '';
  all.forEach(p => {
    const item = document.createElement('div');
    item.style.margin = '4px 0';
    item.innerHTML = `
      <span>${p.name} (${p.id})</span>
      <button class="modal-del-btn" data-id="${p.id}">删除</button>
      <button class="modal-edit-btn" data-id="${p.id}">改名</button>
    `;
    modalPersonList.appendChild(item);
  });

  // 绑定删除按钮
  modalPersonList.querySelectorAll('.modal-del-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).dataset.id!;
      deletePerson(graph, id);
      refreshModal();
      refreshMainSelects();  
      renderGraph();          
      overlay.style.display = 'none';
    });
  });

  // 绑定改名按钮
  modalPersonList.querySelectorAll('.modal-edit-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.target as HTMLElement).dataset.id!;
      const newName = prompt('输入新名字：', graph.name[id]?.name || id);
      if (newName) {
        updatePerson(graph, id, newName);
        refreshModal();
        refreshMainSelects();
        renderGraph();
        overlay.style.display = 'none';
      }
    });
  });

  // 更新关系选择下拉框
  modalRel1.innerHTML = '';
  modalRel2.innerHTML = '';
  all.forEach(p => {
    modalRel1.add(new Option(p.name, p.id));
    modalRel2.add(new Option(p.name, p.id));
  });
}

// 更新主页两个查询下拉框（提取函数，方便复用）
function refreshMainSelects() {
  const all = graph.getname();
  select1.innerHTML = '';
  select2.innerHTML = '';
  all.forEach(p => {
    select1.add(new Option(p.name, p.id));
    select2.add(new Option(p.name, p.id));
  });
  if (all.some(p => p.id === 'heathcliff')) select1.value = 'heathcliff';
  if (all.some(p => p.id === 'catherine')) select2.value = 'catherine';
}

// 打开弹窗
manageBtn.addEventListener('click', () => {
  refreshModal();                
  overlay.style.display = 'flex';
});

// 关闭弹窗
closeModalBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
});

// 点击遮罩层空白处也可关闭
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.style.display = 'none';
  }
});

// 弹窗内的添加人物事件
modalAddPersonBtn.addEventListener('click', () => {
  const id = modalNewId.value.trim();
  const name = modalNewName.value.trim();
  if (!id || !name) { alert('请填写完整'); return; }
  try {
    addPerson(graph, { id, name});
    refreshModal();
    refreshMainSelects();
    renderGraph();
    modalNewId.value = '';
    modalNewName.value = '';
    overlay.style.display = 'none';
  } catch (err) {
    alert(err);
  }
});

// 弹窗内的添加关系事件
modalAddRelBtn.addEventListener('click', () => {
  const id1 = modalRel1.value;
  const id2 = modalRel2.value;
  const type = modalRelType.value.trim() as RelationType;
  if (!id1 || !id2 || !type) { alert('请完整填写'); return; }
  addRelation(graph, id1, id2, type);
  renderGraph();
  overlay.style.display = 'none';
});

// 弹窗内的删除关系事件
modalRemoveRelBtn.addEventListener('click', () => {
  const id1 = modalRel1.value;
  const id2 = modalRel2.value;
  if (!id1 || !id2) { alert('请选择两个人物'); return; }
  deleteRelation(graph, id1, id2);
  renderGraph();
  overlay.style.display = 'none';
});

// 弹窗内的修改关系事件
modalUpdateRelBtn.addEventListener('click', () => {
  const id1 = modalRel1.value;
  const id2 = modalRel2.value;
  const type = modalRelType.value.trim() as RelationType;
  if (!id1 || !id2 || !type) { alert('请完整填写'); return; }
  updateRelation(graph, id1, id2, type);
  renderGraph();
  overlay.style.display = 'none';
});
}