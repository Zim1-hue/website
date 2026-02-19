// ─── LOADER ───
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);
  }, 1900);
});

// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});
(function animFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animFollower);
})();

// ─── NAVBAR ───
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('stt').classList.toggle('show', window.scrollY > 400);
});

// ─── FOOTER YEAR ───
document.getElementById('footerYear').textContent = new Date().getFullYear();

// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ─── PROFILE PICTURE ───
document.getElementById('profilePicInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const display = document.getElementById('profilePicDisplay');
    display.innerHTML = '';
    const img = document.createElement('img');
    img.src = ev.target.result;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%;';
    display.appendChild(img);
  };
  reader.readAsDataURL(file);
});

// ─── PROJECTS DATA ───
let projects = [
  { id: 1, title: 'Technical Project #1', category: 'technical', desc: 'A fully-featured web application. Click the + button to upload a screenshot or PDF.', tags: ['HTML', 'CSS', 'JavaScript'], link: '', source: '', file: null, fileType: null, fileName: '' },
  { id: 2, title: 'Content Article #1',   category: 'content',   desc: 'A well-researched long-form article or blog post. Upload the PDF or a cover image.', tags: ['Writing', 'SEO', 'Research'], link: '', source: '', file: null, fileType: null, fileName: '' },
  { id: 3, title: 'Technical Project #2', category: 'technical', desc: 'Another technical project — edit this description by clicking on it.', tags: ['Python', 'API', 'ML'], link: '', source: '', file: null, fileType: null, fileName: '' },
  { id: 4, title: 'Content Article #2',   category: 'content',   desc: 'Another written piece — an essay, report, or script. Upload to showcase it.', tags: ['Content Writing', 'Editing'], link: '', source: '', file: null, fileType: null, fileName: '' },
  { id: 5, title: 'Design / Other',       category: 'design',    desc: 'A design project, video, or anything else. Fully customisable.', tags: ['Design', 'Creative'], link: '', source: '', file: null, fileType: null, fileName: '' },
];
let nextId = 6;
let activeFilter = 'all';

function getCatIcon(cat) {
  return cat === 'technical' ? 'fa-code' : cat === 'content' ? 'fa-pen-nib' : 'fa-palette';
}
function getCatLabel(cat) {
  return cat === 'technical' ? 'Technical' : cat === 'content' ? 'Content Writing' : 'Design';
}
function getCatBadge(cat) {
  return cat === 'technical' ? 'badge-tech' : cat === 'content' ? 'badge-content' : 'badge-design';
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);
  grid.innerHTML = '';

  filtered.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.id = p.id;

    let thumbHTML = '';
    if (p.file && p.fileType === 'image') {
      thumbHTML = `<img src="${p.file}" alt="${p.title}">`;
    } else if (p.file && p.fileType === 'pdf') {
      thumbHTML = `<div class="pdf-viewer"><i class="fas fa-file-pdf"></i><span>${p.fileName}</span></div>`;
    } else {
      thumbHTML = `<div class="empty-state"><i class="fas fa-image"></i><span>Click + to add image or PDF</span></div>`;
    }

    const tagsHTML = p.tags.map(t => `<span class="ptag">${t}</span>`).join('');

    let actionsHTML = '';
    if (p.link) actionsHTML += `<a href="${p.link}" target="_blank" class="pa-btn pa-primary">Live <i class="fas fa-external-link-alt"></i></a>`;
    if (p.source) actionsHTML += `<a href="${p.source}" target="_blank" class="pa-btn pa-outline">Source</a>`;
    if (p.file && p.fileType === 'pdf') actionsHTML += `<a href="${p.file}" target="_blank" class="pa-btn pa-primary">View PDF <i class="fas fa-file-pdf"></i></a>`;
    actionsHTML += `<button class="pa-btn pa-delete" onclick="deleteProject(${p.id})"><i class="fas fa-trash"></i></button>`;

    card.innerHTML = `
      <span class="project-badge ${getCatBadge(p.category)}">${getCatLabel(p.category)}</span>
      <div class="project-thumb">
        ${thumbHTML}
        <button class="add-media-btn" onclick="triggerUpload(${p.id})" title="Add image or PDF"><i class="fas fa-plus"></i></button>
      </div>
      <div class="project-body">
        <div class="project-type-label"><i class="fas ${getCatIcon(p.category)}"></i> ${getCatLabel(p.category)}</div>
        <div class="project-title-card" contenteditable="true" onblur="updateField(${p.id},'title',this.textContent.trim())">${p.title}</div>
        <div class="project-desc-card" contenteditable="true" onblur="updateField(${p.id},'desc',this.textContent.trim())">${p.desc}</div>
        <div class="project-tags">${tagsHTML}</div>
        <div class="project-actions">${actionsHTML}</div>
      </div>`;

    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    grid.appendChild(card);
    setTimeout(() => {
      card.style.transition = 'opacity .5s ease, transform .5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, idx * 80);
  });

  // Add card button
  const addCard = document.createElement('div');
  addCard.className = 'add-project-card';
  addCard.innerHTML = `<i class="fas fa-plus-circle"></i><span>Add New Project</span>`;
  addCard.onclick = () => document.getElementById('projectModal').classList.add('open');
  grid.appendChild(addCard);
}

