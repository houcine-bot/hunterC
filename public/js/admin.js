let participantsCache = [];
let currentStatus = 'naji';

async function loadAdminParticipants() {
  const res = await fetch('/api/participants');
  participantsCache = await res.json();
  const grid = document.getElementById('cardsGrid');
  if (participantsCache.length === 0) {
    grid.innerHTML = '<div class="empty-state">لا يوجد مشاركون حاليا</div>';
    return;
  }
  grid.innerHTML = participantsCache.map((p, i) => buildCard(p, i, true)).join('');
}

async function loadStage() {
  const res = await fetch('/api/stats');
  const data = await res.json();
  document.getElementById('stageInput').value = data.stage;
}

async function updateStage() {
  const stage = document.getElementById('stageInput').value;
  const res = await fetch('/api/stats/stage', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage })
  });
  if (!res.ok) {
    let msg = 'وقع خطأ فتحديث المرحلة';
    try {
      const data = await res.json();
      if (data && data.error) msg = data.error;
    } catch (e) {}
    if (res.status === 401) {
      alert('انتهت صلاحية الجلسة، خاصك تسجل الدخول من جديد');
      window.location.href = 'login.html';
      return;
    }
    alert(msg);
  }
}

function setStatus(status) {
  currentStatus = status;
  document.getElementById('btnNaji').className = status === 'naji' ? 'active-naji' : '';
  document.getElementById('btnMaqsi').className = status === 'maqsi' ? 'active-maqsi' : '';
}

function openAddModal() {
  document.getElementById('modalTitle').textContent = 'إضافة مشارك';
  document.getElementById('editId').value = '';
  document.getElementById('editName').value = '';
  document.getElementById('editFbName').value = '';
  document.getElementById('editFbLink').value = '';
  document.getElementById('editPhone').value = '';
  document.getElementById('editPoints').value = 0;
  document.getElementById('deleteBtn').style.display = 'none';
  setStatus('naji');
  document.getElementById('editModal').classList.add('show');
}

function openEditModal(id) {
  const p = participantsCache.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalTitle').textContent = 'تعديل مشارك';
  document.getElementById('editId').value = p.id;
  document.getElementById('editName').value = p.name;
  document.getElementById('editFbName').value = p.facebook_name;
  document.getElementById('editFbLink').value = p.facebook_link;
  document.getElementById('editPhone').value = p.phone;
  document.getElementById('editPoints').value = p.points;
  document.getElementById('deleteBtn').style.display = 'block';
  setStatus(p.status);
  document.getElementById('editModal').classList.add('show');
}

function closeModal() {
  document.getElementById('editModal').classList.remove('show');
}

async function saveParticipant() {
  const nameVal = document.getElementById('editName').value.trim();
  if (!nameVal) {
    alert('خاصك تدخل الاسم');
    return;
  }

  const id = document.getElementById('editId').value;
  const payload = {
    name: nameVal,
    facebook_name: document.getElementById('editFbName').value,
    facebook_link: document.getElementById('editFbLink').value,
    phone: document.getElementById('editPhone').value,
    points: parseInt(document.getElementById('editPoints').value) || 0,
    status: currentStatus
  };

  let res;
  try {
    if (id) {
      res = await fetch('/api/participants/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } else {
      res = await fetch('/api/participants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }
  } catch (err) {
    alert('تعذر الاتصال بالسيرفر، تحقق من الاتصال');
    return;
  }

  if (!res.ok) {
    let msg = 'وقع خطأ، حاول مرة أخرى';
    try {
      const data = await res.json();
      if (data && data.error) msg = data.error;
    } catch (e) {}

    if (res.status === 401) {
      alert('انتهت صلاحية الجلسة، خاصك تسجل الدخول من جديد');
      window.location.href = 'login.html';
      return;
    }

    alert(msg);
    return;
  }

  closeModal();
  loadAdminParticipants();
}

async function deleteParticipant() {
  const id = document.getElementById('editId').value;
  if (!id) return;

  const res = await fetch('/api/participants/' + id, { method: 'DELETE' });

  if (!res.ok) {
    let msg = 'وقع خطأ فالحذف';
    try {
      const data = await res.json();
      if (data && data.error) msg = data.error;
    } catch (e) {}
    if (res.status === 401) {
      alert('انتهت صلاحية الجلسة، خاصك تسجل الدخول من جديد');
      window.location.href = 'login.html';
      return;
    }
    alert(msg);
    return;
  }

  closeModal();
  loadAdminParticipants();
}