function triggerUpload(id) {
  const fi = document.createElement('input');
  fi.type = 'file';
  fi.accept = 'image/*,.pdf';
  fi.style.display = 'none';
  document.body.appendChild(fi);
  fi.addEventListener('change', () => {
    const file = fi.files[0];
    if (!file) { fi.remove(); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const p = projects.find(x => x.id === id);
      if (p) {
        p.file = ev.target.result;
        p.fileType = file.type === 'application/pdf' ? 'pdf' : 'image';
        p.fileName = file.name;
        renderProjects();
      }
      fi.remove();
    };
    reader.readAsDataURL(file);
  });
  fi.click();
}

function updateField(id, field, val) {
  const p = projects.find(x => x.id === id);
  if (p) p[field] = val;
}

function deleteProject(id) {
  if (confirm('Remove this project card?')) {
    projects = projects.filter(p => p.id !== id);
    renderProjects();
  }
}

// ─── FILTERS ───
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

// ─── MODAL ───
function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
}
document.getElementById('projectModal').addEventListener('click', e => {
  if (e.target === document.getElementById('projectModal')) closeModal();
});

function saveProject() {
  const title = document.getElementById('pTitle').value.trim() || 'Untitled Project';
  const cat   = document.getElementById('pCategory').value;
  const desc  = document.getElementById('pDesc').value.trim() || 'Add a description.';
  const tagsRaw = document.getElementById('pTags').value.trim();
  const tags  = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : ['Project'];
  const link   = document.getElementById('pLink').value.trim();
  const source = document.getElementById('pSource').value.trim();
  projects.push({ id: nextId++, title, category: cat, desc, tags, link, source, file: null, fileType: null, fileName: '' });
  ['pTitle','pDesc','pTags','pLink','pSource'].forEach(id => document.getElementById(id).value = '');
  closeModal();
  renderProjects();
}

// ─── EXPERIENCE ───
function addExperience() {
  const tl = document.getElementById('timeline');
  const item = document.createElement('div');
  item.className = 'timeline-item';
  item.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="tl-header">
      <div>
        <div class="tl-role" contenteditable="true">New Role</div>
        <div class="tl-company" contenteditable="true">Company Name</div>
      </div>
      <div class="tl-period" contenteditable="true">Month Year – Present</div>
    </div>
    <p class="tl-desc" contenteditable="true">Describe your responsibilities and achievements here.</p>`;
  item.style.opacity = '0';
  item.style.transform = 'translateX(-20px)';
  tl.appendChild(item);
  setTimeout(() => {
    item.style.transition = '.5s ease';
    item.style.opacity = '1';
    item.style.transform = 'translateX(0)';
  }, 50);
  item.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ─── ADD SKILL ───
function addSkill() {
  const grid = document.getElementById('skillsGrid');
  const btn = grid.querySelector('.add-skill-btn');
  const tag = document.createElement('span');
  tag.className = 'skill-tag';
  tag.contentEditable = 'true';
  tag.textContent = 'New Skill';
  grid.insertBefore(tag, btn);
  tag.focus();
  const range = document.createRange();
  const sel = window.getSelection();
  range.selectNodeContents(tag);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

// ─── CONTACT FORM ───
function handleContactForm() {
  const btn = document.getElementById('sendBtn');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = 'Message Sent! <i class="fas fa-check" style="margin-left:8px;"></i>';
    btn.style.background = 'linear-gradient(135deg,#16a34a,#15803d)';
  }, 1000);
  setTimeout(() => {
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane" style="margin-left:8px;"></i>';
    btn.style.background = '';
    btn.disabled = false;
  }, 3500);
}

// ─── HAMBURGER MENU ───
document.getElementById('hamburger').addEventListener('click', () => {
  const nl = document.querySelector('.nav-links');
  if (!nl.classList.contains('mob-open')) {
    nl.style.cssText = 'display:flex;flex-direction:column;gap:28px;position:fixed;inset:0;background:rgba(10,10,15,.97);align-items:center;justify-content:center;z-index:99;backdrop-filter:blur(20px);';
    nl.classList.add('mob-open');
  } else {
    nl.style.display = '';
    nl.classList.remove('mob-open');
  }
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    const nl = document.querySelector('.nav-links');
    nl.style.display = '';
    nl.classList.remove('mob-open');
  });
});

// ─── INIT ───
renderProjects();
