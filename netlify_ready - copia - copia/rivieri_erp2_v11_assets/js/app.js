// ═══════════════════════════════════════════════════════════════════════════
// CONEXIÓN A SUPABASE — carga dinámica (compatible con file:// y servidor)
// ═══════════════════════════════════════════════════════════════════════════
const SUPABASE_URL = 'https://gcwnvhsbvbezcnsjymbg.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd252aHNidmJlemNuc2p5bWJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwNjk4MzMsImV4cCI6MjA5MDY0NTgzM30.6c67xoK0JkwbH3cKmEhrRkfXKaOpHT6fRxevl0CDdi0';

let supabaseClient = null;

// Cargar Supabase con dos CDNs de respaldo
async function loadSupabase() {
  const CDNS = [
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm',
    'https://esm.sh/@supabase/supabase-js@2',
  ];
  for (const cdn of CDNS) {
    try {
      const mod = await import(cdn);
      supabaseClient = mod.createClient(SUPABASE_URL, SUPABASE_KEY);
      console.log('✅ Supabase conectado:', cdn);
      return true;
    } catch(e) {
      console.warn('⚠️ CDN fallido:', cdn, e.message);
    }
  }
  console.warn('⚠️ Supabase no disponible — modo offline');
  return false;
}

// Función de prueba rápida para verificar conexión
async function probarConexion() {
    try {
        if (!supabaseClient) {
            const ok = await loadSupabase();
            if (!ok) { alert("⚠️ No se pudo cargar Supabase. Verifica tu conexión a internet."); return; }
        }
        if (typeof supabaseClient === 'undefined' || supabaseClient === null) {
            alert("⚠️ La librería de Supabase no se cargó. Asegúrate de abrir el archivo desde un servidor (no como archivo local).");
            return;
        }
        // Prueba con una consulta simple al sistema
        const { data, error } = await supabaseClient
            .from('lotes')
            .select('count', { count: 'exact', head: true });
        if (error && error.code !== 'PGRST116') {
            // PGRST116 = tabla no existe, pero la conexión sí funciona
            console.error("Error:", error);
            alert("⚠️ Error: " + error.message + "\n\nPero la conexión a Supabase SÍ funciona.");
        } else {
            console.log("¡Conexión exitosa!", data);
            alert("✅ ¡Conexión a Supabase exitosa!\nProyecto: gcwnvhsbvbezcnsjymbg\n\nYa podemos crear las tablas.");
        }
    } catch(e) {
        console.error(e);
        alert("⚠️ Error inesperado: " + e.message);
    }
}
// ═══════════════════════════════════════════════════════════════════════════

// ── DATOS MAESTROS ────────────────────────────────────────────────────────────
const PAQUETE_ORDER  = [
  ["PRE", "Preliminares"],
  ["LAB", "Calidad"],
  ["CIM", "Cimentacion"],
  ["MPB", "Muros Planta Baja"],
  ["LDE", "Losa de Entrepiso"],
  ["MPA", "Muros Planta Alta"],
  ["LDA", "Losa de Azotea"],
  ["AZO", "Azotea"],
  ["ESC", "Escalera Planta Alta"],
  ["ESS", "Escalera Solario"],
  ["ALB", "Albanilerias"],
  ["REP", "Repellados"],
  ["YES", "Yeso"],
  ["REC", "Recubrimientos"],
  ["IEE", "Instalacion Electrica"],
  ["ISS", "Instalacion Sanitaria"],
  ["IHI", "Instalacion Hidraulica"],
  ["IGA", "Instalacion Gas"],
  ["HID", "Hidroneumatico"],
  ["CAL", "Calentador"],
  ["MUE", "Muebles"],
  ["IAA", "Instalacion Aire"],
  ["OEX", "Obra Exterior"],
  ["CIS", "Cisterna"],
  ["BLP", "Barda Lateral Posterior"],
  ["PIN", "Pintura"],
  ["CAR", "Carpinteria"],
  ["HER", "Herreria"],
  ["CAN", "Canceleria"],
  ["PDA", "Palo de Arco"],
  ["CUB", "Cubiertas"],
  ["LIM", "Limpieza"]
];
const COLORS         = {"CIM": "#4f8fff", "MPB": "#2dd4a0", "LDE": "#f59e2a", "MPA": "#e879f9", "LDA": "#f06060", "AZO": "#38bdf8", "ESC": "#a78bfa", "ESS": "#fb923c", "ALB": "#34d399", "REP": "#f472b6", "YES": "#facc15", "REC": "#60a5fa", "IEE": "#4ade80", "ISS": "#c084fc", "IHI": "#fb7185", "IGA": "#22d3ee", "HID": "#a3e635", "CAL": "#fbbf24", "LAB": "#6366f1", "MUE": "#d946ef", "IAA": "#06b6d4", "OEX": "#818cf8", "CIS": "#f97316", "BLP": "#6ee7b7", "LIM": "#94a3b8", "PRE": "#94a3b8", "PIN": "#ec4899", "CAR": "#a78bfa", "CAN": "#67e8f9", "HER": "#fdba74", "CUB": "#8b5cf6", "PDA": "#f97316"};
const CATALOGO_BASE = [];
const ETAPAS_VIV_DEF = [{"id": "E1", "nombre": "Etapa 1", "lotes": [], "placeholder": 10, "estado": "activa"}, {"id": "E2", "nombre": "Etapa 2", "lotes": [], "placeholder": 0, "estado": "activa"}, {"id": "E3", "nombre": "Etapa 3", "lotes": [], "placeholder": 15, "estado": "inactiva"}, {"id": "E4", "nombre": "Etapa 4", "lotes": [], "placeholder": 12, "estado": "inactiva"}, {"id": "E5", "nombre": "Etapa 5", "lotes": [], "placeholder": 8, "estado": "inactiva"}];
const ETAPAS_URB_DEF = [{"id": "U1", "nombre": "Etapa 1", "placeholder": 10, "estado": "pendiente"}, {"id": "U2", "nombre": "Etapa 2", "placeholder": 12, "estado": "activa"}, {"id": "U3", "nombre": "Etapa 3", "placeholder": 15, "estado": "pendiente"}, {"id": "U4", "nombre": "Etapa 4", "placeholder": 12, "estado": "pendiente"}, {"id": "U5", "nombre": "Etapa 5", "placeholder": 8, "estado": "pendiente"}];

// ── NAVEGACIÓN SUB-MÓDULOS ────────────────────────────────────────────────────
let sbSectionOpen = {vivienda:false, urbanizacion:false, areas:false};
let activeSubModule = {vivienda:'presupuesto', urbanizacion:'presupuesto', catalogo:''};


function toggleSbSection(section){
  sbSectionOpen[section]=!sbSectionOpen[section];
  const sub=document.getElementById('sbsub-'+section);
  const arrow=document.getElementById('sbsa-'+section);
  const btn=document.getElementById('ssb-'+section);
  if(sub) sub.style.display=sbSectionOpen[section]?'block':'none';
  if(arrow) arrow.style.transform=sbSectionOpen[section]?'rotate(180deg)':'';
  if(btn) btn.classList.toggle('open',sbSectionOpen[section]);
  if(sbSectionOpen[section]) goSubModule(section, activeSubModule[section]||'presupuesto');
}

function goSubModule(section, sub){
  activeSubModule[section] = sub;
  const prefix = section==='vivienda' ? 'viv' : 'urb';
  const subList = ['presupuesto','programacion','estimaciones'];

  // Activar módulo padre (sin que goModule llame a renderVivienda/renderUrbanizacion
  // recursivamente — lo hacemos al final)
  MODULES.forEach(x=>{
    const el=document.getElementById('mod-'+x); if(el) el.classList.remove('active');
    const np=document.getElementById('np-'+x);  if(np) np.classList.remove('active');
  });
  const modEl=document.getElementById('mod-'+section);
  const modNp=document.getElementById('np-'+section);
  if(modEl) modEl.classList.add('active');
  if(modNp) modNp.classList.add('active');

  // Activar pestaña correcta y mostrar sub-módulo
  subList.forEach(s=>{
    const el   = document.getElementById(`${prefix}-sub-${s}`);
    const tab  = document.getElementById(`vt-${prefix}-${s}`);
    const stab = document.getElementById(`ssb-${prefix}-${s}`);
    const exists = el !== null;
    if(el){
      el.style.display = s===sub ? 'block' : 'none';
      el.classList.toggle('active', s===sub);
    }
    if(tab)  tab.classList.toggle('active',  s===sub && exists);
    if(stab) stab.classList.toggle('active', s===sub);
  });

  // Renderizar
  if(section==='vivienda'){
    if(sub==='presupuesto')   renderPresupuesto();
    else if(sub==='programacion') renderProgramacion();
    else if(sub==='estimaciones') renderEstimaciones();
  } else if(section==='urbanizacion'){
    renderUrbanizacion(sub);
  }

  // Sidebar: abrir sección si estaba cerrada
  if(!sbNavOpen[section]){
    sbNavOpen[section]=true;
    const sbsub=document.getElementById('sbns-'+section);
    const sbBtn=document.getElementById('sbn-'+section);
    if(sbsub) sbsub.classList.add('open');
    if(sbBtn) sbBtn.classList.add('open');
  }
  updateSidebar();
}

// ── AUTH ──────────────────────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", async ()=>{
  // ── Overlay de carga ─────────────────────────────────────────────────────
  const ov = document.createElement('div');
  ov.id = 'ov-load';
  ov.style.cssText = [
    'position:fixed;inset:0;background:#0c0f16;z-index:9999',
    'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px',
  ].join(';');
  ov.innerHTML = `
    <div style="font-family:'Syne',sans-serif;font-size:24px;font-weight:800;letter-spacing:-1px;color:#e8edf5">RIVIERI</div>
    <div id="ov-msg" style="font-size:10px;color:#4a566e;font-family:'DM Mono',monospace;letter-spacing:.5px">Iniciando…</div>
    <div style="width:160px;height:2px;background:#1a2030;border-radius:2px">
      <div id="ov-bar" style="height:2px;background:#4f8fff;border-radius:2px;width:0%;transition:width .5s ease"></div>
    </div>`;
  document.body.appendChild(ov);

  const setStep = (msg, pct) => {
    const m = document.getElementById('ov-msg'); if(m) m.textContent = msg;
    const b = document.getElementById('ov-bar'); if(b) b.style.width = pct + '%';
  };
  const hideOv = () => {
    const el = document.getElementById('ov-load');
    if(!el) return;
    el.style.transition = 'opacity .3s';
    el.style.opacity = '0';
    setTimeout(() => { if(el.parentNode) el.parentNode.removeChild(el); }, 350);
  };

  try {
    setStep('Conectando a Supabase…', 25);
    await loadSupabase();
    setStep('Cargando datos…', 55);
    await initApp();
    setStep('Listo ✓', 100);
  } catch(err) {
    console.error('Error crítico en inicialización:', err);
    setStep('Error — intentando recuperar…', 80);
    // Recuperación: intentar renderizar con estado vacío
    try {
      renderAll();
      initSidebar();
      updateSidebar();
    } catch(e2) { console.warn('Recuperación parcial:', e2); }
  } finally {
    setTimeout(hideOv, 500);
  }
});

// ── SISTEMA DE USUARIOS Y ROLES ──────────────────────────────────────────
const USUARIOS = [
  { user:'admin',       pass:'rivieri2025', nombre:'Administrador',  rol:'admin',       rolLabel:'ADMIN' },
  { user:'presupuestos',pass:'pres2025',    nombre:'Presupuestos',   rol:'presupuestos',rolLabel:'PRESUPUESTOS' },
  { user:'direccion',   pass:'dir2025',     nombre:'Dirección',      rol:'direccion',   rolLabel:'DIRECCIÓN' },
];

let currentUser = null; // {user, nombre, rol, rolLabel}

function getCurrentRol(){ return currentUser?.rol || 'presupuestos'; }
function isDir(){ return getCurrentRol()==='direccion'||getCurrentRol()==='admin'; }
function isPres(){ return getCurrentRol()==='presupuestos'||getCurrentRol()==='admin'; }
function isAdmin(){ return getCurrentRol()==='admin'; }

// Permisos de estimación por acción y rol
function canCerrarEst()  { return isPres()||isDir(); }  // Presupuestos y Dirección
function canAutorizarEst(){ return isDir(); }            // Solo Dirección
function canPagarEst()   { return isDir(); }             // Solo Dirección
function canReopenEst()  { return isDir(); }             // Solo Dirección
function canEditEst(est) {
  if(!est) return false;
  if(isDir()) return true;                               // Dirección edita siempre
  return est.estado==='borrador'||est.estado==='progreso'; // Presupuestos solo borrador/progreso
}

async function doLogin(){
  const u=document.getElementById('l-user').value.trim().toLowerCase();
  const p=document.getElementById('l-pass').value;
  const usr = USUARIOS.find(x=>x.user===u&&x.pass===p);
  if(usr){
    currentUser = usr;
    document.getElementById('login-screen').style.display='none';
    document.getElementById('app').style.display='block';
    // Actualizar UI con datos del usuario
    const nameEl=document.getElementById('user-name-display');
    const roleEl=document.getElementById('role-badge-display');
    const avatarEl=document.getElementById('avatar-display');
    if(nameEl) nameEl.textContent=usr.nombre;
    if(roleEl){ roleEl.textContent=usr.rolLabel; roleEl.style.background=_rolColor(usr.rol,0.12); roleEl.style.color=_rolColorSolid(usr.rol); }
    if(avatarEl) avatarEl.textContent=usr.nombre.slice(0,2).toUpperCase();
    await initApp();
  } else {
    document.getElementById('l-err').style.display='block';
  }
}

function _rolColor(rol, alpha){
  const m={admin:`rgba(91,155,255,${alpha})`,direccion:`rgba(213,70,239,${alpha})`,presupuestos:`rgba(38,228,168,${alpha})`};
  return m[rol]||m.presupuestos;
}
function _rolColorSolid(rol){
  const m={admin:'var(--accent)',direccion:'#d546ef',presupuestos:'var(--accent2)'};
  return m[rol]||m.presupuestos;
}

function doLogout(){
  if(!confirm('¿Cerrar sesión?')) return;
  currentUser=null;
  document.getElementById('app').style.display='none';
  document.getElementById('login-screen').style.display='flex';
  document.getElementById('l-pass').value='';
  document.getElementById('l-err').style.display='none';
}

// ── STATE ─────────────────────────────────────────────────────────────────────
let catalogos=[]; // [{id,nombre,proto,lotesAsignados:[],data:[]}]
let egresosItems=[]; // [{id,clave,concepto,proveedor,cuenta,unidad,cantidad,precio,importe,status,fecha,carga}]
let prototipos=[], estimaciones=[], lotes=[], ajustes=[];
let etapasViv=[], etapasUrb=[];
let activeEtapaId='E2', activeEstId=null, activeVivTab='lotes', activeVivPresTab='paquetes';
let catActiveProto='__all__', catCol={}, detCol={}, vivConCol={};
let sbEtapaOpen={E1:false,E2:true,E3:false,E4:false,E5:false};
let contratos=[];   // [{id,num,lote,proto,etapa,contratista,paquetes:[],monto,anticipo,fi,ff}]
let nContratoId=1;
let presEtapaFiltro='E2';
let presLoteActivo=null;
let editingCatId=null, editingCatPid=null, pendingParsed=null;
let pendingEgresosData=null;
let npId=1, ncId=10000, neId=1, nlId=1;

const PROTO_COLORS={'POSITANO':'#4f8fff','RAVELLO':'#f59e2a','SORRENTO':'#2dd4a0'};
const PROTO_CLASS={
  'POSITANO A':'pt-positano','POSITANO B':'pt-positano-b',
  'RAVELLO':'pt-ravello','SORRENTO':'pt-sorrento'
};
const PROTO_COLORS_MAP={
  'POSITANO A':'#4f8fff','POSITANO B':'#818cf8',
  'RAVELLO':'#f59e2a','SORRENTO':'#2dd4a0'
};

function presupuestoUnitario(proto, loteBase){
  // 1. Buscar catálogo asignado específicamente a este lote
  if(loteBase){
    const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(loteBase));
    if(cat) return cat.data.reduce((a,r)=>a+r.cantidad*r.precio,0);
  }
  // 2. Fallback: catálogo por prototipo
  const searchName=(proto==='POSITANO A'||proto==='POSITANO B')?'POSITANO':proto;
  const cat=catalogos.find(c=>c.proto===searchName||c.proto===proto);
  if(cat) return cat.data.reduce((a,r)=>a+r.cantidad*r.precio,0);
  return 0;
}

// ── INIT ──────────────────────────────────────────────────────────────────────
async function initApp(){
  // Inicializar etapas (sin datos de lotes ni catálogos precargados)
  etapasViv=ETAPAS_VIV_DEF.map(e=>({...e}));
  etapasUrb=ETAPAS_URB_DEF.map(e=>({...e}));

  // Lotes: vacíos al inicio — el usuario los ingresa desde Configuración
  lotes       = [];
  catalogos   = [];
  egresosItems = [];
  prototipos  = [];
  contratos   = [];
  estimaciones= [];
  programas   = {};
  urbPresConceptos = [];
  urbContratos   = [];
  urbEstimaciones= [];
  urbProgramas   = {};
  urbNeId=1; urbNcId=1;

  const today=new Date().toISOString().slice(0,10);
  const fi=document.getElementById('ne-fi');
  const ff=document.getElementById('ne-ff');
  if(fi) fi.value=today;
  if(ff) ff.value=today;


  // Cargar datos guardados (sobrescribe los precargados si existen)
  const restored = await loadState();

  renderAll();
  initSidebar();
  updateSidebar();
  if(restored) toast('Datos restaurados ✓');
}

// ── HELPERS ───────────────────────────────────────────────────────────────────
const fmt=n=>n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtP=n=>'$'+fmt(n);
function etapaNombre(id){ const e=(typeof etapasViv!=='undefined'?etapasViv:[]).find(x=>x.id===id); return e?.nombre||id||''; }
const fmtPct=v=>v.toFixed(1)+'%';
function pct(a,b){return b>0?Math.min(100,a/b*100):0;}
function pctColor(v){return v>=90?'var(--accent2)':v>=50?'var(--accent)':v>=20?'var(--accent3)':'var(--text3)';}
function progBar(v,w){const c=pctColor(v);return `<div class="prog-wrap" style="min-width:${w||70}px"><div class="prog-track"><div class="prog-fill" style="width:${v.toFixed(1)}%;background:${c}"></div></div><span class="prog-pct" style="color:${c}">${fmtPct(v)}</span></div>`;}
function _setEl(id, value){
  const el=document.getElementById(id);
  if(el) el.textContent=value;
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000);}
function openMo(id){document.getElementById(id).classList.add('open');}
function closeMo(id){document.getElementById(id).classList.remove('open');}
document.querySelectorAll('.mo').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)el.classList.remove('open');}));
function getCatAll(){
  return catalogos.flatMap(c=>c.data);
}
function getCatalogoPara(loteBase, proto){
  // Primero buscar catálogo asignado específicamente a este lote
  if(loteBase){
    const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(loteBase));
    if(cat) return cat.data;
  }
  // Fallback: primer catálogo del prototipo
  const searchName=(proto==='POSITANO A'||proto==='POSITANO B')?'POSITANO':proto;
  const cat=catalogos.find(c=>c.proto===searchName||c.proto===proto);
  return cat?cat.data:[];
}

function getCatalogo(){
  return catalogos.flatMap(c=>c.data);
}
function getCatActive(){
  if(catActiveProto==='__all__') return getCatAll();
  const p=prototipos.find(x=>x.id===catActiveProto);return p?p.data:[];
}

// Ordenar lotes de menor a mayor (alfanumérico)
function sortLotes(lotesArray){
  return lotesArray.slice().sort((a,b)=>String(a.clave||'').localeCompare(String(b.clave||''), 'es', {numeric:true}));
}

function lotesDeEtapa(etapaId){
  return sortLotes(lotes.filter(l=>l.etapa===etapaId));
}
function protoColor(proto){
  return PROTO_COLORS_MAP[proto]||'#888';
}

// egresosPorLote — usa ordenesCompra (definida más adelante con _ocImporteLote)

// Importe pagado por lote — estimaciones de vivienda con estado 'pagada'
function pagadoPorLote(clave){
  return estimaciones
    .filter(e=>(e.lote===clave)&&e.estado==='pagada')
    .reduce((a,e)=>a+estStats(e).montoCobrar,0);
}
function loteEjec(clave,proto){
  // clave puede ser lote base (P-01) o unidad (P-01A)
  const ejecEstimaciones = estimaciones
    .filter(e=>e.lote===clave || e.lote===clave+'A' || e.lote===clave+'B')
    .reduce((a,e)=>a+e.items.reduce((b,it)=>{
      const c=getCatalogo().find(x=>x._id===it.cid);
      return b+(c?it.cantEjec*c.precio:0);
    },0),0);
  // Ejecución urb cuyos conceptos están asignados a este lote
  const urbEjecLote=(typeof urbEstimaciones!=='undefined'?urbEstimaciones:[]).reduce((a,e)=>
    a+(e.items||[]).reduce((s,it)=>{
      const c=(typeof urbPresConceptos!=='undefined'?urbPresConceptos:[]).find(x=>x.id===it.conceptoId);
      return (c&&c.lote===clave)?s+(it.monto||0):s;
    },0),0);
  return ejecEstimaciones + egresosPorLote(clave) + urbEjecLote;
}
function totalVivEjec(){
  return lotes.reduce((a,l)=>{
    if(l.bloqueado) return a+(l.gastoReal||0)+egresosPorLote(l.clave);
    return a+loteEjec(l.clave,l.proto);
  },0);
}
function totalVivCont(){
  return lotes.reduce((a,l)=>{
    const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
    const pu=cat?cat.data.reduce((s,r)=>s+r.cantidad*r.precio,0):presupuestoUnitario(l.proto,l.clave);
    return a+pu;
  },0);
}
// Áreas comunes: por ahora $0 (se define después)
function acPorLote(clave){return 0;}
function totalAC(){return 0;}
// Urbanización: por ahora $0 (se define después)
function urbPorLote(clave){return 0;}
function totalUrb(){return 0;}

// ── NAVIGATION ────────────────────────────────────────────────────────────────
const MODULES=['dashboard','vivienda','urbanizacion','compras','egresos'];
const HOME_URL='#';

// ── CATÁLOGO DE CUENTAS RIVIERI (egresos del proyecto) ────────────────────────
const CATALOGO_CUENTAS = [{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-01","nombre":"COSTO DE LA TIERRA"},{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-02","nombre":"PAGOS DE PREDIAL"},{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-03","nombre":"ESCRITURA TERRENO"},{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-04","nombre":"ISABI 2%"},{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-05","nombre":"SERVICIOS INMOBILIARIOS"},{"partida":"Predio","numSubpartida":"1","subpartida":"ADQ. DE LA TIERRA","claveCuenta":"","cuenta":"","clave":"AT-06","nombre":"OTROS GASTOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"","cuenta":"","clave":"2.1.1","nombre":"MASTER PLAN"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"","cuenta":"","clave":"2.1.2","nombre":"GUIAS DE DISEÑO"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.3","cuenta":"PROYECTO VILLA","clave":"2.1.3.1","nombre":"S ARQUITECTONICOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.3","cuenta":"PROYECTO VILLA","clave":"2.1.3.2","nombre":"S ESTRUCTURALES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.3","cuenta":"PROYECTO VILLA","clave":"2.1.3.3","nombre":"S INSTALACIONES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.3","cuenta":"PROYECTO VILLA","clave":"2.1.3.4","nombre":"S ACABADOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.4","cuenta":"PROYECTO DUPLEX","clave":"2.1.4.1","nombre":"P ARQUITECTONICOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.4","cuenta":"PROYECTO DUPLEX","clave":"2.1.4.2","nombre":"P ESTRUCTURALES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.4","cuenta":"PROYECTO DUPLEX","clave":"2.1.4.3","nombre":"P INSTALACIONES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.4","cuenta":"PROYECTO DUPLEX","clave":"2.1.4.4","nombre":"P ACABADOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.5","cuenta":"PROYECTO EDIFICIOS","clave":"2.1.5.1","nombre":"E ARQUITECTÓNICOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.5","cuenta":"PROYECTO EDIFICIOS","clave":"2.1.5.2","nombre":"E ESTRUCTURALES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.5","cuenta":"PROYECTO EDIFICIOS","clave":"2.1.5.3","nombre":"E INSTALACIONES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.5","cuenta":"PROYECTO EDIFICIOS","clave":"2.1.5.4","nombre":"E ACABADOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.6","cuenta":"CASA CLUB Y AMENIDADES","clave":"2.1.6.2","nombre":"CC ARQUITECTÓNICOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.6","cuenta":"CASA CLUB Y AMENIDADES","clave":"2.1.6.3","nombre":"CC ESTRUCTURALES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.6","cuenta":"CASA CLUB Y AMENIDADES","clave":"2.1.6.4","nombre":"CC INSTALACIONES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.6","cuenta":"CASA CLUB Y AMENIDADES","clave":"2.1.6.5","nombre":"CC ACABADOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"","cuenta":"","clave":"2.1.7","nombre":"REVISIÓN DE PROYECTOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"","cuenta":"","clave":"2.1.8","nombre":"ESTUDIO DE MERCADO 4S"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"","cuenta":"","clave":"2.1.9","nombre":"ESTUDIO DE DEMANDA 4S"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.1","nombre":"MECANICA DE SUELOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.2","nombre":"TERRACERIAS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.3","nombre":"RED HIDRAULICA"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.4","nombre":"DISEÑO TANQUIE DE ALMACENAMI8ENTO"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.5","nombre":"RED SANITARIA"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.6","nombre":"DISEÑO DE CARCAMOS Y PTAR"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.7","nombre":"RED PLUVIAL"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.8","nombre":"RED ELECTRICA"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.9","nombre":"VOZ Y DATOS"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.10","nombre":"LÍNEA DE INTERCONEXIÓN HIDRÁULICA Y COLECTOR SANITARIO"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.10","cuenta":"URBANIZACIÓN E INSTALACIONES","clave":"2.1.10.11","nombre":"VIALIDADES"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.11","cuenta":"IMPACTO AMBIENTAL","clave":"2.1.11.1","nombre":"PROGAMA DE RESCATE VEGETACIÓN PREDIO"},{"partida":"Soft Cost","numSubpartida":"2","subpartida":"PROYECTO Y ESTUDIOS","claveCuenta":"2.1.11","cuenta":"IMPACTO AMBIENTAL","clave":"2.1.11.2","nombre":"PROGAMA DE RESCATE VEGETACIÓN VIALIDAD ACCESO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.1","cuenta":"PREDIO GENERAL","clave":"2.2.1.1","nombre":"AUTORIZACIÓN USO DE SUELO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.1","cuenta":"PREDIO GENERAL","clave":"2.2.1.2","nombre":"NUMERO OFICIAL"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.2","cuenta":"SUBDIVISIÓN","clave":"2.2.2.1","nombre":"PLANEACIÓN URBANA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.2","cuenta":"SUBDIVISIÓN","clave":"2.2.2.2","nombre":"CATASTRO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.2","cuenta":"SUBDIVISIÓN","clave":"2.2.2.3","nombre":"NOTARIA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.2","cuenta":"SUBDIVISIÓN","clave":"2.2.2.4","nombre":"REGISTRO PÚBLICO DE LA PROPIEDAD (RPP)"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.2","cuenta":"SUBDIVISIÓN","clave":"2.2.2.5","nombre":"NUMEROS OFICIALES"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.3","cuenta":"REGIMEN CONDOMINIO MAESTRO","clave":"2.2.3.1","nombre":"DICTAMEN TÉCNICO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.3","cuenta":"REGIMEN CONDOMINIO MAESTRO","clave":"2.2.3.2","nombre":"SUPERVISIÓN TÉCNICA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.3","cuenta":"REGIMEN CONDOMINIO MAESTRO","clave":"2.2.3.3","nombre":"NOTARIA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.3","cuenta":"REGIMEN CONDOMINIO MAESTRO","clave":"2.2.3.4","nombre":"AVANCE DE OBRA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.3","cuenta":"REGIMEN CONDOMINIO MAESTRO","clave":"2.2.3.5","nombre":"SUBDIVISIÓN REGIMEN DE PROPIEDAD CONDOMINIO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.4","cuenta":"FIDEICOMISO","clave":"2.2.4.1","nombre":"FID. MONEX"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.1","nombre":"ESTUDIO IMPACTO AMBIENTAL"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.2","nombre":"MIA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.3","nombre":"ETJ"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.4","nombre":"VOBO ECOLOGÍA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.5","nombre":"CERTIFICADO DE PREDIO NO FORESTAL"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.6","nombre":"AVALUO PARA AREA DE DONACION"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.5","cuenta":"IMPACTO AMBIENTAL","clave":"2.2.5.7","nombre":"ÁREA DE DONACIÓN"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.1","nombre":"LIMPIEZA Y DESHIERBE VIALIDAD ACCESO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.2","nombre":"VOBO. PROTECIÓN CIVIL"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.3","nombre":"VOBO. BOMBEROS"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.4","nombre":"SERVICIOS PÚBLICOS MUNICIPALES"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.5","nombre":"CARRIL DE INCORPORACION  SCT"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.6","nombre":"ENERGÍA ELÉCTRICA (CFE)"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.6","cuenta":"OTROS","clave":"2.2.6.7","nombre":"TELMEX"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.7.1","nombre":"AGUA POTABLE"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.7.2","nombre":"DRENAJE SANITARIO"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.7.3","nombre":"APORTACIONES CFE"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.7.4","nombre":"PERMISO Y CONEXIÓN TELMEX"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.1","nombre":"LICENCIA MOVIMIENTO DE TIERRAS"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.2","nombre":"LICENCIA URBANIZACION"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.3","nombre":"DRO URBANIZACION"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.4","nombre":"LICENCIA CONSTRUCCION"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.5","nombre":"DRO CONSTRUCCION"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.6","nombre":"AVANCE DE OBRA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"2.2.7","cuenta":"FACTIBILIDADES","clave":"2.2.8.7","nombre":"TERMINACIÓN DE OBRA"},{"partida":"Soft Cost","numSubpartida":"3","subpartida":"TRAMITES, PERMISOS Y LICENCIAS","claveCuenta":"","cuenta":"","clave":"2.2.9","nombre":"IMAGEN URBANA"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"2.3.1","nombre":"IMPACTO AMBIENTAL (MIA Y ETJ)"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.2","nombre":"CNAAYP"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.3","nombre":"CTTO LUZ/AGUA"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.4","nombre":"CLG"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.5","nombre":"REGALIAS"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.6","nombre":"POLICIA Y RPP"},{"partida":"Soft Cost","numSubpartida":"4","subpartida":"GESTION DE TRAMITES","claveCuenta":"","cuenta":"","clave":"3.2.7","nombre":"OTRAS GESTIONES"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.1","nombre":"INDIRECTOS DE OFICINA CENTRAL"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.2","nombre":"CAMIÓN TRANSPORTE DE PERSONAL"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.3","nombre":"PICKUP CARGA"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.4","nombre":"OFICINA, MOBILIARIO Y COMPUTADORAS"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.5","nombre":"PAPELERIA Y GASTOS DE OFICINA"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.6","nombre":"IMPUESTOS"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.7","nombre":"IMPUESTOS FEDERALES"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.8","nombre":"ISN 2.5%"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.9","nombre":"IMMS E INFONAVIT"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.10","nombre":"NOMINA PERSONAL"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.11","nombre":"SERVICIOS CORPORATIVOS"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.13","nombre":"CONSUMO LUZ"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.14","nombre":"CURSOS Y CAPACITACIONES"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.15","nombre":"COMBUSTIBLE"},{"partida":"Soft Cost","numSubpartida":"5","subpartida":"ADMINISTRACION","claveCuenta":"","cuenta":"","clave":"6.1.16","nombre":"CUOTAS Y SUSCRIPCIONES"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.1","nombre":"TRASPLANTE Y MANTENIMIENTO DE ESPECIES ENDÉMICAS"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.2","nombre":"RESCATE ESPECIES VIALIDAD ACCESO"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.3","nombre":"LIMPIEZA Y DESHIERBE VIALIDAD ACCESO"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.4","nombre":"DESMONTE Y DESPALME"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.5","nombre":"CERCO"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.6","nombre":"CAMPER RONIVAL"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.7","nombre":"LEVANTAMIENTO TOPOGRÁFICO"},{"partida":"Hard Cost","numSubpartida":"6","subpartida":"PRELIMINARES","claveCuenta":"","cuenta":"","clave":"3.1.8","nombre":"CONDICIONES GENERALES"},{"partida":"Hard Cost","numSubpartida":"7","subpartida":"ACCESO PRINCIPAL","claveCuenta":"","cuenta":"","clave":"3.2.1","nombre":"TERRACERIAS"},{"partida":"Hard Cost","numSubpartida":"7","subpartida":"ACCESO PRINCIPAL","claveCuenta":"","cuenta":"","clave":"3.2.2","nombre":"CANAL"},{"partida":"Hard Cost","numSubpartida":"7","subpartida":"ACCESO PRINCIPAL","claveCuenta":"","cuenta":"","clave":"3.2.3","nombre":"PAVIMENTO"},{"partida":"Hard Cost","numSubpartida":"8","subpartida":"URBANIZACION","claveCuenta":"","cuenta":"","clave":"3.3.1","nombre":"BARDA"},{"partida":"Hard Cost","numSubpartida":"8","subpartida":"URBANIZACION","claveCuenta":"","cuenta":"","clave":"3.3.2","nombre":"MC"},{"partida":"Hard Cost","numSubpartida":"8","subpartida":"URBANIZACION","claveCuenta":"","cuenta":"","clave":"3.3.3","nombre":"TERRACERIAS"},{"partida":"Hard Cost","numSubpartida":"8","subpartida":"URBANIZACION","claveCuenta":"","cuenta":"","clave":"3.3.4","nombre":"BANQUETAS"},{"partida":"Hard Cost","numSubpartida":"8","subpartida":"URBANIZACION","claveCuenta":"","cuenta":"","clave":"3.3.5","nombre":"PAVIMENTO"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.6","nombre":"RED SANITARIA"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.8","nombre":"RED HIDRAULICA"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.10","nombre":"INSTALACIÓN PLUVIAL"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.11","nombre":"RED ELECTRICA"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.12","nombre":"CONEXIÓN PROVISIONAL"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.13","nombre":"INSTALACIÓN ELÉCTRICA BAJA TENSIÓN"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.14","nombre":"EQUIPOS Y CONDUCTORES ELÉCTRICOS"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.15","nombre":"ALUMBRADO"},{"partida":"Hard Cost","numSubpartida":"9","subpartida":"INFRAESTRUCTURA","claveCuenta":"","cuenta":"","clave":"3.3.16","nombre":"RED VOZ Y DATOS"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.7","nombre":"PTAR"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.9","nombre":"TANQUE AGUA POTABLE 200 M3"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.18","nombre":"LÍNEA DE ALIMENTACIÓN HIDRAULICA"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.19","nombre":"JARDINERIA"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.20","nombre":"OBRA ESPECIFICA CFE"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.21","nombre":"TRABAJOS DE CONEXION"},{"partida":"Hard Cost","numSubpartida":"9.1","subpartida":"INFRAESTRUCTURA COMUN","claveCuenta":"","cuenta":"","clave":"3.3.22","nombre":"CONEXION PROVISIONAL"},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.1","nombre":"CASA CLUB"},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.2","nombre":"ACCESO"},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.4","nombre":"EQUIP. Y MOB."},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.5","nombre":"ALBERCA"},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.6","nombre":"AIRE ACOND."},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.7","nombre":"AMENIDADES"},{"partida":"Hard Cost","numSubpartida":"10","subpartida":"AREAS COMUNES","claveCuenta":"","cuenta":"","clave":"3.4.8","nombre":"COTO AMALFI"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"3.5.1","cuenta":"ETAPA 1 VIVIENDA","clave":"3.5.1.1","nombre":"SORRENTO 1"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"3.5.1","cuenta":"ETAPA 1 VIVIENDA","clave":"3.5.1.3","nombre":"POSITANO 1"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"3.5.2","cuenta":"ETAPA 2 VIVIENDA","clave":"3.5.2.2","nombre":"RAVELLO 2"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"3.5.2","cuenta":"ETAPA 2 VIVIENDA","clave":"3.5.2.3","nombre":"POSITANO 2"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"","cuenta":"","clave":"3.5.3","nombre":"IMPREVISTOS"},{"partida":"Hard Cost","numSubpartida":"11","subpartida":"EDIFICACION","claveCuenta":"","cuenta":"","clave":"3.5.4","nombre":"GARANTIAS"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.1","nombre":"HOA"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.2","nombre":"CONSUMO DE AGUA"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.4","nombre":"NOMINA TERCEROS"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.5","nombre":"EXTRAORD. CVE"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.6","nombre":"CONSUMO LUZ"},{"partida":"Hard Cost","numSubpartida":"12","subpartida":"INDIRECTOS DE CONSTRUCCION","claveCuenta":"","cuenta":"","clave":"7.1.7","nombre":"CONDICIONES GENERALES"},{"partida":"Costo de Venta","numSubpartida":"13","subpartida":"MARKETING","claveCuenta":"","cuenta":"","clave":"4.1","nombre":"DISEÑO Y PROMOCION"},{"partida":"Costo de Venta","numSubpartida":"13","subpartida":"MARKETING","claveCuenta":"","cuenta":"","clave":"4.2","nombre":"EQUIP. CASA MODELO"},{"partida":"Costo de Venta","numSubpartida":"13","subpartida":"MARKETING","claveCuenta":"","cuenta":"","clave":"4.3","nombre":"RENTA"},{"partida":"Costo de Venta","numSubpartida":"13","subpartida":"MARKETING","claveCuenta":"","cuenta":"","clave":"4.4","nombre":"CONSUMO LUZ"},{"partida":"Costo de Venta","numSubpartida":"14","subpartida":"VENTAS","claveCuenta":"","cuenta":"","clave":"5.1","nombre":"COMISION DE VENTAS"},{"partida":"Costo de Venta","numSubpartida":"15","subpartida":"CREDITOS","claveCuenta":"","cuenta":"","clave":"15.1","nombre":"MIFEL"},{"partida":"Costo de Venta","numSubpartida":"15","subpartida":"CREDITOS","claveCuenta":"","cuenta":"","clave":"15.2","nombre":"TRONCOSO"},{"partida":"Costo de Venta","numSubpartida":"15","subpartida":"CREDITOS","claveCuenta":"","cuenta":"","clave":"15.3","nombre":"SUNSET MONALISA CORP"}];
// Presupuesto por cuenta: {clave: monto} — se persiste en localStorage
let presupuestoCuentas = {};
let paqueteOrdenCSV = []; // Guarda el ORDEN EXACTO de paquetes del CSV cargado
let egresosCuentas = []; // [{id,clave,concepto,monto,fecha,etapa,nota}]

// ════════════════════════════════════════════════════════════════════════════════
// MÓDULO EGRESOS — Presupuestos, Órdenes de Compra, Consolidado
// ════════════════════════════════════════════════════════════════════════════════

// Cuentas fijas para EGRESOS
const CUENTAS_EGRESOS = [
  {id:'DIR', nombre:'Dirección', color:'#4f8fff'},
  {id:'CST', nombre:'Costos', color:'#10b981'},
  {id:'OBR', nombre:'Obra', color:'#f59e0b'}
];

// ESTRUCTURA DE DATOS - EGRESOS
let presupuestosEgresos = []; // [{id,clave,concepto,partida,subpartida,cuenta,lote,importe,tipo:'inicial'|'historico',fecha}]
let ordenesCompra = [];
// Modelo multi-concepto: [{id,numOC,fecha,proveedor,rfc,descripcion,iva,formaPago,fechaPago,
//   estatus:'borrador'|'revisada'|'autorizada'|'pagada',autorizadoPor,factura,notas,
//   items:[{id,concepto,cuentaClave,cuentaNom,partida,lote,importe,notasLinea}],
//   subtotal,ivaAmt,total}]
// Legacy compat: OC antiguas sin items[] se leen directamente por importe+cuenta+lote
let contratoISR = {};         // {contratoId: {tasa:10, aplicaRetension:true}}
let nEgresoPres = 1;
let nEgresoOC = 1;

// Calcular presupuesto disponible (overhead)
function presupuestoDisponible(){
  const inicial = presupuestosEgresos
    .filter(p => p.tipo === 'inicial')
    .reduce((a,p) => a + (p.importe || 0), 0);
  
  const ejecutado = ordenesCompra
    .filter(o => o.estatus !== 'pendiente')
    .reduce((a,o) => a + (o.importe || 0), 0);
  
  return inicial - ejecutado;
}

// ── Helper: importe total de una OC que aplica a un lote ─────────────────
function _ocImporteLote(oc, clave){
  const activo = ['autorizada','pagada'].includes(oc.estatus);
  if(!activo) return 0;
  if(oc.items && oc.items.length){
    return oc.items.filter(it => it.lote === clave).reduce((a,it) => a+(it.importe||0), 0);
  }
  // legacy (sin items)
  return oc.lote === clave ? (oc.importe||0) : 0;
}

// ── Helper: importe total de una OC por cuenta ────────────────────────────
function _ocImporteCuenta(oc, cuentaClave){
  const activo = ['autorizada','pagada'].includes(oc.estatus);
  if(!activo) return 0;
  if(oc.items && oc.items.length){
    return oc.items.filter(it => it.cuentaClave === cuentaClave).reduce((a,it) => a+(it.importe||0), 0);
  }
  // legacy
  return (oc.cuenta === cuentaClave || oc.subcuenta === cuentaClave) ? (oc.importe||0) : 0;
}

// Obtener egresos por lote
function egresosPorLote(clave){
  return ordenesCompra.reduce((a,oc) => a + _ocImporteLote(oc, clave), 0);
}

// Obtener egresos por cuenta
function egresosPorCuenta(cuenta){
  return ordenesCompra.reduce((a,oc) => a + _ocImporteCuenta(oc, cuenta), 0);
}

// Calcular ISR (retención) de contrato
function calcularISR(contratoId, monto){
  const isr = contratoISR[contratoId];
  if(!isr || !isr.aplicaRetension) return 0;
  return monto * (isr.tasa / 100);
}

// Agregar ISR a contrato
function setContratoISR(contratoId, tasa, aplica){
  contratoISR[contratoId] = {tasa, aplicaRetension: aplica};
  autoSave();
}

// Obtener total consolidado por lote
function consolidadoLote(clave){
  const est = estimaciones.filter(e => e.lote === clave);
  const estimacionesTotal = est.reduce((a,e) => a + estStats(e).montoCobrar, 0);
  const egresosTotal = egresosPorLote(clave);
  
  return {
    estimaciones: estimacionesTotal,
    egresos: egresosTotal,
    total: estimacionesTotal + egresosTotal
  };
}

// ════════════════════════════════════════════════════════════════════════════════
// UPLOAD CSV — PRESUPUESTOS Y ÓRDENES DE COMPRA
// ════════════════════════════════════════════════════════════════════════════════

// Upload presupuestos (CSV: clave, concepto, partida, subpartida, cuenta, lote, importe)
function handlePresupuestosFile(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const text = e.target.result;
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    
    if(lines.length < 2){
      alert('❌ CSV debe tener header + datos');
      return;
    }
    
    const header = lines[0].split(',').map(h => h.trim().toLowerCase());
    const idxClave = header.indexOf('clave');
    const idxConcepto = header.indexOf('concepto');
    const idxPartida = header.indexOf('partida');
    const idxSubpartida = header.indexOf('subpartida');
    const idxCuenta = header.indexOf('cuenta');
    const idxLote = header.indexOf('lote');
    const idxImporte = header.indexOf('importe');
    
    if([idxClave, idxConcepto, idxPartida, idxSubpartida, idxCuenta, idxLote, idxImporte].some(i => i < 0)){
      alert('❌ Faltan columnas: clave, concepto, partida, subpartida, cuenta, lote, importe');
      return;
    }
    
    let agregados = 0;
    for(let i = 1; i < lines.length; i++){
      const cols = lines[i].split(',').map(c => c.trim());
      if(cols.length < Math.max(...[idxClave, idxConcepto, idxPartida, idxSubpartida, idxCuenta, idxLote, idxImporte]) + 1) continue;
      
      const pres = {
        id: 'PRES' + (nEgresoPres++),
        clave: cols[idxClave],
        concepto: cols[idxConcepto],
        partida: cols[idxPartida],
        subpartida: cols[idxSubpartida],
        cuenta: cols[idxCuenta],
        lote: cols[idxLote],
        importe: parseFloat(cols[idxImporte]) || 0,
        tipo: 'inicial',
        fecha: new Date().toISOString().split('T')[0]
      };
      
      presupuestosEgresos.push(pres);
      agregados++;
    }
    
    autoSave();
    renderEgresos();
    toast(`✅ ${agregados} presupuestos importados`);
  };
  reader.readAsText(file);
}

// Upload Órdenes de Compra — redirige al nuevo parser multi-concepto
// (la función handleOCFile completa está definida más abajo junto al modal)

// Render módulo EGRESOS
function renderEgresos(){
  const presupuestoInicial = presupuestosEgresos
    .filter(p => p.tipo === 'inicial')
    .reduce((a,p) => a + (p.importe || 0), 0);

  // Gastos = OC en estado autorizada o pagada (costean al proyecto)
  const gastosTotal = ordenesCompra
    .filter(o => o.estatus === 'autorizada' || o.estatus === 'pagada')
    .reduce((a,o) => {
      if(o.items && o.items.length) return a + o.items.reduce((s,it)=>s+(it.importe||0),0);
      return a + (o.importe || 0); // legacy
    }, 0);

  const disponible = presupuestoInicial - gastosTotal;

  _setEl('egr-presupuesto', fmtP(presupuestoInicial));
  _setEl('egr-gastos',      fmtP(gastosTotal));
  _setEl('egr-disponible',  fmtP(disponible));
  _setEl('egr-ocs',         ordenesCompra.length);

  renderPresupuestos();
  renderOC();
  renderConsolidado();
}

// ════════════════════════════════════════════════════════════════════════════════
// EGRESOS — FUNCIONES DE UI
// ════════════════════════════════════════════════════════════════════════════════

// Cambiar pestaña
function switchEgresoTab(tab){
  document.querySelectorAll('#mod-compras .vtab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('#mod-compras [id^="egr-tab-"]').forEach(d => d.style.display = 'none');
  
  event?.target?.classList.add('active');
  const tabEl = document.getElementById('egr-tab-' + tab);
  if(tabEl) tabEl.style.display = 'block';
}

// Abrir upload presupuestos
function openPresupuestosUpload(){
  openMo('mo-presupuestos-upload');
}

// Abrir upload OC
function openOCUpload(){
  _ocImportData = null;
  document.getElementById('oc-upload-label').textContent = 'Arrastra el CSV o haz clic';
  document.getElementById('oc-upload-preview').style.display = 'none';
  document.getElementById('oc-upload-file').value = '';
  const btn = document.getElementById('oc-upload-confirm');
  if(btn){ btn.disabled=true; btn.style.opacity='.5'; }
  openMo('mo-oc-upload');
}

// Descargar plantilla presupuestos
function descargarPlantillaPresupuestos(){
  const template = 'clave,concepto,partida,subpartida,cuenta,lote,importe\n' +
    'P001,Ejemplo concepto,Soft Cost,Proyecto,DIR,POSITANO,50000\n' +
    'P002,Otro concepto,Hard Cost,Infraestructura,CST,POSITANO,75000';
  const blob = new Blob([template], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='plantilla_presupuestos.csv'; a.click();
  URL.revokeObjectURL(url);
}

// Plantilla CSV OC multi-concepto
function descargarPlantillaOC(){
  const header = 'NumOC,Fecha,Proveedor,RFC,Descripcion,IVA,FormaPago,FechaPago,Estatus,Factura,AutorizadoPor,Notas,Concepto,CuentaClave,Lote,Importe,NotasLinea';
  const rows = [
    // OC-001: 2 conceptos vivienda
    'OC-001,2026-01-15,Construcciones Riviera SA,RFC001,Trabajos de cimentación Etapa 2,exento,transferencia,2026-01-30,autorizada,FAC-2026-001,Arq. González,,Cimentación POS47,3.5.2,POS47,185000,',
    'OC-001,,,,,,,,,,,,Cimentación RAV30,3.5.2,RAV30,142000,Acero corrugado incluido',
    // OC-002: 1 concepto infraestructura general
    'OC-002,2026-01-22,Aceros del Pacífico,,Suministro varilla corrugada,16,transferencia,2026-02-05,pagada,FAC-2026-045,,,Varilla 3/8 y 1/2,3.3.8,,285000,Entrega en obra',
    // OC-003: Soft Cost sin lote
    'OC-003,2026-02-01,Consultoría 4S,,Estudio de mercado 2026,16,cheque,2026-02-28,autorizada,FAC-2026-022,,Gerencia,Estudio de demanda,2.1.9,,35000,',
    // OC-004: múltiples cuentas
    'OC-004,2026-02-10,Servicios Generales,,Indirectos enero-febrero,16,transferencia,,borrador,,,Nomina personal,6.1.10,,45000,',
    'OC-004,,,,,,,,,,,,Consumo luz,6.1.13,,8500,',
    'OC-004,,,,,,,,,,,,Combustible,6.1.15,,6200,Pickup y camión',
  ].join('\n');
  const blob = new Blob([header+'\n'+rows], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='plantilla_OC_RIVIERI.csv'; a.click();
  URL.revokeObjectURL(url);
  toast('Plantilla descargada');
}

// ── PARSEO CSV OC ─────────────────────────────────────────────────────────
let _ocImportData = null;
function handleOCFile(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try{
      const text = e.target.result;
      const lines = text.split(/\r?\n/).map(l=>l.trim()).filter(l=>l);
      if(lines.length < 2) throw new Error('Archivo vacío');
      const hdr = lines[0].split(',').map(h=>h.trim().toLowerCase().replace(/\s+/g,''));
      const idx = k => hdr.indexOf(k);
      const REQ = ['numoc','fecha','proveedor','concepto','cuentaclave','importe'];
      const miss = REQ.filter(k=>idx(k)<0);
      if(miss.length) throw new Error('Faltan columnas: '+miss.join(', '));

      const byOC = {};
      const orderOC = [];
      for(let i=1;i<lines.length;i++){
        const cols = _csvSplit(lines[i]);
        const g = k => (cols[idx(k)]||'').trim();
        const numOC = g('numoc'); if(!numOC) continue;
        if(!byOC[numOC]){
          byOC[numOC]={
            numOC, fecha:g('fecha'), proveedor:g('proveedor'), rfc:g('rfc'),
            descripcion:g('descripcion'), iva:g('iva')||'exento',
            formaPago:g('formapago'), fechaPago:g('fechapago'),
            estatus:g('estatus')||'borrador', factura:g('factura'),
            autorizadoPor:g('autorizadopor'), notas:g('notas'),
            items:[]
          };
          orderOC.push(numOC);
        }
        const imp = parseFloat(g('importe'))||0;
        const cClave = g('cuentaclave');
        const catEntry = CATALOGO_CUENTAS.find(c=>c.clave===cClave);
        byOC[numOC].items.push({
          concepto: g('concepto'),
          cuentaClave: cClave,
          cuentaNom: catEntry ? catEntry.nombre : cClave,
          partida: catEntry ? catEntry.partida : g('partida')||'',
          lote: g('lote')||'',
          importe: imp,
          notasLinea: g('notaslinea')||''
        });
      }

      const parsed = orderOC.map(k=>byOC[k]);
      _ocImportData = parsed;

      const nuevas = parsed.filter(p=>!ordenesCompra.some(o=>o.numOC===p.numOC)).length;
      const dup = parsed.length - nuevas;
      document.getElementById('oc-upload-label').textContent = `✅ ${file.name} — ${parsed.length} OC detectadas`;
      const pv = document.getElementById('oc-upload-preview');
      pv.style.display='block';
      pv.innerHTML =
        `<div style="display:flex;gap:16px;margin-bottom:6px">
          <span>📋 <strong>${parsed.length}</strong> OC · <strong>${parsed.reduce((a,p)=>a+p.items.length,0)}</strong> conceptos</span>
          <span style="color:var(--accent2)">✅ <strong>${nuevas}</strong> a importar</span>
          ${dup?`<span style="color:var(--text3)">⏭ <strong>${dup}</strong> duplicadas (se omiten)</span>`:''}
        </div>` +
        parsed.slice(0,6).map(p=>{
          const yaEx = ordenesCompra.some(o=>o.numOC===p.numOC);
          const clr = yaEx?'var(--text3)':'var(--accent2)';
          return `<div style="color:${clr}">${yaEx?'⏭':'✅'} ${p.numOC} · ${p.proveedor||'—'} · ${p.items.length} concepto(s) · ${p.fecha}</div>`;
        }).join('') + (parsed.length>6?`<div style="color:var(--text3)">… y ${parsed.length-6} más</div>`:'');

      const btn = document.getElementById('oc-upload-confirm');
      if(btn){ btn.disabled=nuevas===0; btn.style.opacity=nuevas>0?'1':'.5';
        btn.textContent=nuevas>0?`Importar ${nuevas} OC`:'Nada nuevo'; }
    } catch(err){
      document.getElementById('oc-upload-label').textContent='❌ '+err.message;
      console.error(err);
    }
  };
  reader.readAsText(file,'UTF-8');
}

function confirmarImportOC(){
  if(!_ocImportData) return;
  let imp=0, omi=0;
  _ocImportData.forEach(p=>{
    if(ordenesCompra.some(o=>o.numOC===p.numOC)){omi++;return;}
    const sub = p.items.reduce((a,it)=>a+(it.importe||0),0);
    const ivaR = p.iva==='16'?0.16:0;
    const ivaAmt = sub*ivaR;
    ordenesCompra.push({...p, id:'OC'+(nEgresoOC++), subtotal:sub, ivaAmt, total:sub+ivaAmt});
    imp++;
  });
  autoSave(); renderEgresos(); closeMo('mo-oc-upload');
  toast(`✅ ${imp} OC importadas${omi?`, ${omi} omitidas`:''}`);
}

// ══ MODAL OC MULTI-CONCEPTO ══════════════════════════════════════════════

let _ocItems = []; // items del modal en edición
let _ocItemId = 0;

// Construye el selector de cuentas del catálogo
function _buildCuentaSel(selectedClave='', rowId){
  const opts = CATALOGO_CUENTAS.map(c =>
    `<option value="${c.clave}" data-partida="${c.partida}" data-nom="${c.nombre.replace(/"/g,'&quot;')}" ${c.clave===selectedClave?'selected':''}>${c.partida} › ${c.clave} — ${c.nombre}</option>`
  ).join('');
  return `<select style="width:100%;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:3px 5px;color:var(--text);font-size:9px;outline:none" onchange="ocItemCuentaChange(${rowId},this)">${'<option value=\"\">— Cuenta —</option>'}${opts}</select>`;
}

function _buildLoteSel(selectedLote='', rowId){
  const lotOpts = lotes.map(l=>`<option value="${l.clave}" ${l.clave===selectedLote?'selected':''}>${l.clave}</option>`).join('');
  return `<select style="width:90px;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:3px 5px;color:var(--text);font-size:9px;outline:none" onchange="ocItemLoteChange(${rowId},this)"><option value="">— Gral —</option>${lotOpts}</select>`;
}

function renderOCItemsTable(){
  const tbody = document.getElementById('oc-items-tbody');
  if(!tbody) return;
  if(!_ocItems.length){
    tbody.innerHTML=`<tr><td colspan="5" style="padding:16px;text-align:center;color:var(--text3);font-size:10px">Sin conceptos — usa "+ Agregar concepto"</td></tr>`;
    ocRecalcTotals(); return;
  }
  tbody.innerHTML = _ocItems.map((it,i)=>`
    <tr style="border-bottom:1px solid rgba(255,255,255,.04)" id="oc-row-${it.id}">
      <td style="padding:5px 7px">
        <input type="text" value="${(it.concepto||'').replace(/"/g,'&quot;')}" placeholder="Descripción del concepto…"
          style="width:100%;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:4px 6px;color:var(--text);font-size:10px;outline:none"
          onblur="ocItemConceptoChange(${it.id},this.value)"/>
      </td>
      <td style="padding:5px 7px">${_buildCuentaSel(it.cuentaClave, it.id)}</td>
      <td style="padding:5px 7px">${_buildLoteSel(it.lote, it.id)}</td>
      <td style="padding:5px 7px">
        <input type="number" min="0" step="0.01" value="${it.importe||''}" placeholder="0.00"
          style="width:100%;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:4px 6px;color:var(--text);font-family:var(--mono);font-size:10px;text-align:right;outline:none"
          onblur="ocItemImporteChange(${it.id},this.value)"/>
      </td>
      <td style="padding:5px 4px;text-align:center">
        <button style="background:none;border:none;cursor:pointer;color:var(--text3);font-size:13px;line-height:1;padding:2px 4px" onclick="ocRemoveItem(${it.id})" title="Eliminar">✕</button>
      </td>
    </tr>`).join('');
  ocRecalcTotals();
}

function ocAddItem(){
  _ocItems.push({id:_ocItemId++, concepto:'', cuentaClave:'', cuentaNom:'', partida:'', lote:'', importe:0, notasLinea:''});
  renderOCItemsTable();
}
function ocRemoveItem(id){
  _ocItems = _ocItems.filter(it=>it.id!==id);
  renderOCItemsTable();
}
function ocItemConceptoChange(id,val){ const it=_ocItems.find(x=>x.id===id); if(it) it.concepto=val; }
function ocItemImporteChange(id,val){
  const it=_ocItems.find(x=>x.id===id); if(it){ it.importe=parseFloat(val)||0; ocRecalcTotals(); }
}
function ocItemCuentaChange(id,sel){
  const it=_ocItems.find(x=>x.id===id); if(!it) return;
  it.cuentaClave = sel.value;
  const opt = sel.options[sel.selectedIndex];
  it.cuentaNom = opt?.dataset?.nom||'';
  it.partida   = opt?.dataset?.partida||'';
}
function ocItemLoteChange(id,sel){
  const it=_ocItems.find(x=>x.id===id); if(it) it.lote=sel.value;
}
function ocRecalcTotals(){
  const sub = _ocItems.reduce((a,it)=>a+(it.importe||0),0);
  const iva = document.getElementById('oc-iva')?.value||'exento';
  const ivaR = iva==='16'?0.16:0;
  const ivaAmt = sub*ivaR;
  const total = sub+ivaAmt;
  const f = n=>n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
  const s=id=>document.getElementById(id);
  if(s('oc-tot-sub')) s('oc-tot-sub').textContent='$'+f(sub);
  if(s('oc-tot-iva')) s('oc-tot-iva').textContent='$'+f(ivaAmt);
  if(s('oc-tot-total')) s('oc-tot-total').textContent='$'+f(total);
}

function openOCMo(ocId=null){
  const today = new Date().toISOString().split('T')[0];
  _ocItems = []; _ocItemId = 0;
  ['oc-num','oc-fecha','oc-proveedor','oc-rfc','oc-descripcion',
   'oc-factura','oc-notas','oc-autorizado-por','oc-fecha-pago'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.value='';
  });
  document.getElementById('oc-fecha').value=today;
  document.getElementById('oc-iva').value='exento';
  document.getElementById('oc-estatus').value='borrador';
  document.getElementById('oc-forma-pago').value='';
  document.getElementById('mo-oc-edit-id').value='';
  document.getElementById('mo-oc-title').textContent='Nueva Orden de Compra';
  // Poblar filtro lotes si existe
  const loteFilter = document.getElementById('egr-oc-lote-filter');
  if(loteFilter && loteFilter.options.length<=1){
    lotes.forEach(l=>{ const o=document.createElement('option'); o.value=l.clave; o.textContent=l.clave; loteFilter.appendChild(o); });
  }

  if(ocId){
    const oc = ordenesCompra.find(o=>o.id===ocId);
    if(oc){
      document.getElementById('mo-oc-edit-id').value=ocId;
      document.getElementById('mo-oc-title').textContent='Editar OC '+oc.numOC;
      document.getElementById('oc-num').value=oc.numOC||'';
      document.getElementById('oc-fecha').value=oc.fecha||today;
      document.getElementById('oc-proveedor').value=oc.proveedor||'';
      document.getElementById('oc-rfc').value=oc.rfc||'';
      document.getElementById('oc-descripcion').value=oc.descripcion||oc.concepto||'';
      document.getElementById('oc-iva').value=oc.iva||'exento';
      document.getElementById('oc-estatus').value=oc.estatus||'borrador';
      document.getElementById('oc-forma-pago').value=oc.formaPago||'';
      document.getElementById('oc-fecha-pago').value=oc.fechaPago||'';
      document.getElementById('oc-factura').value=oc.factura||'';
      document.getElementById('oc-notas').value=oc.notas||'';
      document.getElementById('oc-autorizado-por').value=oc.autorizadoPor||'';
      // Cargar items — o crear uno si es OC legacy
      if(oc.items && oc.items.length){
        oc.items.forEach(it=>{ _ocItems.push({id:_ocItemId++, concepto:it.concepto||'', cuentaClave:it.cuentaClave||'', cuentaNom:it.cuentaNom||'', partida:it.partida||'', lote:it.lote||'', importe:it.importe||0, notasLinea:it.notasLinea||''}); });
      } else {
        // Legacy OC sin items
        _ocItems.push({id:_ocItemId++, concepto:oc.concepto||'', cuentaClave:oc.subcuenta||oc.cuenta||'', cuentaNom:'', partida:oc.partida||'', lote:oc.lote||'', importe:oc.importe||0, notasLinea:''});
      }
    }
  } else {
    document.getElementById('oc-num').value='OC-'+String(nEgresoOC).padStart(3,'0');
    _ocItems.push({id:_ocItemId++, concepto:'', cuentaClave:'', cuentaNom:'', partida:'', lote:'', importe:0, notasLinea:''});
  }
  renderOCItemsTable();
  openMo('mo-oc');
}

function saveOC(){
  const numOC = document.getElementById('oc-num')?.value.trim();
  const proveedor = document.getElementById('oc-proveedor')?.value.trim();
  if(!numOC||!proveedor){ toast('⚠️ N° OC y Proveedor son obligatorios'); return; }
  if(!_ocItems.length||!_ocItems.some(it=>it.importe>0)){ toast('⚠️ Agrega al menos un concepto con importe'); return; }

  const iva = document.getElementById('oc-iva').value;
  const ivaR = iva==='16'?0.16:0;
  const sub = _ocItems.reduce((a,it)=>a+(it.importe||0),0);
  const ivaAmt = sub*ivaR;
  const editId = document.getElementById('mo-oc-edit-id').value||'';

  const ocData = {
    id: editId||('OC'+(nEgresoOC++)),
    numOC, fecha:document.getElementById('oc-fecha').value||'',
    proveedor, rfc:document.getElementById('oc-rfc').value.trim()||'',
    descripcion:document.getElementById('oc-descripcion').value.trim()||'',
    iva, formaPago:document.getElementById('oc-forma-pago').value||'',
    fechaPago:document.getElementById('oc-fecha-pago').value||'',
    estatus:document.getElementById('oc-estatus').value||'borrador',
    factura:document.getElementById('oc-factura').value.trim()||'',
    autorizadoPor:document.getElementById('oc-autorizado-por').value.trim()||'',
    notas:document.getElementById('oc-notas').value.trim()||'',
    items: _ocItems.filter(it=>it.importe>0||it.concepto).map(it=>({...it})),
    subtotal:sub, ivaAmt, total:sub+ivaAmt,
    carga:new Date().toISOString()
  };

  if(editId){ const ix=ordenesCompra.findIndex(o=>o.id===editId); if(ix>=0) ordenesCompra[ix]=ocData; }
  else ordenesCompra.push(ocData);

  autoSave(); closeMo('mo-oc'); renderEgresos();
  toast(`✅ OC ${numOC} guardada`);
}

// ── RENDER TABLA OC ───────────────────────────────────────────────────────
function renderPresupuestos(){
  const tbody = document.getElementById('egr-presupuestos-tbody'); if(!tbody) return;
  tbody.innerHTML = presupuestosEgresos.map(p=>`
    <tr>
      <td style="font-size:9px;color:var(--text3)">${p.clave}</td>
      <td>${p.concepto}</td>
      <td style="font-size:9px;color:var(--text3)">${p.partida}</td>
      <td style="font-size:9px;color:var(--text3)">${p.subpartida}</td>
      <td><span style="background:rgba(45,212,160,.1);color:var(--accent2);font-size:8px;padding:2px 6px;border-radius:3px">${p.cuenta}</span></td>
      <td>${p.lote||'—'}</td>
      <td class="td-r">${fmtP(p.importe)}</td>
      <td><button class="edit-btn" onclick="deletePresupuesto('${p.id}')">🗑️</button></td>
    </tr>`).join('');
  const total=presupuestosEgresos.filter(p=>p.tipo==='inicial').reduce((a,p)=>a+(p.importe||0),0);
  _setEl('egr-pres-total',fmtP(total));
}

function renderOC(){
  const tbody = document.getElementById('egr-oc-tbody'); if(!tbody) return;
  const estatusF = document.getElementById('egr-oc-estatus-filter')?.value||'';
  const partidaF = document.getElementById('egr-oc-partida-filter')?.value||'';
  const loteF    = document.getElementById('egr-oc-lote-filter')?.value||'';

  let ocs = ordenesCompra.filter(oc=>{
    if(estatusF && oc.estatus!==estatusF) return false;
    if(partidaF){
      const partidas = oc.items?.length ? oc.items.map(it=>it.partida) : [oc.partida||''];
      if(!partidas.some(p=>p===partidaF)) return false;
    }
    if(loteF){
      const lts = oc.items?.length ? oc.items.map(it=>it.lote) : [oc.lote||''];
      if(!lts.some(l=>l===loteF)) return false;
    }
    return true;
  });

  const STAT = {
    borrador: {c:'rgba(74,86,110,.3)',t:'var(--text3)',l:'Borrador'},
    revisada: {c:'rgba(79,143,255,.15)',t:'var(--accent)',l:'Revisada'},
    autorizada:{c:'rgba(249,167,30,.15)',t:'var(--accent3)',l:'Autorizada'},
    pagada:   {c:'rgba(45,212,160,.12)',t:'var(--accent2)',l:'Pagada'}
  };

  let totSub=0, totIva=0, totTotal=0;
  tbody.innerHTML = ocs.map(oc=>{
    const sub = oc.subtotal || (oc.items?.reduce((a,it)=>a+(it.importe||0),0)) || oc.importe || 0;
    const ivaAmt = oc.ivaAmt || 0;
    const total = oc.total || sub+ivaAmt;
    totSub+=sub; totIva+=ivaAmt; totTotal+=total;
    const st = STAT[oc.estatus]||STAT.borrador;
    const nItems = oc.items?.length||1;
    // Lotes únicos asignados
    const lotesStr = oc.items?.length
      ? [...new Set(oc.items.filter(it=>it.lote).map(it=>it.lote))].join(', ')||'General'
      : (oc.lote||'General');
    // Collapse state
    const key = 'oc_'+oc.id;
    const isOpen = (typeof pdCollapsed[key]==='boolean') ? pdCollapsed[key] : false;

    const rows = [`<tr style="cursor:pointer" onclick="toggleOCRow('${oc.id}')">
      <td style="padding:7px 6px;text-align:center;font-size:11px;color:var(--text3)">${isOpen?'▾':'▸'}</td>
      <td class="td-clave">${_s(oc.numOC)}</td>
      <td style="font-size:10px;font-family:var(--mono);color:var(--text3)">${_s(oc.fecha)}</td>
      <td class="td-name" style="max-width:130px">${_s(oc.proveedor)}</td>
      <td style="font-size:10px;max-width:160px;color:var(--text2)">${_s(oc.descripcion||'—')}</td>
      <td style="font-size:9px;color:var(--text3)">${nItems} concepto${nItems>1?'s':''} · ${_s(lotesStr)}</td>
      <td class="td-r td-mono">${fmtP(sub)}</td>
      <td class="td-r td-mono" style="color:var(--accent2)">${fmtP(total)}</td>
      <td>
        <select class="fi" style="font-size:9px;padding:2px 5px;width:90px;background:${st.c};color:${st.t}"
          onchange="cambiarEstatusOC('${oc.id}',this.value)" onclick="event.stopPropagation()">
          ${Object.entries(STAT).map(([k,v])=>`<option value="${k}"${oc.estatus===k?' selected':''}
            ${(k==='autorizada'||k==='pagada')&&!isDir()?'disabled style="color:var(--text3)"':''}
          >${v.l}</option>`).join('')}
        </select>
      </td>
      <td onclick="event.stopPropagation()" style="white-space:nowrap;padding:4px 6px">
        <button class="edit-btn" onclick="openOCMo('${oc.id}')" title="Editar">✏️</button>
        <button class="edit-btn" style="margin-left:2px" onclick="deleteOC('${oc.id}')" title="Eliminar">🗑️</button>
      </td>
    </tr>`];

    // Rows de detalle de conceptos
    if(isOpen && oc.items?.length){
      rows.push(`<tr id="oc-det-${oc.id}"><td></td><td colspan="9" style="padding:0 8px 8px 28px">
        <table style="width:100%;border-collapse:collapse;background:rgba(0,0,0,.15);border-radius:5px;overflow:hidden">
          <thead><tr style="background:rgba(255,255,255,.03)">
            <th style="padding:5px 8px;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display);text-align:left">Concepto</th>
            <th style="padding:5px 8px;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display);text-align:left">Cuenta</th>
            <th style="padding:5px 8px;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Lote</th>
            <th style="padding:5px 8px;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display);text-align:right">Importe</th>
          </tr></thead>
          <tbody>${oc.items.map((it,ix)=>`
            <tr style="border-top:1px solid rgba(255,255,255,.03)">
              <td style="padding:5px 8px;font-size:10px;color:var(--text2)">${_s(it.concepto||'—')}</td>
              <td style="padding:5px 8px;font-size:9px;font-family:var(--mono);color:var(--accent)">${_s(it.cuentaClave||'—')} <span style="color:var(--text3)">${_s(it.cuentaNom||'')}</span></td>
              <td style="padding:5px 8px;font-size:9px;font-family:var(--mono);color:${it.lote?'var(--accent2)':'var(--text3)'}">${it.lote||'General'}</td>
              <td style="padding:5px 8px;text-align:right;font-family:var(--mono);font-size:10px;color:var(--accent3)">${fmtP(it.importe||0)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </td></tr>`);
    }
    return rows.join('');
  }).join('') || `<tr><td colspan="10" style="text-align:center;color:var(--text3);padding:28px;font-size:11px">Sin órdenes de compra — usa "+ Nueva OC"</td></tr>`;

  _setEl('egr-oc-subtotal', fmtP(totSub));
  _setEl('egr-oc-iva-total', fmtP(totIva));
  _setEl('egr-oc-total', fmtP(totTotal));

  // Poblar lote filter
  const loteFilter = document.getElementById('egr-oc-lote-filter');
  if(loteFilter && loteFilter.options.length<=1){
    lotes.forEach(l=>{ const o=document.createElement('option'); o.value=l.clave; o.textContent=l.clave; loteFilter.appendChild(o); });
  }
}

function toggleOCRow(ocId){
  const key='oc_'+ocId;
  pdCollapsed[key] = !pdCollapsed[key];
  renderOC();
}

function _s(v){ return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function cambiarEstatusOC(ocId, nuevoEstatus){
  const oc=ordenesCompra.find(o=>o.id===ocId); if(!oc) return;
  // Solo Dirección puede autorizar o marcar como pagada
  if((nuevoEstatus==='autorizada'||nuevoEstatus==='pagada') && !isDir()){
    toast('⛔ Solo Dirección puede autorizar u marcar como pagada una OC');
    renderEgresos(); // reset the select visually
    return;
  }
  // Solo Dirección puede revertir desde autorizada/pagada
  if((oc.estatus==='autorizada'||oc.estatus==='pagada') && !isDir()){
    toast('⛔ Solo Dirección puede cambiar el estatus de una OC autorizada o pagada');
    renderEgresos();
    return;
  }
  oc.estatus=nuevoEstatus; autoSave(); renderEgresos();
  toast(`OC ${oc.numOC} → ${nuevoEstatus}`);
}

// Renderizar CONSOLIDADO
function renderConsolidado(){
  const tbody = document.getElementById('egr-cons-tbody'); if(!tbody) return;
  const lotesCons = sortLotes(lotes).map(l=>l.clave).filter((v,i,a)=>a.indexOf(v)===i);
  tbody.innerHTML = lotesCons.map(lote=>{
    const cons=consolidadoLote(lote);
    const total=cons.estimaciones+cons.egresos;
    const presupuestoLote=presupuestoUnitario(lotes.find(l=>l.clave===lote)?.proto||'',lote);
    const avance=presupuestoLote>0?((total/presupuestoLote)*100).toFixed(1):0;
    return `<tr>
      <td style="font-weight:700">${lote}</td>
      <td class="td-r">${fmtP(cons.estimaciones)}</td>
      <td class="td-r">${fmtP(cons.egresos)}</td>
      <td class="td-r" style="font-weight:700">${fmtP(total)}</td>
      <td>
        <div style="display:flex;align-items:center;gap:6px">
          <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;min-width:60px">
            <div style="height:3px;border-radius:2px;width:${Math.min(100,avance)}%;background:var(--accent);transition:width .3s"></div>
          </div>
          <span style="font-size:9px;font-family:var(--mono);color:var(--text3)">${avance}%</span>
        </div>
      </td>
    </tr>`;
  }).join('');
}

// Eliminar presupuesto
function deletePresupuesto(presId){
  if(!confirm('¿Eliminar este presupuesto?')) return;
  presupuestosEgresos=presupuestosEgresos.filter(p=>p.id!==presId);
  autoSave(); renderEgresos(); toast('Presupuesto eliminado');
}

// Eliminar OC
function deleteOC(ocId){
  if(!confirm('¿Eliminar esta orden de compra?')) return;
  ordenesCompra=ordenesCompra.filter(o=>o.id!==ocId);
  autoSave(); renderEgresos(); toast('OC eliminada');
}

// ── URBANIZACIÓN — datos propios ──────────────────────────────────────────────
let contratosUrb = [];   // [{id,num,etapa,partida,contratista,rfc,monto,anticipo,fg,alcance,fi,ff,concepto}]
let estimacionesUrb = [];// [{id,num,etapaId,contratoId,contratista,fi,ff,iva,estado,items:[{cuentaClave,monto}]}]
let programasUrb = {};   // {etapaId: {fechaInicio, partidas:{clave:{fi,ff,sems,avFisico}}}}
let presUrb = {};        // {cuentaClave: monto}  — presupuesto por cuenta de urbanización
let nUrbContratoId = 1;
let nUrbEstId = 1;
function goModule(m){
  // Desactivar todos
  MODULES.forEach(x=>{
    const el=document.getElementById('mod-'+x); if(el) el.classList.remove('active');
    const np=document.getElementById('np-'+x);  if(np) np.classList.remove('active');
  });
  // np-home = botón RIVIERI → siempre desactivar primero
  document.getElementById('np-home')?.classList.remove('active');

  const el=document.getElementById('mod-'+m); if(el) el.classList.add('active');

  // Dashboard → activar np-home (el botón RIVIERI)
  if(m==='dashboard'){
    document.getElementById('np-home')?.classList.add('active');
  } else {
    document.getElementById('np-'+m)?.classList.add('active');
  }

  try { updateSidebar(); } catch(e){ console.warn('updateSidebar error:', e); }

  try {
    if(m==='dashboard')         renderDashboard();
    else if(m==='vivienda')     renderVivienda();
    else if(m==='urbanizacion') renderUrbanizacion();
    else if(m==='compras')      catRender();
    else if(m==='egresos')      renderModuloEgresos();
  } catch(e){
    console.error('Error al renderizar módulo "'+m+'":', e);
    const modEl = document.getElementById('mod-'+m);
    if(modEl){
      // Mostrar error visible en la UI en lugar de pantalla en blanco
      const errDiv = modEl.querySelector('.module-error') || document.createElement('div');
      errDiv.className = 'module-error';
      errDiv.style.cssText = 'margin:20px;padding:16px;background:rgba(240,96,96,.1);border:1px solid var(--danger);border-radius:8px;font-size:12px;color:var(--danger)';
      errDiv.textContent = '⚠️ Error al cargar el módulo: ' + e.message + '. Intenta recargar la página.';
      if(!modEl.querySelector('.module-error')) modEl.prepend(errDiv);
    }
  }
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
// ── SIDEBAR FIJO — funciones de actualización ────────────────────────────────
let sbNavOpen  = {vivienda:false, urbanizacion:false};
let sbEtapaLotesOpen = {E1:false, E2:true};
let activeLoteItem = null;

function initSidebar(){
  // Abrir E2 por defecto
  toggleSbEtapaLotes('E2', true);
}

function toggleSbNav(section){
  const wasOpen = sbNavOpen[section];
  // cerrar todos
  ['vivienda','urbanizacion'].forEach(s=>{
    sbNavOpen[s]=false;
    const sub=document.getElementById('sbns-'+s);
    const btn=document.getElementById('sbn-'+s);
    if(sub){sub.classList.remove('open');}
    if(btn){btn.classList.remove('open');}
  });
  if(!wasOpen){
    sbNavOpen[section]=true;
    const sub=document.getElementById('sbns-'+section);
    const btn=document.getElementById('sbn-'+section);
    if(sub) sub.classList.add('open');
    if(btn) btn.classList.add('open');
    // navegar al sub-módulo activo
    goSubModule(section, activeSubModule[section]||'presupuesto');
  }
}

// Cerrar nav-sub al click fuera
document.addEventListener('click',e=>{
  if(!e.target.closest('.sb-nav-btn')&&!e.target.closest('.sb-nav-sub')){
    ['vivienda','urbanizacion','areas'].forEach(s=>{
      sbNavOpen[s]=false;
      const sub=document.getElementById('sbns-'+s);
      const btn=document.getElementById('sbn-'+s);
      if(sub) sub.classList.remove('open');
      if(btn) btn.classList.remove('open');
    });
  }
});

function toggleSbEtapaLotes(etapaId, forceOpen){
  const isOpen = forceOpen !== undefined ? forceOpen : !sbEtapaLotesOpen[etapaId];
  sbEtapaLotesOpen[etapaId] = isOpen;
  const list = document.getElementById('sb-lotes-'+etapaId);
  const arr  = document.getElementById('sb-arr-'+etapaId);
  const hdr  = document.getElementById('sb-etapa-'+etapaId+'-hdr');
  if(list) list.style.display = isOpen ? 'block' : 'none';
  if(arr)  arr.classList.toggle('open', isOpen);
  if(hdr)  hdr.classList.toggle('open', isOpen);
}

function updateSidebar(){
  // Actualizar badges de etapas
  ['E1','E2'].forEach(etId=>{
    const lots = lotes.filter(l=>l.etapa===etId);
    const badge = document.getElementById('sb-badge-'+etId);
    const status = document.getElementById('sb-status-'+etId);
    const e = etapasViv.find(x=>x.id===etId);
    if(badge) badge.textContent = lots.length ? lots.length+' lotes' : 'lotes';
    if(status){
      if(e?.estado==='activa'){
        status.textContent='Activa';
        status.style.cssText='font-size:8px;padding:1px 5px;border-radius:5px;background:rgba(79,143,255,.15);color:var(--accent);font-family:var(--display);font-weight:600';
      } else {
        status.textContent='';
      }
    }
    // Actualizar lista de lotes
    const inner = document.getElementById('sb-lotes-inner-'+etId);
    if(!inner) return;
    if(!lots.length){
      inner.innerHTML=`<div style="padding:4px 10px;font-size:9px;color:var(--text3);opacity:.6">Sin lotes asignados</div>`;
      return;
    }
    inner.innerHTML = lots.map(l=>{
      const ejec = loteEjec(l.clave, l.proto);
      const catSB=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
      const cont = catSB ? catSB.data.reduce((s,r)=>s+r.cantidad*r.precio,0) : 0;
      const av   = pct(ejec, cont);
      const c    = pctColor(av);
      const pc   = protoColor(l.proto);
      const isActive = activeLoteItem === l.clave;
      const protoClass = PROTO_CLASS[l.proto]||'';
      return `<div class="sb-lote-item${isActive?' active':''}" onclick="sbSelectLote('${l.clave}','${l.proto}','${etId}')">
        <div class="sb-lote-dot" style="background:${pc}"></div>
        <span class="sb-lote-clave">${l.clave}</span>
        <span class="proto-tag ${protoClass}" style="font-size:7px">${l.proto.slice(0,3)}</span>
        <span class="sb-lote-pct" style="color:${c}">${cont>0?fmtPct(av):'—'}</span>
      </div>`;
    }).join('');
  });

  // Actualizar estado activo de nav buttons en sidebar
  // sbn-home = RIVIERI (dashboard), sbn-vivienda, sbn-urbanizacion, sbn-compras, sbn-egresos
  const dashActive = document.getElementById('mod-dashboard')?.classList.contains('active');
  const sbnHome = document.getElementById('sbn-home');
  if(sbnHome) sbnHome.classList.toggle('active', dashActive);
  ['vivienda','urbanizacion','compras','egresos'].forEach(m=>{
    const btn=document.getElementById('sbn-'+m);
    if(btn) btn.classList.toggle('active', document.getElementById('mod-'+m)?.classList.contains('active'));
  });
  // Sub-botones activos
  ['viv','urb'].forEach(prefix=>{
    ['presupuesto','programacion','estimaciones'].forEach(sub=>{
      const btn=document.getElementById(`ssb-${prefix}-${sub}`);
      const section=prefix==='viv'?'vivienda':'urbanizacion';
      if(btn) btn.classList.toggle('active', activeSubModule[section]===sub && document.getElementById('mod-'+section)?.classList.contains('active'));
    });
  });
  // sb-viv-cnt (si existe)
  const cnt=document.getElementById('sb-viv-cnt');
  if(cnt) cnt.textContent=lotes.length+' lotes';
}

function sbSelectLote(clave, proto, etapaId){
  activeLoteItem  = clave;
  presEtapaFiltro = etapaId;
  activeEtapaId   = etapaId;
  if(!sbEtapaLotesOpen[etapaId]) toggleSbEtapaLotes(etapaId, true);
  goSubModule('vivienda','presupuesto');
  openPresLoteDet(clave);
  updateSidebar();
}

function updateSB(m){ updateSidebar(); } // compatibilidad


function renderVivienda(){
  const sub = activeSubModule['vivienda'] || 'presupuesto';

  // Mostrar el sub-módulo activo
  ['presupuesto','programacion','estimaciones'].forEach(s=>{
    const el  = document.getElementById('viv-sub-'+s);
    const tab = document.getElementById('vt-viv-'+s);
    if(el){
      el.style.display = s===sub ? 'block' : 'none';
      el.classList.toggle('active', s===sub);
    }
    if(tab) tab.classList.toggle('active', s===sub);
  });

  // Renderizar el sub-módulo activo
  if(sub==='presupuesto')       renderPresupuesto();
  else if(sub==='programacion') renderProgramacion();
  else if(sub==='estimaciones') renderEstimaciones();

  // Sidebar
  const cnt=document.getElementById('sb-viv-cnt');
  if(cnt) cnt.textContent=lotes.length+' lotes';
}

function renderAll(){
  const safe = (fn, name) => { try { fn(); } catch(e) { console.warn('renderAll → '+name+' error:', e); } };
  safe(renderDashboard,    'renderDashboard');
  safe(renderVivienda,     'renderVivienda');
  safe(renderPresupuesto,  'renderPresupuesto');
  safe(renderEstimaciones, 'renderEstimaciones');
  safe(renderUrbanizacion, 'renderUrbanizacion');
  safe(updateSidebar,      'updateSidebar');
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════════════════
// GRÁFICOS DEL DASHBOARD — Chart.js
// ════════════════════════════════════════════════════════════════════════════════

let chartInstances = {};

function initDashboardCharts(){
  if(typeof Chart === 'undefined') return; // Chart.js no cargado
  
  // Destruir gráficos previos
  Object.values(chartInstances).forEach(c=>c.destroy?.());
  chartInstances = {};
  
  // Renderizar gráficos
  renderChartPresupuesto();
  renderChartEtapas();
  renderChartEgresos();
  renderChartComparativa();
}

function renderChartPresupuesto(){
  const ctx = document.getElementById('chartPresupuesto')?.getContext('2d');
  if(!ctx) return;
  
  const presE0 = _urbPresupuestoEtapa('E0');
  const presE1 = 0; // Vivienda E1 no en urbPresConceptos
  const presE2 = _urbPresupuestoEtapa('E2')||0;
  
  const ejE0 = _urbEstimadoEtapa('E0');
  const ejE2 = _urbEstimadoEtapa('E2');
  
  chartInstances.presupuesto = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['E0 (Común)', 'E2 (Vivienda)'],
      datasets: [
        {
          label: 'Presupuestado',
          data: [presE0, presE2],
          backgroundColor: 'rgba(79,143,255,0.8)',
          borderColor: 'rgba(79,143,255,1)',
          borderWidth: 1
        },
        {
          label: 'Ejecutado',
          data: [ejE0, ejE2],
          backgroundColor: 'rgba(45,212,160,0.8)',
          borderColor: 'rgba(45,212,160,1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } }
      },
      scales: {
        y: {
          ticks: { callback: v => '$'+fmtMoneyCort(v), font: { size: 10 } },
          border: { display: false }
        },
        x: { ticks: { font: { size: 10 } } }
      }
    }
  });
}

function renderChartEtapas(){
  const ctx = document.getElementById('chartEtapas')?.getContext('2d');
  if(!ctx) return;
  
  const etapas = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5'];
  const data = etapas.map(e=>{
    const pres = _urbPresupuestoEtapa(e);
    const ejec = _urbEstimadoEtapa(e);
    return pres>0 ? (ejec/pres)*100 : 0;
  });
  const labels = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5'];
  
  chartInstances.etapas = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: '% Avance',
        data,
        backgroundColor: data.map(v=>pctColor(v)),
        borderColor: 'transparent',
        borderWidth: 0
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          max: 100,
          ticks: { callback: v => v+'%', font: { size: 10 } }
        }
      }
    }
  });
}

function renderChartEgresos(){
  const ctx = document.getElementById('chartEgresos')?.getContext('2d');
  if(!ctx) return;

  const borradores  = ordenesCompra.filter(o=>o.estatus==='borrador'||o.estatus==='revisada').length;
  const autorizadas = ordenesCompra.filter(o=>o.estatus==='autorizada').length;
  const pagadas     = ordenesCompra.filter(o=>o.estatus==='pagada').length;

  chartInstances.egresos = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Borrador/Revisada', 'Autorizada', 'Pagada'],
      datasets: [{
        data: [borradores, autorizadas, pagadas],
        backgroundColor: ['rgba(74,86,110,0.7)', 'rgba(249,167,30,0.8)', 'rgba(45,212,160,0.8)'],
        borderColor: ['#4a566e', '#f9a71e', '#2dd4a0'],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } }
      }
    }
  });
}

function renderChartComparativa(){
  const ctx = document.getElementById('chartComparativa')?.getContext('2d');
  if(!ctx) return;
  
  // Vivienda: E1 + E2
  const lotesE1 = lotes.filter(l=>l.etapa==='E1');
  const vivE1 = lotesE1.reduce((a,l)=>a+((l.gastoReal||0)+egresosPorLote(l.clave)),0);
  
  const lotesE2 = lotes.filter(l=>l.etapa==='E2'&&!l.bloqueado);
  const catE2 = lotesE2.flatMap(l=>getCatalogoPara(l.clave,l.proto));
  const vivE2 = estimaciones.reduce((a,e)=>{
    const cat=getCatalogoPara(e.lote,e.proto);
    return a+e.items.reduce((b,it)=>{const c=cat.find(x=>x._id===it.cid);return b+(c?it.cantEjec*c.precio:0);},0);
  },0);
  
  const vivTotal = vivE1 + vivE2;
  
  // Urbanización: E0 + E2
  const urbE0 = _urbEstimadoEtapa('E0');
  const urbE2 = _urbEstimadoEtapa('E2');
  const urbTotal = urbE0 + urbE2;
  
  chartInstances.comparativa = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['E0 Común', 'E1', 'E2', 'Total'],
      datasets: [
        {
          label: 'Vivienda',
          data: [0, vivE1, vivE2, vivTotal],
          borderColor: 'rgba(45,212,160,1)',
          backgroundColor: 'rgba(45,212,160,0.1)',
          borderWidth: 2,
          fill: true
        },
        {
          label: 'Urbanización',
          data: [urbE0, 0, urbE2, urbTotal],
          borderColor: 'rgba(79,143,255,1)',
          backgroundColor: 'rgba(79,143,255,0.1)',
          borderWidth: 2,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } }
      },
      scales: {
        r: {
          ticks: { callback: v => '$'+fmtMoneyCort(v), font: { size: 9 } }
        }
      }
    }
  });
}

function fmtMoneyCort(n){
  if(n>=1000000) return (n/1000000).toFixed(1)+'M';
  if(n>=1000) return (n/1000).toFixed(0)+'K';
  return n.toFixed(0);
}

function renderDashboard(){
  // Banner setup
  const banner = document.getElementById('setup-banner');
  if(banner) banner.style.display = lotes.length === 0 ? 'block' : 'none';

  // Ocultar sub-vista detalle si está abierta
  const det=document.getElementById('gen-etapa-det');
  if(det) det.style.display='none';

  // ── Etapa 0: Infraestructura Común ──────────────────────────────────
  const presE0 = _urbPresupuestoEtapa('E0');
  const ejE0   = _urbEstimadoEtapa('E0');
  const avE0   = presE0>0?ejE0/presE0*100:0;
  const nCtas  = _urbConceptosEtapa('E0').length;
  _setEl('e0-pres',   presE0>0?fmtP(presE0):'Sin presupuesto');
  _setEl('e0-ejec',   ejE0>0?fmtP(ejE0):'$0.00');
  _setEl('e0-pct',    fmtPct(avE0));
  _setEl('e0-cuentas',nCtas+' conceptos');
  const b0=document.getElementById('e0-bar');
  if(b0){b0.style.width=avE0.toFixed(1)+'%';b0.style.background=pctColor(avE0);}

  // ── Etapa 1: Vivienda terminada + Urbanización ───────────────────────
  const lotesE1   = lotes.filter(l=>l.etapa==='E1');
  const vivE1     = lotesE1.reduce((a,l)=>a+((l.gastoReal||0)+egresosPorLote(l.clave)),0);
  const urbE1     = _urbEstimadoEtapa('E1');
  const presVivE1 = lotesE1.flatMap(l=>getCatalogoPara(l.clave,l.proto)).reduce((a,c)=>a+c.cantidad*c.precio,0);
  const avE1      = presVivE1>0?vivE1/presVivE1*100:vivE1>0?100:0;
  _setEl('e1-viv',       vivE1>0?fmtP(vivE1):'—');
  _setEl('e1-urb',       urbE1>0?fmtP(urbE1):'—');
  _setEl('e1-pct',       avE1>0?fmtPct(avE1):'—');
  _setEl('e1-nlotes',    lotesE1.length+' lotes');
  _setEl('e1-lotes-sub', lotesE1.length+' lotes · POSITANO + SORRENTO');
  const b1=document.getElementById('e1-bar');
  if(b1){b1.style.width=Math.min(100,avE1).toFixed(1)+'%';}

  // ── Etapa 2: Vivienda activa + Urbanización ──────────────────────────
  const lotesE2   = lotes.filter(l=>l.etapa==='E2'&&!l.bloqueado);
  const catE2     = lotesE2.flatMap(l=>getCatalogoPara(l.clave,l.proto));
  const presVivE2 = catE2.reduce((a,c)=>a+c.cantidad*c.precio,0);
  const vivE2     = estimaciones.reduce((a,e)=>{
    const cat=getCatalogoPara(e.lote,e.proto);
    return a+e.items.reduce((b,it)=>{const c=cat.find(x=>x._id===it.cid);return b+(c?it.cantEjec*c.precio:0);},0);
  },0);
  const urbE2     = _urbEstimadoEtapa('E2');
  const avE2      = presVivE2>0?vivE2/presVivE2*100:0;
  // Contratado E2: suma de montos de contratos de lotes E2
  const contratadoE2 = contratos
    .filter(c=>lotesE2.some(l=>l.clave===c.lote))
    .reduce((a,c)=>a+(c.monto||0),0);
  _setEl('e2-viv',        vivE2>0?fmtP(vivE2):'$0.00');
  _setEl('e2-urb',        urbE2>0?fmtP(urbE2):'—');
  _setEl('e2-pct',        fmtPct(avE2));
  _setEl('e2-ests',       estimaciones.length+' est.');
  _setEl('e2-contratado', contratadoE2>0?fmtP(contratadoE2):'—');
  _setEl('e2-lotes-sub',  lotesE2.length+' lotes activos · POSITANO + RAVELLO');
  const b2=document.getElementById('e2-bar');
  if(b2){b2.style.width=avE2.toFixed(1)+'%';b2.style.background=pctColor(avE2);}

  // ── KPIs globales — 5 tarjetas ────────────────────────────────────────
  const totPres       = presE0 + presVivE1 + presVivE2 + _urbPresupuestoEtapa('E1') + _urbPresupuestoEtapa('E2');
  const totContratado = contratos.reduce((a,c)=>a+(c.monto||0),0);
  const totEjec       = ejE0 + vivE1 + urbE1 + vivE2 + urbE2;
  // Pagado: OC en estado pagada (por lote o general)
  const totPagado     = ordenesCompra
    .filter(o=>o.estatus==='pagada')
    .reduce((a,o)=>{
      if(o.items&&o.items.length) return a+o.items.reduce((s,it)=>s+(it.importe||0),0);
      return a+(o.importe||0);
    },0);
  const saldo         = Math.max(0, totPres - totEjec);
  const avG           = totPres>0?totEjec/totPres*100:0;

  _setEl('dk1',           fmtP(totPres));
  _setEl('dk1s',          'E0 · E1 · E2 · Vivienda + Urb.');
  _setEl('dk-contratado', totContratado>0?fmtP(totContratado):'—');
  _setEl('dk-contratado-s', contratos.length+' contratos');
  _setEl('dk2',           fmtP(totEjec));
  _setEl('dk2s',          estimaciones.length+' est. · '+contratos.length+' contratos');
  _setEl('dk-pagado',     totPagado>0?fmtP(totPagado):'—');
  _setEl('dk4',           fmtP(saldo));

  const b=document.getElementById('dk3bar');
  if(b){b.style.width=avG.toFixed(1)+'%';b.style.background=pctColor(avG);}
}

function etapaCard(e, tipo){
  const isViv=tipo==='viv';
  const lots=isViv?lotesDeEtapa(e.id):[];
  const ejec=lots.reduce((a,l)=>a+loteEjec(l.clave,l.proto),0);
  const cont=lots.reduce((a,l)=>{
    const catE=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
    const pu=catE?catE.data.reduce((s,r)=>s+r.cantidad*r.precio,0):0;
    return a+pu;
  },0);
  const av=pct(ejec,cont);
  const isActiva=e.estado==='activa';
  const badgeClass=isViv?(isActiva?'eb-a':'eb-p'):(isActiva?'eb-au':'eb-p');
  const badgeLabel=e.estado==='inactiva'?'Inactiva':isActiva?'Activa':'Pendiente';
  const borderClass=isViv?(isActiva?'activa':''):(isActiva?'activa-urb':'');
  const numLotes=lots.length||e.placeholder;
  const color=isViv?'var(--accent)':'var(--accent3)';
  const clickFn=isViv?`onclick="goEtapa('${e.id}')"`:'' ;
  return `<div class="etapa-card ${borderClass} ${!lots.length&&!isActiva?'etapa-placeholder':''}" ${clickFn}>
    <div class="etapa-card-top">
      <div class="etapa-card-num">${e.nombre}</div>
      <span class="etapa-card-badge ${badgeClass}">${badgeLabel}</span>
    </div>
    <div class="etapa-card-lotes">${numLotes} ${isViv?'lotes':'unidades'}</div>
    <div class="etapa-card-monto" style="color:${isActiva?color:'var(--text3)'}">
      ${cont>0?fmtP(ejec):'—'}
    </div>
    <div class="etapa-card-saldo">${cont>0?'Saldo: '+fmtP(cont-ejec):'Por definir'}</div>
    <div class="etapa-card-bar-track">
      <div class="etapa-card-bar-fill" style="width:${av.toFixed(1)}%;background:${isViv?pctColor(av):'var(--accent3)'}"></div>
    </div>
    <div class="etapa-card-pct" style="color:${cont>0?pctColor(av):'var(--text3)'}">
      ${cont>0?fmtPct(av):'—'}
    </div>
  </div>`;
}

// ── VIVIENDA ──────────────────────────────────────────────────────────────────

// ─── PRESUPUESTO ─────────────────────────────────────────────────────────────
let pdGroupBy = 'paquete'; // 'paquete' | 'contratista'
let pdCollapsed = {};      // key → bool

function setPdGroupBy(mode){
  pdGroupBy = mode;
  document.getElementById('pd-grp-paquete').classList.toggle('active', mode==='paquete');
  document.getElementById('pd-grp-contratista').classList.toggle('active', mode==='contratista');
  if(presLoteActivo) renderPresLoteDet(presLoteActivo);
}

function fmtFechaDoc(s){
  if(!s||s==='—') return '—';
  try{const[y,m,d]=String(s).slice(0,10).split('-');
    return String(d).padStart(2,'0')+'/'+String(m).padStart(2,'0')+'/'+y;}
  catch(e){return String(s);}
}
function fmtFechaExp(s){ return fmtFechaDoc(s); }

function renderEstimaciones(){
  // ── KPIs GLOBALES ────────────────────────────────────────────────────────────
  const totalContratos = contratos.length;
  const totalEstimaciones = estimaciones.length;
  const cobradoGlobal = estimaciones.reduce((a,e)=>a+estStats(e).montoCobrar, 0);
  const avgAvance = totalEstimaciones > 0
    ? estimaciones.reduce((a,e)=>a+estStats(e).avPct, 0) / totalEstimaciones : 0;

  const ekC = document.getElementById('ek-contratos');
  const ekE = document.getElementById('ek-ests');
  const ekCo = document.getElementById('ek-cobrado');
  const ekAv = document.getElementById('ek-avance');
  const ekBar = document.getElementById('ek-av-bar');
  if(ekC)   ekC.textContent = totalContratos;
  if(ekE)   ekE.textContent = totalEstimaciones;
  if(ekCo)  ekCo.textContent = fmtP(cobradoGlobal);
  if(ekAv)  ekAv.textContent = fmtPct(avgAvance);
  if(ekBar){ 
    ekBar.style.width = avgAvance.toFixed(1)+'%'; 
    ekBar.style.background = pctColor(avgAvance); 
  }

  // ── RENDERIZAR CONTRATOS AGRUPADOS POR LOTE ──────────────────────────
  const containerContratos = document.getElementById('contratos-detalle-container');
  const emptyContratos = document.getElementById('contratos-empty');
  
  if(!contratos.length){
    if(containerContratos) containerContratos.innerHTML = '';
    if(emptyContratos) emptyContratos.style.display = 'block';
  } else {
    if(emptyContratos) emptyContratos.style.display = 'none';

    // Agrupar contratos por lote, ordenados por clave de lote
    const loteKeys = [...new Set(contratos.map(c=>c.lote))].sort((a,b)=>
      String(a||'').localeCompare(String(b||''),'es',{numeric:true})
    );

    let html = '';

    loteKeys.forEach(loteClave => {
      const contratosLote = contratos.filter(c=>c.lote===loteClave);
      const loteObj = lotes.find(l=>l.clave===loteClave);
      const lotePresup = loteObj ? (catalogos.find(c=>c.lotesAsignados?.includes(loteClave))?.data.reduce((a,r)=>a+r.cantidad*r.precio,0)||0) : 0;
      const loteCobrado = contratosLote.reduce((a,ct)=>{
        const ests = estimaciones.filter(e=>e.contratoId===ct.id);
        return a + ests.reduce((s,e)=>s+estStats(e).montoCobrar,0);
      },0);
      const loteContratado = contratosLote.reduce((a,ct)=>a+(ct.monto||0),0);
      const loteAv = pct(loteCobrado, loteContratado);
      const loteKey = 'lote_grp_'+loteClave;
      const loteOpen = pdCollapsed[loteKey] !== false;

      // Header de lote
      html += `<div style="margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:8px;padding:8px 14px;background:var(--bg3);border:1px solid var(--border2);border-radius:${loteOpen?'8px 8px 0 0':'8px'};cursor:pointer;user-select:none"
             onclick="togglePresEtapa('${loteKey}')">
          <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${loteOpen?90:0}deg);width:10px">▶</span>
          <span style="font-family:var(--mono);font-size:13px;font-weight:800;color:var(--accent)">${loteClave}</span>
          ${loteObj?`<span class="proto-tag ${PROTO_CLASS[loteObj.proto]||''}">${loteObj.proto}</span>`:''}
          <span style="font-size:9px;color:var(--text3);margin-left:4px">${contratosLote.length} contrato${contratosLote.length!==1?'s':''}</span>
          <div style="margin-left:auto;display:flex;gap:16px;align-items:center">
            ${lotePresup>0?`<div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Presupuesto</div><div style="font-family:var(--mono);font-size:11px;color:var(--text3)">${fmtP(lotePresup)}</div></div>`:''}
            <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Contratado</div><div style="font-family:var(--mono);font-size:11px;color:var(--accent)">${fmtP(loteContratado)}</div></div>
            <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Estimado</div><div style="font-family:var(--mono);font-size:11px;color:var(--accent2)">${fmtP(loteCobrado)}</div></div>
            <div style="display:flex;flex-direction:column;gap:3px;align-items:flex-end">
              <div style="width:70px;height:3px;background:var(--bg);border-radius:2px">
                <div style="height:3px;border-radius:2px;width:${Math.min(100,loteAv).toFixed(1)}%;background:${pctColor(loteAv)}"></div>
              </div>
              <span style="font-family:var(--mono);font-size:9px;font-weight:700;color:${pctColor(loteAv)}">${fmtPct(loteAv)}</span>
            </div>
          </div>
        </div>`;

      if(loteOpen){
        html += `<div style="border:1px solid var(--border2);border-top:none;border-radius:0 0 8px 8px;overflow:hidden">`;

        contratosLote.forEach(contrato => {
          const estsDelContrato = estimaciones.filter(e => e.contratoId === contrato.id);
          const montoContrato = contrato.monto;
          const anticipoContrato = contrato.anticipo || 0;
          const cobradoContrato = estsDelContrato.reduce((a,e) => a + estStats(e).montoCobrar, 0);
          const avanceContrato = pct(cobradoContrato, montoContrato);
          const saldoContrato = montoContrato - cobradoContrato;
          const colorAvance = pctColor(avanceContrato);
          const collapseKey = 'est_contrato_' + contrato.id;
          const isOpen = pdCollapsed[collapseKey] !== false;

          html += `
          <div style="margin-bottom:0">
            <div style="background:var(--bg2);border-bottom:1px solid var(--border);overflow:hidden">
              <!-- Fila superior -->
              <div style="display:flex;align-items:center;gap:8px;padding:9px 12px;cursor:pointer;user-select:none"
                   onclick="togglePresEtapa('${collapseKey}')">
                <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px;flex-shrink:0">▶</span>
                <div style="flex:1;min-width:0">
                  <div style="font-family:var(--display);font-size:11px;font-weight:800;color:var(--text)">
                    ${contrato.num} — <span style="color:var(--text2);font-weight:600">${contrato.contratista}</span>
                  </div>
                  <div style="display:flex;gap:8px;margin-top:2px;flex-wrap:wrap">
                    ${contrato.fi?`<span style="font-size:9px;color:var(--text3)">${contrato.fi} – ${contrato.ff||'…'}</span>`:''}
                    ${estsDelContrato.length?`<span style="font-size:9px;color:var(--text3)">${estsDelContrato.length} estimación${estsDelContrato.length>1?'es':''}</span>`:'<span style="font-size:9px;color:var(--text3)">Sin estimaciones</span>'}
                  </div>
                </div>
                <div style="flex:0 0 100px;display:flex;flex-direction:column;gap:3px;align-items:flex-end">
                  <div style="width:100%;height:3px;background:var(--bg3);border-radius:2px">
                    <div style="height:3px;border-radius:2px;width:${Math.min(100,avanceContrato).toFixed(1)}%;background:${colorAvance}"></div>
                  </div>
                  <span style="font-family:var(--mono);font-size:10px;font-weight:700;color:${colorAvance}">${fmtPct(avanceContrato)}</span>
                </div>
                <div style="display:flex;gap:3px;flex-shrink:0" onclick="event.stopPropagation()">
                  <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" onclick="exportarCaratulaContrato('${contrato.id}')" title="Carátula">📄</button>
                  <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" onclick="exportarDesgloseContrato('${contrato.id}')" title="Desglose">📊</button>
                  ${anticipoContrato>0?`<button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" onclick="exportarSolicitudAnticipo('${contrato.id}')" title="Anticipo">💰</button>`:''}
                  <button class="btn btn-danger btn-sm" style="font-size:9px;padding:3px 6px" onclick="event.stopPropagation();deleteContratoWithValidation('${contrato.id}','${contrato.num}','${contrato.lote}')">🗑️</button>
                </div>
              </div>
              <!-- KPIs siempre visibles -->
              <div style="display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--border);background:rgba(0,0,0,.12)">
                <div style="padding:7px 12px;border-right:1px solid var(--border)">
                  <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Importe contrato</div>
                  <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--text)">${fmtP(montoContrato)}</div>
                </div>
                <div style="padding:7px 12px;border-right:1px solid var(--border)">
                  <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Anticipo</div>
                  <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent3)">${fmtP(anticipoContrato)}</div>
                  ${anticipoContrato>0?`<div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${((anticipoContrato/montoContrato)*100).toFixed(0)}%</div>`:'<div style="font-size:8px;color:var(--text3)">Sin anticipo</div>'}
                </div>
                <div style="padding:7px 12px;border-right:1px solid var(--border)">
                  <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Estimado acum.</div>
                  <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent2)">${fmtP(cobradoContrato)}</div>
                  <div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${estsDelContrato.length} est.</div>
                </div>
                <div style="padding:7px 12px;border-right:1px solid var(--border)">
                  <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Por estimar</div>
                  <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:${saldoContrato<=0?'var(--accent2)':'var(--accent)'}">${fmtP(Math.max(0,saldoContrato))}</div>
                  ${saldoContrato<=0?`<div style="font-size:8px;color:var(--accent2)">✓ Completo</div>`:`<div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${(100-avanceContrato).toFixed(1)}% rest.</div>`}
                </div>
                <div style="padding:7px 12px">
                  <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">% Avance</div>
                  <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:${colorAvance}">${fmtPct(avanceContrato)}</div>
                  <div style="height:3px;background:var(--bg3);border-radius:2px;margin-top:5px">
                    <div style="height:3px;border-radius:2px;width:${Math.min(100,avanceContrato).toFixed(1)}%;background:${colorAvance}"></div>
                  </div>
                </div>
              </div>
            </div>`;
      
      // Encabezado del contrato (colapsable)
      html += `
      <div style="margin-bottom:12px">
        <div style="background:var(--bg2);border:1px solid var(--border);border-radius:${isOpen?'9px 9px 0 0':'9px'};overflow:hidden">

          <!-- Fila superior: identidad del contrato + acciones -->
          <div style="display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;user-select:none"
               onclick="togglePresEtapa('${collapseKey}')">
            <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px;flex-shrink:0">▶</span>
            <div style="flex:1;min-width:0">
              <div style="font-family:var(--display);font-size:12px;font-weight:800;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                ${contrato.num} — <span style="color:var(--text2);font-weight:600">${contrato.contratista}</span>
              </div>
              <div style="display:flex;gap:8px;margin-top:2px;flex-wrap:wrap">
                <span style="font-size:9px;font-family:var(--mono);color:var(--accent);font-weight:700">${contrato.lote}</span>
                <span style="font-size:9px;color:var(--text3)">${contrato.proto||''}</span>
                ${contrato.fi?`<span style="font-size:9px;color:var(--text3)">${contrato.fi} – ${contrato.ff||'…'}</span>`:''}
                ${estsDelContrato.length?`<span style="font-size:9px;color:var(--text3)">${estsDelContrato.length} estimación${estsDelContrato.length>1?'es':''}</span>`:'<span style="font-size:9px;color:var(--text3)">Sin estimaciones</span>'}
              </div>
            </div>
            <!-- Barra de avance inline -->
            <div style="flex:0 0 100px;display:flex;flex-direction:column;gap:3px;align-items:flex-end">
              <div style="width:100%;height:3px;background:var(--bg3);border-radius:2px">
                <div style="height:3px;border-radius:2px;width:${Math.min(100,avanceContrato).toFixed(1)}%;background:${colorAvance};transition:width .4s"></div>
              </div>
              <span style="font-family:var(--mono);font-size:10px;font-weight:700;color:${colorAvance}">${fmtPct(avanceContrato)}</span>
            </div>
            <div style="display:flex;gap:3px;flex-shrink:0" onclick="event.stopPropagation()">
              <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" title="Carátula contrato" onclick="exportarCaratulaContrato('${contrato.id}')">📄</button>
              <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" title="Desglose estimaciones" onclick="exportarDesgloseContrato('${contrato.id}')">📊</button>
              ${anticipoContrato>0?`<button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 6px" title="Solicitud anticipo" onclick="exportarSolicitudAnticipo('${contrato.id}')">💰</button>`:''}
              <button class="btn btn-danger btn-sm" style="font-size:9px;padding:3px 6px" onclick="event.stopPropagation();deleteContratoWithValidation('${contrato.id}','${contrato.num}','${contrato.lote}')">🗑️</button>
            </div>
          </div>

          <!-- Fila de KPIs siempre visible -->
          <div style="display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--border);background:rgba(0,0,0,.15)">
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Importe contrato</div>
              <div style="font-family:var(--mono);font-size:13px;font-weight:700;color:var(--text)">${fmtP(montoContrato)}</div>
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Anticipo</div>
              <div style="font-family:var(--mono);font-size:13px;font-weight:700;color:var(--accent3)">${fmtP(anticipoContrato)}</div>
              ${anticipoContrato>0?`<div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${((anticipoContrato/montoContrato)*100).toFixed(0)}% del contrato</div>`:'<div style="font-size:8px;color:var(--text3)">Sin anticipo</div>'}
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Estimado acum.</div>
              <div style="font-family:var(--mono);font-size:13px;font-weight:700;color:var(--accent2)">${fmtP(cobradoContrato)}</div>
              <div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${estsDelContrato.length} estimacion${estsDelContrato.length!==1?'es':''}</div>
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Por estimar</div>
              <div style="font-family:var(--mono);font-size:13px;font-weight:700;color:${saldoContrato<=0?'var(--accent2)':'var(--accent)'}">${fmtP(Math.max(0,saldoContrato))}</div>
              ${saldoContrato<=0?`<div style="font-size:8px;color:var(--accent2)">✓ Contrato completo</div>`:`<div style="font-size:8px;color:var(--text3);font-family:var(--mono)">${(100-avanceContrato).toFixed(1)}% restante</div>`}
            </div>
            <div style="padding:8px 12px">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">% Avance</div>
              <div style="font-family:var(--mono);font-size:13px;font-weight:700;color:${colorAvance}">${fmtPct(avanceContrato)}</div>
              <div style="display:flex;align-items:center;gap:4px;margin-top:4px">
                <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px">
                  <div style="height:3px;border-radius:2px;width:${Math.min(100,avanceContrato).toFixed(1)}%;background:${colorAvance};transition:width .4s"></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      
      // Contenido del contrato (estimaciones al expandir)
      if(isOpen){
        if(estsDelContrato.length === 0){
          html += `
          <div style="background:var(--card);border-bottom:1px solid var(--border);padding:16px;text-align:center">
            <div style="font-size:10px;color:var(--text3);margin-bottom:10px">Sin estimaciones para este contrato</div>
            <button class="btn btn-primary btn-sm" onclick="openEstimacionMoLote('${contrato.id}')">+ Primera estimación</button>
          </div>`;
        } else {
          let acumAnterior = 0;
          html += `
          <div style="background:var(--card);border-bottom:1px solid var(--border);overflow:hidden">
            <table style="width:100%;border-collapse:collapse">
              <thead style="background:rgba(255,255,255,.02);border-bottom:1px solid var(--border)">
                <tr>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">N°</th>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Período</th>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Estado</th>
                  <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Monto período</th>
                  <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Acumulado</th>
                  <th style="padding:6px 10px;min-width:110px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--accent2);font-family:var(--display)">% Avance</th>
                  <th style="width:50px"></th>
                </tr>
              </thead>
              <tbody>`;

          estsDelContrato.slice().sort((a,b)=>a.num-b.num).forEach((est) => {
            const st = estStats(est);
            const montoPeriodo = st.montoCobrar;
            acumAnterior += montoPeriodo;
            const avAcum = pct(acumAnterior, montoContrato);
            const estadoLabel = est.estado==='cerrada'?'Cerrada':est.estado==='autorizada'?'Autorizada':est.estado==='pagada'?'Pagada':est.estado==='progreso'?'En progreso':'Borrador';
            const estadoBadge = est.estado==='pagada'?'sbadge-c':est.estado==='autorizada'?'sbadge-c':est.estado==='cerrada'?'sbadge-c':est.estado==='progreso'?'sbadge-p':'sbadge-b';
            const colorAv = pctColor(avAcum);
            const periodoStr = est.fi&&est.ff ? `${est.fi} – ${est.ff}` : est.fi||'—';

            html += `
              <tr style="border-bottom:1px solid rgba(255,255,255,.03);cursor:pointer;transition:background .1s"
                  onmouseover="this.style.background='rgba(91,155,255,.04)'"
                  onmouseout="this.style.background=''"
                  onclick="openEst('${est.id}')">
                <td style="padding:8px 10px;font-family:var(--mono);font-size:11px;color:var(--accent);font-weight:700">EST ${String(est.num).padStart(2,'0')}</td>
                <td style="padding:8px 10px;font-size:10px;color:var(--text3);font-family:var(--mono)">${periodoStr}</td>
                <td style="padding:8px 10px"><span class="sbadge ${estadoBadge}">${estadoLabel}</span></td>
                <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent3);font-weight:600">${montoPeriodo>0?fmtP(montoPeriodo):'—'}</td>
                <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--text);font-weight:600">${acumAnterior>0?fmtP(acumAnterior):'—'}</td>
                <td style="padding:8px 10px">
                  <div style="display:flex;align-items:center;gap:5px">
                    <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;min-width:50px">
                      <div style="height:3px;border-radius:2px;width:${Math.min(100,avAcum).toFixed(1)}%;background:${colorAv};transition:width .4s"></div>
                    </div>
                    <span style="font-family:var(--mono);font-size:9px;color:${colorAv};min-width:30px;text-align:right;font-weight:700">${fmtPct(avAcum)}</span>
                  </div>
                </td>
                <td style="padding:6px 8px;text-align:right" onclick="event.stopPropagation()">
                  <button class="btn btn-danger btn-sm" style="font-size:8px;padding:2px 5px" onclick="deleteEstFromCard('${est.id}')">🗑️</button>
                </td>
              </tr>`;
          });

          html += `
              </tbody>
            </table>
            <div style="padding:8px 10px;background:rgba(255,255,255,.02);display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border)">
              <span style="font-size:9px;color:var(--text3);font-family:var(--mono)">${estsDelContrato.length} est. · Estimado: ${fmtP(cobradoContrato)} · Saldo: ${fmtP(Math.max(0,saldoContrato))}</span>
              <button class="btn btn-ghost btn-sm" style="font-size:9px" onclick="openEstimacionMoLote('${contrato.id}')">+ Nueva estimación</button>
            </div>
          </div>`;
        }
        html += `</div>`;
      }
      html += `</div>`; // end contrato
    }); // end contratosLote.forEach

    html += `</div>`; // end loteOpen div
    }
    html += `</div>`; // end lote group
  }); // end loteKeys.forEach

    if(containerContratos) containerContratos.innerHTML = html;
  }
}

function renderEstimacionesLista(){
  const cards = document.getElementById('est-cards');
  const estEmpty = document.getElementById('est-empty');
  
  if(!estimaciones.length){
    if(cards) cards.innerHTML = '';
    if(estEmpty) estEmpty.style.display = 'block';
  } else {
    if(estEmpty) estEmpty.style.display = 'none';
    if(cards) cards.innerHTML = estimaciones.slice().sort((a,b)=>b.num-a.num).map(e=>{
      const st = estStats(e);
      const ct = contratos.find(c=>c.id===e.contratoId);
      const sl = e.estado==='cerrada'?'Cerrada':e.estado==='progreso'?'En progreso':'Borrador';
      const sc = e.estado==='cerrada'?'sbadge-c':e.estado==='progreso'?'sbadge-p':'sbadge-b';
      const bc = pctColor(st.avPct);
      const ivaTag = e.iva==='exento'?'Exento IVA':e.iva==='16'?'IVA 16%':'Sin IVA';
      return `<div class="est-card" onclick="openEst('${e.id}')">
        <div class="ec-num">Est.${String(e.num).padStart(2,'0')}
          <span class="sbadge ${sc}">${sl}</span>
          <span style="margin-left:auto;font-size:8px;color:var(--text3)">${ivaTag}</span>
        </div>
        <div class="ec-title">${e.lote}</div>
        <div class="ec-sub" style="font-size:9px">
          ${ct?ct.contratista:e.contratista||'Sin contrato'} ·
          ${e.fi?fmtFechaDoc(e.fi):'—'} – ${e.ff?fmtFechaDoc(e.ff):'—'}
        </div>
        <div class="ec-bar-track">
          <div class="ec-bar-fill" style="width:${st.avPct.toFixed(1)}%;background:${bc}"></div>
        </div>
        <div class="ec-footer">
          <div class="ec-monto">${fmtP(st.montoCobrar)}</div>
          <span class="ec-pct">${fmtPct(st.avPct)}</span>
        </div>
        <div style="display:flex;gap:3px;margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">
          ${e.estado==='borrador'?`
            <button class="btn btn-ghost btn-sm" style="font-size:9px;flex:1" onclick="event.stopPropagation();openEditEstMo('${e.id}')">✏️ Editar</button>
            <button class="btn btn-primary btn-sm" style="font-size:9px;flex:1" onclick="event.stopPropagation();authorizeEst('${e.id}')">✓ Autorizar</button>
            <button class="edit-btn" style="color:var(--accent3)" onclick="event.stopPropagation();deleteEstFromCard('${e.id}')">🗑️</button>
          `:`
            <span style="font-size:9px;color:var(--text3);flex:1">Autorizada</span>
          `}
        </div>
      </div>`;
    }).join('');
  }
}

function renderPresupuesto(){
  // KPIs globales (todas las etapas activas)
  const activeLotes = lotes.filter(l=>{
    const e=etapasViv.find(x=>x.id===l.etapa);
    return e && e.estado!=='inactiva';
  });
  const cont = activeLotes.reduce((a,l)=>{
    const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
    const pu=cat?cat.data.reduce((s,r)=>s+r.cantidad*r.precio,0):0;
    return a+pu;
  },0);
  const ejec = activeLotes.reduce((a,l)=>a+loteEjec(l.clave,l.proto),0);
  const av   = pct(ejec,cont);
  _setEl('pk-cont',   fmtP(cont));
  _setEl('pk-cont-s', activeLotes.length+' lotes');
  _setEl('pk-ejec',   fmtP(ejec));
  // 🚀 OPTIMIZACIÓN: Reemplazar filter().length con contador
  let lotesConAvance = 0;
  for(const l of activeLotes) {
    if(loteEjec(l.clave, l.proto) > 0) lotesConAvance++;
  }
  _setEl('pk-ejec-s', lotesConAvance+' con avance');
  _setEl('pk-av',     fmtPct(av));
  const avBar=document.getElementById('pk-av-bar');
  if(avBar){ avBar.style.width=av.toFixed(1)+'%'; avBar.style.background=pctColor(av); }
  _setEl('pk-saldo',  fmtP(cont-ejec));

  // Construir tablas por etapa
  const container = document.getElementById('pres-etapas-container');
  let html = '';

  const etapasActivas = etapasViv.filter(e=>e.estado!=='inactiva');
  etapasActivas.forEach(etapa=>{
    const eLotes = lotes.filter(l=>l.etapa===etapa.id)
      .slice()
      .sort((a,b)=>String(a.clave||'').localeCompare(String(b.clave||''), 'es', {numeric:true}));
    if(!eLotes.length && etapa.id!=='E2') return; // solo mostrar si tiene lotes

    const eCont = eLotes.reduce((a,l)=>{
      const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
      const pu=cat?cat.data.reduce((s,r)=>s+r.cantidad*r.precio,0):0;
      return a+pu;
    },0);
    const eEjec = eLotes.reduce((a,l)=>a+loteEjec(l.clave,l.proto),0);
    const eAv   = pct(eEjec,eCont);
    // Contratado de etapa (suma de contratos activos)
    const eContratadoHdr = eLotes.reduce((a,l)=>
      a+contratos.filter(c=>c.lote===l.clave).reduce((s,c)=>s+(c.monto||0),0), 0);
    const eKey  = 'etapa_'+etapa.id;
    const isOpen = pdCollapsed[eKey]!==false; // default abierto

    html += `
    <div style="margin-bottom:16px">
      <!-- Encabezado de etapa colapsable -->
      <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--bg2);border:1px solid var(--border);border-radius:${isOpen?'9px 9px 0 0':'9px'};cursor:pointer;user-select:none"
           onclick="togglePresEtapa('${eKey}')">
        <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px">▶</span>
        <span style="font-family:var(--display);font-size:12px;font-weight:700;color:${etapa.estado==='activa'?'var(--accent)':'var(--text2)'}">${etapa.nombre}</span>
        <span class="sbadge ${etapa.estado==='activa'?'sbadge-p':'sbadge-b'}" style="font-size:9px">${etapa.estado==='activa'?'Activa':'Pendiente'}</span>
        <span style="font-size:10px;color:var(--text2);margin-left:4px">${eLotes.length} lotes</span>
        <div style="margin-left:auto;display:flex;gap:16px;align-items:center">
          <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);letter-spacing:.5px;text-transform:uppercase">Presupuesto</div><div style="font-family:var(--mono);font-size:11px;color:var(--text)">${fmtP(eCont)}</div></div>
          <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);letter-spacing:.5px;text-transform:uppercase">Contratado</div><div style="font-family:var(--mono);font-size:11px;color:var(--accent)">${eContratadoHdr>0?fmtP(eContratadoHdr):'—'}</div></div>
          <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);letter-spacing:.5px;text-transform:uppercase">Ejecutado</div><div style="font-family:var(--mono);font-size:11px;color:var(--accent2)">${eEjec>0?fmtP(eEjec):'—'}</div></div>
          <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);letter-spacing:.5px;text-transform:uppercase">Avance</div><div style="font-family:var(--mono);font-size:11px;color:${pctColor(eAv)}">${eCont>0?fmtPct(eAv):'—'}</div></div>
          <div style="text-align:right"><div style="font-size:7px;color:var(--text3);font-family:var(--display);letter-spacing:.5px;text-transform:uppercase">Por ejecutar</div><div style="font-family:var(--mono);font-size:11px;color:var(--accent3)">${eCont>0?fmtP(eCont-eEjec):'—'}</div></div>
        </div>
      </div>`;

    if(isOpen){
      if(!eLotes.length){
        html+=`<div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;padding:20px 14px;text-align:center">
          <div style="font-size:10px;color:var(--text3);margin-bottom:10px">Sin lotes en ${etapa.nombre}</div>
          <button class="btn btn-primary btn-sm" onclick="openNuevoLoteMo()">+ Agregar primer lote</button>
        </div>`;
      } else {
        // ── Acumulados de etapa para columnas nuevas ──────────────────────
        let eContratado=0, eEjecImp=0, ePagado=0, eAnticipo=0;
        eLotes.forEach(l=>{
          eContratado += contratos.filter(c=>c.lote===l.clave).reduce((s,c)=>s+(c.monto||0),0);
          eAnticipo   += contratos.filter(c=>c.lote===l.clave).reduce((s,c)=>s+(c.anticipo||0),0);
          eEjecImp    += loteEjec(l.clave,l.proto);
          ePagado     += pagadoPorLote(l.clave);
        });
        const ePorContratar = eCont - eContratado;
        const ePorPagar     = eContratado - eEjecImp;
        const ePorEjecutar  = eCont > 0 ? (1 - eEjecImp/eCont)*100 : 0;

        // Estilos de columna TH reutilizables
        const TH = `padding:7px 10px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);white-space:nowrap`;
        const THL= `padding:7px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);white-space:nowrap`;

        html+=`<div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;overflow:hidden">
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <!-- Fila de grupos de columnas -->
            <tr style="background:rgba(255,255,255,.015);border-bottom:1px solid var(--border)">
              <th colspan="2" style="${THL};color:transparent">—</th>
              <th colspan="3" style="padding:4px 10px;text-align:center;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display);border-left:1px solid var(--border2)">Presupuesto</th>
              <th colspan="3" style="padding:4px 10px;text-align:center;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--accent2);font-family:var(--display);border-left:1px solid rgba(38,228,168,.2)">Avance</th>
              <th colspan="3" style="padding:4px 10px;text-align:center;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--accent3);font-family:var(--display);border-left:1px solid rgba(249,167,30,.2)">Pendiente</th>
              <th style="${THL};color:transparent;border-left:1px solid var(--border)">—</th>
            </tr>
            <!-- Fila de columnas -->
            <tr style="background:var(--bg3);border-bottom:1px solid var(--border)">
              <th style="${THL}">Lote</th>
              <th style="${THL}">Prototipo</th>
              <th style="${TH};border-left:1px solid var(--border2)" title="Presupuesto total del lote según catálogo">Presupuesto</th>
              <th style="${TH}" title="Suma de montos contratados para este lote">Contratado</th>
              <th style="${TH}" title="Suma de anticipos de contratos del lote">Anticipo</th>
              <th style="${TH};color:var(--accent2);border-left:1px solid rgba(38,228,168,.15)" title="Importe ejecutado en estimaciones">Importe</th>
              <th style="${TH};color:var(--accent2);min-width:80px" title="% del presupuesto ejecutado">%</th>
              <th style="${TH};color:var(--accent2)" title="Pagado por Dirección">Pagado</th>
              <th style="${TH};color:var(--accent3);border-left:1px solid rgba(249,167,30,.15)" title="Presupuesto aún sin contratar">Por contratar</th>
              <th style="${TH};color:var(--accent3)" title="Monto contratado no ejecutado aún">Por ejecutar</th>
              <th style="${TH};color:var(--accent3)" title="Monto contratado pendiente de pago">Por pagar</th>
              <th style="${TH};border-left:1px solid var(--border)"></th>
            </tr>
          </thead>
          <tbody>`;

        eLotes.forEach((l,idx)=>{
          const catL       = catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(l.clave));
          const lCont      = catL ? catL.data.reduce((s,r)=>s+r.cantidad*r.precio,0) : 0;
          const lContratado= contratos.filter(c=>c.lote===l.clave).reduce((s,c)=>s+(c.monto||0),0);
          const lAnticipo  = contratos.filter(c=>c.lote===l.clave).reduce((s,c)=>s+(c.anticipo||0),0);
          const lEjecImp   = loteEjec(l.clave,l.proto);
          const lAv        = pct(lEjecImp, lCont);
          const lPorEjec   = lContratado - lEjecImp;  // Por ejecutar = contratado - ejecutado
          const lPorContr  = lCont - lContratado;
          const lPorPagar  = lContratado - lEjecImp;
          const lPagado    = pagadoPorLote(l.clave);
          const isLast     = idx===eLotes.length-1;

          const TD  = `padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;border-bottom:${isLast?'none':'1px solid var(--border)'}`;
          const TDl = `padding:7px 10px;border-bottom:${isLast?'none':'1px solid var(--border)'}`;

          html+=`<tr style="cursor:pointer;transition:background .1s"
                      onmouseover="this.style.background='rgba(91,155,255,.04)'"
                      onmouseout="this.style.background=''"
                      onclick="openPresLoteDet('${l.clave}')">
            <td style="${TDl};font-family:var(--mono);font-size:11px;color:var(--accent);font-weight:700">${l.clave}</td>
            <td style="${TDl}"><span class="proto-tag ${PROTO_CLASS[l.proto]||''}">${l.proto}</span></td>
            <td style="${TD};color:var(--text);font-weight:600;border-left:1px solid var(--border2)">${lCont>0?fmtP(lCont):'<span style="color:var(--text3);font-size:9px">Sin cat.</span>'}</td>
            <td style="${TD};color:${lContratado>0?'var(--accent)':'var(--text3)'}">${lContratado>0?fmtP(lContratado):'—'}</td>
            <td style="${TD};color:${lAnticipo>0?'var(--accent3)':'var(--text3)'}">${lAnticipo>0?fmtP(lAnticipo):'—'}</td>
            <td style="${TD};color:var(--accent2);border-left:1px solid rgba(38,228,168,.12)">${lEjecImp>0?fmtP(lEjecImp):'—'}</td>
            <td style="${TDl};border-bottom:${isLast?'none':'1px solid var(--border)'}">
              <div style="display:flex;align-items:center;gap:5px;padding:0 6px">
                <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;min-width:50px">
                  <div style="height:3px;border-radius:2px;width:${Math.min(100,lAv).toFixed(1)}%;background:${pctColor(lAv)};transition:width .4s"></div>
                </div>
                <span style="font-family:var(--mono);font-size:9px;font-weight:700;color:${pctColor(lAv)};min-width:32px;text-align:right">${fmtPct(lAv)}</span>
              </div>
            </td>
            <td style="${TD};color:${lPagado>0?'var(--accent2)':'var(--text3)'}">${lPagado>0?fmtP(lPagado):'—'}</td>
            <td style="${TD};color:${lPorContr<0?'var(--danger)':lPorContr===0?'var(--accent2)':'var(--accent3)'};border-left:1px solid rgba(249,167,30,.12)">${lCont>0?fmtP(lPorContr):'—'}</td>
            <td style="${TD};color:${lPorEjec<0?'var(--danger)':lPorEjec>0?'var(--accent3)':'var(--accent2)'}">${lContratado>0?fmtP(Math.max(0,lPorEjec)):'—'}</td>
            <td style="${TD};color:${lPorPagar<0?'var(--danger)':lPorPagar>0?'var(--accent3)':'var(--text3)'}">${lContratado>0?fmtP(lPorPagar):'—'}</td>
            <td style="${TDl};border-left:1px solid var(--border)" onclick="event.stopPropagation()">
              <div style="display:flex;gap:2px;align-items:center;padding:0 3px">
                <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 5px" title="Editar lote"
                  onclick="openNuevoLoteMo('${l.clave}')">✎</button>
                ${catL ? `<button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 5px;color:var(--accent)" title="Editar presupuesto"
                  onclick="openEditPresupuestoMo('${l.clave}')">📊</button>` : ''}
                ${catL ? `<button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 5px;color:var(--accent2)" title="Descargar presupuesto del lote"
                  onclick="descargarPresupuestoLote('${l.clave}')">⬇</button>` : ''}
                ${catL ? `<button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 5px;color:var(--danger)" title="Eliminar presupuesto"
                  onclick="eliminarPresupuestoLote('${l.clave}')">🗑️</button>` : ''}
              </div>
            </td>
          </tr>`;
        });

        // ── Subtotal de etapa ───────────────────────────────────────────
        const AvEjec = eCont>0 ? pct(eEjecImp,eCont) : 0;
        const TD_ft  = `padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;font-weight:600`;
        html+=`</tbody>
          <tfoot><tr style="background:var(--bg3);border-top:2px solid var(--border2)">
            <td colspan="2" style="padding:7px 10px;font-size:8px;font-weight:700;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">
              Subtotal ${etapa.nombre} · ${eLotes.length} lotes
            </td>
            <td style="${TD_ft};color:var(--text);border-left:1px solid var(--border2)">${fmtP(eCont)}</td>
            <td style="${TD_ft};color:var(--accent)">${eContratado>0?fmtP(eContratado):'—'}</td>
            <td style="${TD_ft};color:var(--accent3)">${eAnticipo>0?fmtP(eAnticipo):'—'}</td>
            <td style="${TD_ft};color:var(--accent2);border-left:1px solid rgba(38,228,168,.12)">${eEjecImp>0?fmtP(eEjecImp):'—'}</td>
            <td style="padding:7px 10px">
              <div style="display:flex;align-items:center;gap:5px;padding:0 6px">
                <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;min-width:50px">
                  <div style="height:3px;border-radius:2px;width:${Math.min(100,AvEjec).toFixed(1)}%;background:${pctColor(AvEjec)}"></div>
                </div>
                <span style="font-family:var(--mono);font-size:9px;font-weight:700;color:${pctColor(AvEjec)};min-width:32px;text-align:right">${fmtPct(AvEjec)}</span>
              </div>
            </td>
            <td style="${TD_ft};color:var(--accent2)">${ePagado>0?fmtP(ePagado):'—'}</td>
            <td style="${TD_ft};color:var(--accent3);border-left:1px solid rgba(249,167,30,.12)">${fmtP(ePorContratar)}</td>
            <td style="${TD_ft};color:var(--accent3)">${eContratado>0?fmtP(Math.max(0,eContratado-eEjecImp)):'—'}</td>
            <td style="${TD_ft};color:var(--accent3)">${eContratado>0?fmtP(ePorPagar):'—'}</td>
            <td style="border-left:1px solid var(--border)"></td>
          </tr></tfoot>
        </table></div>`;
      }
    }
    html += `</div>`;
  });

  container.innerHTML = html || '<div class="empty"><div class="empty-icon">🏗️</div><div class="empty-title">Sin etapas activas</div></div>';
}

function togglePresEtapa(key){
  pdCollapsed[key] = pdCollapsed[key]===false ? true : false;
  // Si es un contrato de estimaciones, re-renderizar estimaciones
  if(key.startsWith('est_contrato_')){
    renderEstimaciones();
  } else {
    renderPresupuesto();
  }
}

function openPresLoteDet(clave){
  const lote=lotes.find(l=>l.clave===clave);
  if(lote?.bloqueado){
    // Solo mostrar si tiene gasto registrado
    if((!lote.gastoReal&&lote.gastoReal!==0) && egresosPorLote(clave)<=0){toast('Lote terminado — sin datos adicionales registrados');return;}
  }
  presLoteActivo = clave;
  activeLoteItem = clave;
  document.getElementById('pres-lista').classList.remove('active');
  document.getElementById('pres-lote-det').classList.add('active');
  renderPresLoteDet(clave);
}

function renderPresLoteDet(clave){
  const l = lotes.find(x=>x.clave===clave);
  if(!l) return;
  const etapa = etapasViv.find(e=>e.id===l.etapa);
  document.getElementById('pres-det-crumb').textContent = `RIVIERI · Vivienda · Presupuesto · ${clave}`;
  document.getElementById('pd-etapa').textContent   = `${etapa?.nombre||'Etapa'} · ${l.clave}`;
  document.getElementById('pd-lote').textContent    = l.clave;
  document.getElementById('pd-proto').innerHTML     = `<span class="proto-tag ${PROTO_CLASS[l.proto]||''}">${l.proto}</span>`;
  const lContratos = contratos.filter(c=>c.lote===clave);
  const lEjec = loteEjec(clave, l.proto);
  const lEgr = egresosPorLote(clave);
  const catPD=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(clave));
  const lCont=catPD?catPD.data.reduce((s,r)=>s+r.cantidad*r.precio,0):0;
  const av    = pct(lEjec, lCont);
  const lAnticipo = lContratos.reduce((a,c)=>a+(parseFloat(c.anticipo)||0),0);
  document.getElementById('pd-meta').innerHTML = `
    <span>Presupuesto: <strong>${fmtP(lCont)}</strong></span>
    <span>Anticipo: <strong style="color:var(--accent3)">${lAnticipo>0?fmtP(lAnticipo):'—'}</strong></span>
    <span>Egresos asignados: <strong>${lEgr>0?fmtP(lEgr):'—'}</strong></span>
    <span>Contratos: <strong>${lContratos.length||'Sin contrato'}</strong></span>
    <span>Estimaciones: <strong>${estimaciones.filter(e=>e.lote===clave).length}</strong></span>`;
  document.getElementById('pd-pfill').style.width      = av.toFixed(1)+'%';
  document.getElementById('pd-pfill').style.background = pctColor(av);
  document.getElementById('pd-ppct').textContent       = fmtPct(av);
  document.getElementById('pd-monto-ejec').textContent = `${fmtP(lEjec)} ejecutado de ${fmtP(lCont)}`;
  document.getElementById('pd-badge').innerHTML        = `<span class="sbadge ${av>=95?'sbadge-c':av>5?'sbadge-p':'sbadge-b'}">${av>=95?'Terminado':av>5?'En progreso':'Sin avance'}</span>`;

  // ─── DESGLOSE POR PLANTA (si aplica) ───────────────────────────────────────
  const loteEjecPlanta = loteEjecPorPlanta(clave, l.proto);
  const tieneDesglose = MODELOS_CON_DIVISION.includes(l.proto) || lContratos.some(c=>c.planta && c.planta!=='completa');
  
  if(tieneDesglose && loteEjecPlanta.total > 0){
    const desgloseHtml = `
    <div style="margin-bottom:16px;padding:12px;background:var(--bg2);border:1px solid var(--border);border-radius:9px">
      <div style="font-size:10px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Desglose por Planta</div>
      <div style="display:flex;flex-direction:column;gap:6px;font-size:10px">
        ${MODELOS_CON_DIVISION.includes(l.proto)?`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px;background:var(--bg3);border-radius:6px">
          <span>Planta A (Baja) — 55%:</span>
          <strong style="font-family:var(--mono);color:var(--accent)">${fmtP(loteEjecPlanta.a)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px;background:var(--bg3);border-radius:6px">
          <span>Planta B (Alta) — 45%:</span>
          <strong style="font-family:var(--mono);color:var(--accent)">${fmtP(loteEjecPlanta.b)}</strong>
        </div>
        ${loteEjecPlanta.solario > 0 ? `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px;background:rgba(255,193,7,.08);border-radius:6px;border-left:2px solid var(--accent3)">
          <span style="margin-left:4px">└─ Solario (en B):</span>
          <strong style="font-family:var(--mono);color:var(--accent3)">${fmtP(loteEjecPlanta.solario)}</strong>
        </div>
        ` : ''}
        ` : `
        ${loteEjecPlanta.solario > 0 ? `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px;background:rgba(255,193,7,.08);border-radius:6px;border-left:2px solid var(--accent3)">
          <span style="margin-left:4px">Solario:</span>
          <strong style="font-family:var(--mono);color:var(--accent3)">${fmtP(loteEjecPlanta.solario)}</strong>
        </div>
        ` : ''}
        `}
      </div>
    </div>
    `;
    const platDiv = document.getElementById('pd-planta-desglose');
    if(platDiv) platDiv.innerHTML = desgloseHtml;
  } else {
    const platDiv = document.getElementById('pd-planta-desglose');
    if(platDiv) platDiv.innerHTML = '';
  }

  // ─── DESGLOSE ─────────────────────────────────────────────────────────────
  const cat = getCatalogoPara(clave, l.proto);

  let html = '';
  let totCont=0, totEjec=0, totAnt=0;

  if(pdGroupBy === 'paquete'){
    // Agrupar por paquete
    html += buildDesgloseTable([{label:'Todos los paquetes', color:'var(--text2)', paquetes: paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p), collapsed: false}], clave);
  } else {
    // Agrupar por contratista
    if(!lContratos.length){
      html = `<div class="empty"><div class="empty-icon">📄</div>
        <div class="empty-title">Sin contratos asignados</div>
        <div class="empty-sub">Da de alta un contrato para este lote en la pestaña Estimaciones</div>
        <button class="btn btn-primary btn-sm" onclick="goSubModule('vivienda','estimaciones');openContratoMo()">+ Nuevo contrato</button>
      </div>`;
    } else {
      // Un bloque por contratista
      html = lContratos.map(ct=>{
        const ctKey = 'ct_'+ct.id;
        const isOpen = pdCollapsed[ctKey]!==false;
        // calcular totales del contrato
        const ctEjec = estimaciones.filter(e=>e.contratoId===ct.id)
          .reduce((a,e)=>a+e.items.reduce((b,it)=>{
            const c=getCatalogo().find(x=>x._id===it.cid);
            return b+(c?it.cantEjec*c.precio:0);
          },0),0);
        const ctAv = pct(ctEjec, ct.monto);
        const ctAnt = parseFloat(ct.anticipo)||0;
        return `<div style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--bg2);border:1px solid var(--border);border-radius:${isOpen?'9px 9px 0 0':'9px'};cursor:pointer;user-select:none"
               onclick="togglePdGroup('${ctKey}')">
            <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px">▶</span>
            <span style="font-family:var(--display);font-size:12px;font-weight:700;color:var(--text)">${ct.contratista}</span>
            <span style="font-size:9px;color:var(--text3);font-family:var(--mono)">${ct.num}</span>
            <span style="font-size:9px">${ct.paquetes.map(p=>`<span style="color:${COLORS[p]||'#888'};font-family:var(--mono);font-weight:700;font-size:9px">${p}</span>`).join(' ')}</span>
            <div style="margin-left:auto;display:flex;gap:16px;align-items:center">
              ${ctAnt>0?`<span style="font-family:var(--mono);font-size:10px;color:var(--accent3)">Anticipo: ${fmtP(ctAnt)}</span>`:''}
              <span style="font-family:var(--mono);font-size:11px;color:var(--accent2)">${fmtP(ctEjec)}</span>
              <span style="font-family:var(--mono);font-size:11px;color:${pctColor(ctAv)}">${fmtPct(ctAv)}</span>
            </div>
          </div>
          ${isOpen ? buildDesgloseTableInner(ct.paquetes, clave) : ''}
        </div>`;
      }).join('');
    }
  }

  // --- INICIO DE BLOQUE DE EGRESOS ---
  if (lEgr > 0) {
    const egrItems = egresosItems.filter(e => e.lote === clave);
    const egrKey = 'egr_' + clave;
    const isOpen = pdCollapsed[egrKey] !== false;

    html += `<div style="margin-top:12px;margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--bg2);border:1px solid var(--border);border-radius:${isOpen?'9px 9px 0 0':'9px'};cursor:pointer;user-select:none"
           onclick="togglePdGroup('${egrKey}')">
        <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px">▶</span>
        <span style="font-family:var(--display);font-size:12px;font-weight:700;color:var(--accent3)">Egresos Directos</span>
        <span style="font-size:9px;color:var(--text3);font-family:var(--mono)">Gastos y compras asignados a la vivienda</span>
        <div style="margin-left:auto;display:flex;gap:16px;align-items:center">
          <span style="font-family:var(--mono);font-size:11px;color:var(--accent2)">${fmtP(lEgr)}</span>
        </div>
      </div>`;

    if(isOpen){
      let eRows = '';
      egrItems.forEach(e => {
         eRows += `<tr style="border-bottom:1px solid var(--border);cursor:default">
           <td style="padding:7px 10px;font-family:var(--mono);font-size:10px;font-weight:700;color:var(--accent3)">${e.clave}</td>
           <td style="padding:7px 10px;font-size:11px;color:var(--text)">${e.concepto}</td>
           <td style="padding:7px 10px;font-size:10px;color:var(--text2)">${e.proveedor}</td>
           <td style="padding:7px 10px;font-size:10px;color:var(--text2)">${e.cuenta}</td>
           <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent2)">${fmtP(e.importe)}</td>
         </tr>`;
      });
      html += `<div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;overflow:hidden">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr style="background:var(--bg3);border-bottom:1px solid var(--border)">
            <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Clave OC</th>
            <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Concepto</th>
            <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Proveedor</th>
            <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Cuenta</th>
            <th style="padding:6px 10px;text-align:right;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Importe</th>
          </tr></thead>
          <tbody>${eRows}</tbody>
        </table>
      </div>`;
    }
    html += `</div>`;
  }
  // --- FIN DE BLOQUE DE EGRESOS ---

  document.getElementById('pd-desglose').innerHTML = html;
}

function buildDesgloseTable(groups, clave){
  // Para agrupación por paquete: usar orden del CSV si está disponible, sino PAQUETE_ORDER
  const orden = paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p);
  return buildDesgloseTableInner(orden, clave, true);
}

function buildDesgloseTableInner(paquetes, clave, showHeader=false){
  let rows='', tc=0, te=0, ta=0;
  paquetes.forEach(pq=>{
    const nm = PAQUETE_ORDER.find(([p])=>p===pq)?.[1]||pq;
    const contrato = contratos.find(c=>c.lote===clave&&c.paquetes.includes(pq));
    const lObj = lotes.find(x=>x.clave===clave);
    const catData = getCatalogoPara(clave, lObj?.proto||'POSITANO');
    const pqCont = catData.filter(c=>c.paquete===pq).reduce((a,c)=>a+c.cantidad*c.precio,0);
    if(pqCont===0) return;
    const pqEjec = estimaciones.filter(e=>e.lote===clave)
      .reduce((a,e)=>a+e.items.reduce((b,it)=>{
        const c=getCatalogo().find(x=>x._id===it.cid);
        return b+(c&&c.paquete===pq?it.cantEjec*c.precio:0);
      },0),0);
    const pqAnt  = contrato ? parseFloat(contrato.anticipo)||0 : 0;
    const pqSaldo= pqCont-pqEjec;
    const pqAv   = pct(pqEjec,pqCont);
    const clr    = COLORS[pq]||'#888';
    tc+=pqCont; te+=pqEjec; ta+=pqAnt;
    rows+=`<tr style="border-bottom:1px solid var(--border);cursor:default">
      <td style="padding:7px 10px;font-family:var(--mono);font-size:10px;font-weight:700;color:${clr}">${pq}</td>
      <td style="padding:7px 10px;font-size:11px;color:var(--text)">${nm}</td>
      <td style="padding:7px 10px;font-size:10px;color:${contrato?'var(--text2)':'var(--text3)'}">
        ${contrato?`${contrato.contratista}<br><span style="font-size:9px;color:var(--text3);font-family:var(--mono)">${contrato.num}</span>`:'<span style="opacity:.4">Sin contrato</span>'}
      </td>
      <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--text)">${fmtP(pqCont)}</td>
      <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${pqAnt>0?'var(--accent3)':'var(--text3)'}">${pqAnt>0?fmtP(pqAnt):'—'}</td>
      <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent2)">${pqEjec>0?fmtP(pqEjec):'—'}</td>
      <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent)">${fmtP(pqSaldo)}</td>
      <td style="padding:7px 10px;min-width:110px">
        <div style="display:flex;align-items:center;gap:6px">
          <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px">
            <div style="height:3px;border-radius:2px;width:${pqAv.toFixed(1)}%;background:${pctColor(pqAv)}"></div>
          </div>
          <span style="font-family:var(--mono);font-size:9px;color:${pctColor(pqAv)};min-width:30px;text-align:right">${fmtPct(pqAv)}</span>
        </div>
      </td>
    </tr>`;
  });
  if(!rows) return '<div style="padding:12px;font-size:10px;color:var(--text3);text-align:center">Sin datos del catálogo</div>';
  return `<div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;overflow:hidden">
    <table style="width:100%;border-collapse:collapse">
      <thead><tr style="background:var(--bg3);border-bottom:1px solid var(--border)">
        <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Clave</th>
        <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Paquete</th>
        <th style="padding:6px 10px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Contratista / Contrato</th>
        <th style="padding:6px 10px;text-align:right;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Presupuesto</th>
        <th style="padding:6px 10px;text-align:right;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Anticipo</th>
        <th style="padding:6px 10px;text-align:right;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Ejecutado</th>
        <th style="padding:6px 10px;text-align:right;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Saldo</th>
        <th style="padding:6px 10px;min-width:110px;font-size:9px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Avance</th>
      </tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr style="background:var(--bg3);border-top:1px solid var(--border)">
        <td colspan="3" style="padding:7px 10px;font-size:9px;font-weight:600;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Total</td>
        <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--text)">${fmtP(tc)}</td>
        <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:var(--accent3)">${ta>0?fmtP(ta):'—'}</td>
        <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent2)">${fmtP(te)}</td>
        <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:500;color:var(--accent)">${fmtP(tc-te)}</td>
        <td style="padding:7px 10px">
          <div style="display:flex;align-items:center;gap:6px">
            <div style="flex:1;height:3px;background:var(--bg2);border-radius:2px">
              <div style="height:3px;border-radius:2px;width:${pct(te,tc).toFixed(1)}%;background:${pctColor(pct(te,tc))}"></div>
            </div>
            <span style="font-family:var(--mono);font-size:9px;color:${pctColor(pct(te,tc))};min-width:30px;text-align:right">${fmtPct(pct(te,tc))}</span>
          </div>
        </td>
      </tfoot>
    </table>
  </div>`;
}

function togglePdGroup(key){
  pdCollapsed[key] = pdCollapsed[key]===false ? true : false;
  if(presLoteActivo) renderPresLoteDet(presLoteActivo);
}

function goPresLista(){
  document.getElementById('pres-lista').classList.add('active');
  document.getElementById('pres-lote-det').classList.remove('active');
  const rpt=document.getElementById('pres-reporte'); if(rpt) rpt.classList.remove('active');
  presLoteActivo = null;
  activeLoteItem = null;
  renderPresupuesto();
  updateSidebar();
}

// ─── CONTRATOS ────────────────────────────────────────────────────────────────

function buildPaqueteChecks(selectedPqs=[]){
  const wrap=document.getElementById('ct-paquetes-wrap');
  wrap.innerHTML=PAQUETE_ORDER.map(([pq,nm])=>`
    <label class="pq-check-item${selectedPqs.includes(pq)?' checked':''}" id="pqci-${pq}">
      <input type="checkbox" value="${pq}" ${selectedPqs.includes(pq)?'checked':''}
        onchange="recalcContratoMonto();document.getElementById('pqci-${pq}').classList.toggle('checked',this.checked)"/>
      <span style="color:${COLORS[pq]||'#888'};font-family:var(--mono);font-size:9px;font-weight:700">${pq}</span>
      <span style="font-size:9px;color:var(--text3)">${nm.slice(0,10)}…</span>
    </label>`).join('');
}

function getSelectedPaquetes(){
  return [...document.querySelectorAll('#ct-paquetes-wrap input:checked')].map(i=>i.value);
}

function recalcContratoMonto(){
  const lote=document.getElementById('ct-lote').value;
  const pqs=getSelectedPaquetes();
  if(!lote||!pqs.length){document.getElementById('ct-monto').value='';return;}
  const loteObj=lotes.find(l=>l.clave===lote);
  // Usar el catálogo asignado al lote (ya incluye A+B completo)
  const catData=getCatalogoPara(lote, loteObj?.proto||'POSITANO');
  const monto=catData.filter(c=>pqs.includes(c.paquete)).reduce((a,c)=>a+c.cantidad*c.precio,0);
  document.getElementById('ct-monto').value=monto>0?monto.toFixed(2):'';
}

function saveContrato(){
  const num=document.getElementById('ct-num').value.trim();
  const lote=document.getElementById('ct-lote').value;
  const contratista=document.getElementById('ct-contratista').value.trim();
  const paquetes=getSelectedPaquetes();
  const monto=parseFloat(document.getElementById('ct-monto').value)||0;
  const alcance=document.getElementById('ct-alcance')?.value||'lote';
  const rfc=document.getElementById('ct-rfc')?.value.trim()||'';
  const fg=parseFloat(document.getElementById('ct-fg')?.value)||5;
  const anticipo=parseFloat(document.getElementById('ct-anticipo').value)||0;
  const fi=document.getElementById('ct-fi').value;
  const ff=document.getElementById('ct-ff').value;
  const planta=document.getElementById('ct-planta')?.value||'completa';
  const isrAplica=document.getElementById('ct-isr-aplica')?.value||'no';
  const isrTasa=parseFloat(document.getElementById('ct-isr-tasa')?.value)||0;
  
  if(!num||!lote||!contratista||!paquetes.length){alert('Completa los campos requeridos y selecciona al menos un paquete.');return;}
  
  // VALIDACIÓN: El contrato no puede exceder el presupuesto
  const loteObj=lotes.find(l=>l.clave===lote);
  const presupuestoLote = loteObj ? presupuestoUnitario(loteObj.proto, loteObj.clave) : 0;
  
  if(monto > presupuestoLote){
    alert(`⚠️ El contrato ($${fmtP(monto)}) no puede exceder el presupuesto ($${fmtP(presupuestoLote)}).\n\nPuedes disminuir el monto del contrato hacia abajo, pero no aumentarlo.`);
    return;
  }
  
  const ctId='CT'+(nContratoId++);
  contratos.push({id:ctId,num,lote,proto:loteObj?.proto||'',etapa:loteObj?.etapa||'E2',contratista,rfc,paquetes,monto,anticipo,fg,alcance,fi,ff,planta});
  
  // Guardar ISR si aplica
  if(isrAplica === 'si'){
    setContratoISR(ctId, isrTasa, true);
  }
  
  closeMo('mo-contrato');
  // Navegar a estimaciones para que el contrato sea visible de inmediato
  goSubModule('vivienda','estimaciones');
  renderEstimaciones();renderPresupuesto();renderDashboard();
  autoSave();
  toast(`Contrato ${num} — ${lote} registrado. Ya puedes exportarlo o crear estimaciones.`);
}

function delContrato(){
  const cid=document.getElementById('ct-del')?.dataset?.id||editingContratoId;
  if(!cid){closeMo('mo-contrato');return;}
  const ct=contratos.find(c=>c.id===cid);
  if(!ct){closeMo('mo-contrato');return;}
  
  // VALIDACIÓN 1: Advertencia si tiene estimaciones
  const ests=estimaciones.filter(e=>e.contratoId===cid);
  
  // VALIDACIÓN 2: Construir mensaje personalizado
  let msg=`¿Eliminar contrato "${ct.num} — ${ct.lote}"?`;
  if(ests.length>0){
    const totalEst=(ests||[]).reduce((a,e)=>a+((e.desglose||[]).reduce((s,d)=>s+(d.ejecutado||0)*((d.precio||0)),0)),0);
    msg+=`\n\n⚠️ Tiene ${ests.length} estimación(es) registradas.\nSe eliminarán también todas las estimaciones asociadas.\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  contratos=contratos.filter(c=>c.id!==cid);
  // También eliminar estimaciones asociadas
  estimaciones=estimaciones.filter(e=>e.contratoId!==cid);
  editingContratoId=null;
  closeMo('mo-contrato');
  autoSave();
  renderEstimaciones();
  toast('✅ Contrato y estimaciones asociadas eliminadas');
}

function openContratoMo(){
  const today=new Date().toISOString().slice(0,10);
  document.getElementById('ct-fi').value=today; document.getElementById('ct-ff').value='';
  document.getElementById('ct-anticipo').value=''; document.getElementById('ct-del').style.display='none';
  document.getElementById('mc-cont-title').textContent='Nuevo contrato';
  const nextNum=contratos.length?`CTR-${String(contratos.length+1).padStart(3,'0')}`:'CTR-001';
  document.getElementById('ct-num').value=nextNum;
  document.getElementById('ct-contratista').value='';
  document.getElementById('ct-monto').value='';
  // Poblar select de lotes dinámicamente
  const sel=document.getElementById('ct-lote');
  sel.innerHTML='<option value="">— Seleccionar lote —</option>';
  const byEtapa={};
  // Solo lotes NO bloqueados
  lotes.filter(l=>!l.bloqueado).forEach(l=>{if(!byEtapa[l.etapa])byEtapa[l.etapa]=[];byEtapa[l.etapa].push(l);});
  Object.entries(byEtapa).forEach(([etId,ls])=>{
    const etapa=etapasViv.find(e=>e.id===etId);
    const grp=document.createElement('optgroup');
    grp.label=(etapa?.nombre||etId);
    sortLotes(ls).forEach(l=>{
      const opt=document.createElement('option');
      opt.value=l.clave; opt.textContent=`${l.clave} · ${l.proto}`;
      grp.appendChild(opt);
    });
    sel.appendChild(grp);
  });
  sel.value='';
  buildPaqueteChecks([]);
  openMo('mo-contrato');
}

function openEstimacionMo(lotePresel){
  const n=estimaciones.length?Math.max(...estimaciones.map(e=>e.num))+1:1;
  document.getElementById('ne-num').value=n;
  document.getElementById('ne-contratista-display').value='';
  document.getElementById('ne-notas').value='';
  document.getElementById('ne-iva').value='exento';
  const today=new Date().toISOString().slice(0,10);
  document.getElementById('ne-fi').value=today;
  document.getElementById('ne-ff').value=today;
  // Llenar select de lotes
  const loteSel=document.getElementById('ne-lote-sel');
  loteSel.innerHTML='<option value="">— Seleccionar lote —</option>';
  const byEtapa={};
  lotes.filter(l=>!l.bloqueado).forEach(l=>{if(!byEtapa[l.etapa])byEtapa[l.etapa]=[];byEtapa[l.etapa].push(l);});
  Object.entries(byEtapa).forEach(([etId,ls])=>{
    const etapa=etapasViv.find(e=>e.id===etId);
    const grp=document.createElement('optgroup');
    grp.label=(etapa?.nombre||etId);
    sortLotes(ls).forEach(l=>{const opt=document.createElement('option');opt.value=l.clave;opt.textContent=`${l.clave} · ${l.proto}`;if(lotePresel&&l.clave===lotePresel)opt.selected=true;grp.appendChild(opt);});
    loteSel.appendChild(grp);
  });
  if(lotePresel) loteSel.value=lotePresel;
  onNeLoteChange();
  openMo('mo-estimacion');
}

function onNeLoteChange(){
  const loteClave=document.getElementById('ne-lote-sel').value;
  const lote=lotes.find(l=>l.clave===loteClave);
  
  // Mostrar/ocultar selector de planta
  const plantaDiv=document.getElementById('ne-planta-div');
  if(plantaDiv){
    const tieneDiv = lote && MODELOS_CON_DIVISION.includes(lote.proto);
    plantaDiv.style.display = tieneDiv ? 'block' : 'none';
    if(!tieneDiv) document.getElementById('ne-planta').value='completa';
  }
  
  // Filtrar contratos del lote
  const sel=document.getElementById('ne-contrato');
  sel.innerHTML='<option value="">— Sin contrato asignado —</option>';
  contratos.filter(c=>c.lote===loteClave||!loteClave).forEach(c=>{
    sel.innerHTML+=`<option value="${c.id}">${c.num} · ${c.contratista}</option>`;
  });
  sel.value='';
  document.getElementById('ne-contratista-display').value='';
}

function openEstimacionMoLote(contratoId){
  const ct=contratos.find(c=>c.id===contratoId);
  openEstimacionMo(ct?.lote||'');
  document.getElementById('ne-contrato').value=contratoId;
  onNeContratoChange();
}

function onNeContratoChange(){
  const cid=document.getElementById('ne-contrato').value;
  const c=contratos.find(x=>x.id===cid);
  if(c){
    document.getElementById('ne-lote-sel').value=c.lote;
    document.getElementById('ne-contratista-display').value=c.contratista;
    // Heredar planta del contrato
    const plantaSelect=document.getElementById('ne-planta');
    if(plantaSelect && c.planta){
      plantaSelect.value=c.planta;
    }
  }
}

function createEst(){
  const num=parseInt(document.getElementById('ne-num').value)||1;
  const lote=document.getElementById('ne-lote-sel').value;
  const contratoId=document.getElementById('ne-contrato').value;
  const contratista=document.getElementById('ne-contratista-display').value.trim();
  const fi=document.getElementById('ne-fi').value;
  const ff=document.getElementById('ne-ff').value;
  const notas=document.getElementById('ne-notas').value.trim();
  const iva=document.getElementById('ne-iva').value;
  const planta=document.getElementById('ne-planta')?.value||'completa'; // NUEVO
  
  if(!lote){alert('Selecciona el lote.');return;}
  const loteObj=lotes.find(l=>l.clave===lote);
  if(!loteObj){alert('Lote no encontrado.');return;}
  const contrato=contratos.find(c=>c.id===contratoId);
  const id='E'+(neId++);
  // Usar paquetes del contrato, o todos los del catálogo si no hay contrato
  const paquetes=contrato?contrato.paquetes:
    [...new Set(getCatalogoPara(lote,loteObj.proto).map(c=>c.paquete))];
  estimaciones.push({
    id,num,lote,proto:loteObj.proto,etapa:loteObj.etapa,
    contratoId:contratoId||null,
    contratista:contrato?contrato.contratista:contratista,
    paquetes,fi,ff,notas,iva,estado:'borrador',items:[],planta
  });
  closeMo('mo-estimacion');
  renderEstimaciones();renderPresupuesto();renderDashboard();
  openEst(id);
  autoSave();
  toast(`Est.${num} — ${lote} creada ✓`);
}

// ══════════════════════════════════════════════════════════════════════════════
// IMPORTACIÓN MASIVA DE ESTIMACIONES — VIVIENDA
// ══════════════════════════════════════════════════════════════════════════════

let _impEstData = null; // datos parseados pendientes de confirmar
let _impEstModo = 'csv'; // 'csv' | 'resumen'

function openImportEstimacionesMo(){
  _impEstData = null;
  _impEstModo = document.getElementById('imp-modo-csv')?.checked ? 'csv' : 'resumen';
  document.getElementById('imp-est-label').textContent = 'Arrastra el archivo o haz clic';
  document.getElementById('imp-est-preview').style.display = 'none';
  document.getElementById('imp-est-preview-txt').textContent = '';
  document.getElementById('imp-est-file').value = '';
  const btn = document.getElementById('imp-est-confirm');
  if(btn){ btn.disabled = true; btn.style.opacity = '.5'; }
  openMo('mo-import-est');
}

function onImpModoChange(){
  const modo = document.querySelector('input[name="imp-modo"]:checked')?.value || 'csv';
  _impEstModo = modo;
  const hint = document.getElementById('imp-est-cols-hint');
  if(!hint) return;
  if(modo === 'resumen'){
    hint.innerHTML = 'Columnas CSV resumen: <strong>NumEst · Lote · Contratista · FechaInicio · FechaFin · IVA · Estado · ClavePaquete · AvancePct</strong><br>Opcionales: Notas · Planta · (una fila por paquete de trabajo)';
  } else {
    hint.innerHTML = 'Columnas CSV detalle: <strong>NumEst · Lote · Contratista · FechaInicio · FechaFin · IVA · Estado · ClavePaquete · ClaveConcepto · CantidadEjecutada</strong><br>Opcionales: Notas · Planta';
  }
  // Resetear archivo si hay uno cargado
  _impEstData = null;
  document.getElementById('imp-est-preview').style.display = 'none';
  document.getElementById('imp-est-file').value = '';
  const btn = document.getElementById('imp-est-confirm');
  if(btn){ btn.disabled = true; btn.style.opacity = '.5'; }
}

function handleImportEstFile(file){
  if(!file) return;
  _impEstModo = document.querySelector('input[name="imp-modo"]:checked')?.value || 'csv';
  const label = document.getElementById('imp-est-label');
  label.textContent = `Procesando ${file.name}…`;

  const reader = new FileReader();
  reader.onload = (e) => {
    try{
      const text = e.target.result;
      const parsed = _impEstModo === 'resumen'
        ? _parseImportEstResumen(text)
        : _parseImportEstDetalle(text);

      _impEstData = parsed;
      _mostrarPreviewImportEst(parsed, file.name);
    } catch(err){
      label.textContent = '❌ Error al leer el archivo: ' + err.message;
      console.error(err);
    }
  };
  reader.readAsText(file, 'UTF-8');
}

// ── Parser modo DETALLE (una fila por concepto) ───────────────────────────
function _parseImportEstDetalle(text){
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l);
  if(lines.length < 2) throw new Error('El archivo está vacío o solo tiene encabezado.');

  const header = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/\s+/g,''));
  const idx = k => header.indexOf(k);

  // Columnas requeridas
  const REQ = ['numest','lote','clavepaquete','claveconcepto','cantidadejecutada'];
  const missing = REQ.filter(k => idx(k) < 0);
  if(missing.length) throw new Error(`Faltan columnas: ${missing.join(', ')}`);

  const byEst = {}; // key: numEst+'|'+lote → {meta, conceptos:{clave:{pq,claveConcepto,cant}}}

  for(let i = 1; i < lines.length; i++){
    const raw = lines[i]; if(!raw) continue;
    // Soporte para campos con comas dentro de comillas
    const cols = _csvSplit(raw);
    const g = k => (cols[idx(k)] || '').trim();

    const numEst   = parseInt(g('numest')) || 0;
    const lote     = g('lote');
    const pq       = g('clavepaquete').toUpperCase();
    const clv      = g('claveconcepto');
    const cant     = parseFloat(g('cantidadejecutada')) || 0;
    if(!numEst || !lote || !clv) continue;

    const key = numEst + '|' + lote;
    if(!byEst[key]){
      byEst[key] = {
        numEst,
        lote,
        contratista: g('contratista') || '',
        fi:   g('fechainicio') || g('fi') || '',
        ff:   g('fechafin')    || g('ff') || '',
        iva:  g('iva')  || 'exento',
        estado: g('estado') || 'cerrada',
        notas:  g('notas') || '',
        planta: g('planta') || 'completa',
        conceptos: []
      };
    }
    byEst[key].conceptos.push({ pq, clv, cant });
  }

  const result = Object.values(byEst);
  if(!result.length) throw new Error('No se encontraron filas válidas.');
  return { modo: 'detalle', estimaciones: result };
}

// ── Parser modo RESUMEN (una fila por paquete con % avance) ───────────────
function _parseImportEstResumen(text){
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l);
  if(lines.length < 2) throw new Error('El archivo está vacío.');

  const header = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/\s+/g,''));
  const idx = k => header.indexOf(k);

  const REQ = ['numest','lote','clavepaquete','avancepct'];
  const missing = REQ.filter(k => idx(k) < 0);
  if(missing.length) throw new Error(`Faltan columnas: ${missing.join(', ')}`);

  const byEst = {};
  for(let i = 1; i < lines.length; i++){
    const cols = _csvSplit(lines[i]);
    const g = k => (cols[idx(k)] || '').trim();
    const numEst = parseInt(g('numest')) || 0;
    const lote   = g('lote');
    const pq     = g('clavepaquete').toUpperCase();
    const avPct  = parseFloat(g('avancepct').replace('%','')) || 0;
    if(!numEst || !lote || !pq) continue;

    const key = numEst + '|' + lote;
    if(!byEst[key]){
      byEst[key] = {
        numEst, lote,
        contratista: g('contratista') || '',
        fi: g('fechainicio') || g('fi') || '',
        ff: g('fechafin')    || g('ff') || '',
        iva: g('iva') || 'exento',
        estado: g('estado') || 'cerrada',
        notas: g('notas') || '',
        planta: g('planta') || 'completa',
        paquetes: []
      };
    }
    byEst[key].paquetes.push({ pq, avPct: Math.min(100, Math.max(0, avPct)) });
  }

  const result = Object.values(byEst);
  if(!result.length) throw new Error('No se encontraron filas válidas.');
  return { modo: 'resumen', estimaciones: result };
}

// ── CSV split respetando comillas ─────────────────────────────────────────
function _csvSplit(line){
  const result = []; let cur = ''; let inQ = false;
  for(let i = 0; i < line.length; i++){
    const ch = line[i];
    if(ch === '"'){ inQ = !inQ; continue; }
    if(ch === ',' && !inQ){ result.push(cur); cur = ''; continue; }
    cur += ch;
  }
  result.push(cur);
  return result;
}

// ── Preview del resultado ─────────────────────────────────────────────────
function _mostrarPreviewImportEst(parsed, filename){
  const ests = parsed.estimaciones;
  const label = document.getElementById('imp-est-label');
  const preview = document.getElementById('imp-est-preview');
  const previewTxt = document.getElementById('imp-est-preview-txt');
  const btn = document.getElementById('imp-est-confirm');

  // Contar duplicados vs nuevas
  let nuevas = 0, duplicadas = 0, sinLote = 0;
  ests.forEach(e => {
    const loteObj = lotes.find(l => l.clave === e.lote);
    if(!loteObj){ sinLote++; return; }
    const yaExiste = estimaciones.some(x => x.num === e.numEst && x.lote === e.lote);
    if(yaExiste) duplicadas++; else nuevas++;
  });

  label.textContent = `✅ ${filename} — ${ests.length} estimaciones detectadas`;
  const totalConc = parsed.modo === 'detalle'
    ? ests.reduce((a,e) => a + (e.conceptos?.length || 0), 0)
    : ests.reduce((a,e) => a + (e.paquetes?.length || 0), 0);

  previewTxt.innerHTML =
    `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px">
      <div><div style="font-size:8px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">Estimaciones</div><div style="font-family:var(--mono);font-size:14px;color:var(--text);font-weight:600">${ests.length}</div></div>
      <div><div style="font-size:8px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${parsed.modo==='detalle'?'Conceptos':'Paquetes'}</div><div style="font-family:var(--mono);font-size:14px;color:var(--text);font-weight:600">${totalConc}</div></div>
      <div><div style="font-size:8px;color:var(--accent2);text-transform:uppercase;letter-spacing:.6px">A importar</div><div style="font-family:var(--mono);font-size:14px;color:var(--accent2);font-weight:600">${nuevas}</div></div>
      <div><div style="font-size:8px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">Ya existen (omitir)</div><div style="font-family:var(--mono);font-size:14px;color:var(--text3);font-weight:600">${duplicadas}</div></div>
    </div>` +
    (sinLote > 0 ? `<div style="color:var(--danger);font-size:10px;margin-bottom:6px">⚠️ ${sinLote} estimación(es) con lote no reconocido — se omitirán</div>` : '') +
    `<div style="font-size:9px;color:var(--text3);border-top:1px solid var(--border);padding-top:6px;margin-top:4px">
      ${ests.slice(0,8).map(e => {
        const loteOk = lotes.find(l => l.clave === e.lote);
        const yaExiste = estimaciones.some(x => x.num === e.numEst && x.lote === e.lote);
        const icon = !loteOk ? '❌' : yaExiste ? '⏭' : '✅';
        const clr = !loteOk ? 'var(--danger)' : yaExiste ? 'var(--text3)' : 'var(--accent2)';
        return `<div style="color:${clr}">${icon} Est.${String(e.numEst).padStart(2,'0')} · ${e.lote} · ${e.fi||'—'} – ${e.ff||'—'} · ${parsed.modo==='detalle'?(e.conceptos?.length||0)+' conceptos':(e.paquetes?.length||0)+' paquetes'}</div>`;
      }).join('')}
      ${ests.length > 8 ? `<div style="color:var(--text3);margin-top:2px">… y ${ests.length-8} más</div>` : ''}
    </div>`;

  preview.style.display = 'block';

  if(nuevas > 0 && btn){
    btn.disabled = false; btn.style.opacity = '1';
    btn.textContent = `Importar ${nuevas} estimación${nuevas>1?'es':''}`;
  } else if(btn){
    btn.disabled = true; btn.style.opacity = '.5';
    btn.textContent = 'Nada nuevo para importar';
  }
}

// ── Confirmar importación ─────────────────────────────────────────────────
function confirmarImportEst(){
  if(!_impEstData) return;
  const { modo, estimaciones: rows } = _impEstData;
  let importadas = 0, omitidas = 0, errores = [];

  rows.forEach(e => {
    const loteObj = lotes.find(l => l.clave === e.lote);
    if(!loteObj){ omitidas++; return; }
    if(estimaciones.some(x => x.num === e.numEst && x.lote === e.lote)){ omitidas++; return; }

    const catLote = getCatalogoPara(e.lote, loteObj.proto);
    if(!catLote?.length){ errores.push(`Sin catálogo para ${e.lote}`); omitidas++; return; }

    // Buscar contrato del lote si existe
    const contratoExist = contratos.find(c => c.lote === e.lote);
    const paquetesEst = contratoExist
      ? contratoExist.paquetes
      : [...new Set(catLote.map(c => c.paquete))];

    const id = 'E' + (neId++);
    let items = [];

    if(modo === 'detalle'){
      // Una entrada por concepto con cantidad exacta
      e.conceptos.forEach(row => {
        // Buscar por clave de concepto en el catálogo del lote
        const catRow = catLote.find(c =>
          c.clave?.trim().toUpperCase() === row.clv?.trim().toUpperCase() &&
          c.paquete?.trim().toUpperCase() === row.pq?.trim().toUpperCase()
        ) || catLote.find(c =>
          c.clave?.trim().toUpperCase() === row.clv?.trim().toUpperCase()
        );

        if(!catRow){ errores.push(`Concepto no encontrado: ${row.clv} (lote ${e.lote})`); return; }
        const cantMax = catRow.cantidad || 0;
        const cantEjec = Math.min(cantMax, Math.max(0, row.cant));
        if(cantEjec > 0) items.push({ cid: catRow._id, cantEjec });
      });
    } else {
      // Modo resumen: % de avance por paquete → distribuir proporcionalmente sobre cantidades del catálogo
      e.paquetes.forEach(row => {
        const concPq = catLote.filter(c =>
          c.paquete?.trim().toUpperCase() === row.pq?.trim().toUpperCase()
        );
        if(!concPq.length){ errores.push(`Paquete no encontrado: ${row.pq} (lote ${e.lote})`); return; }
        const factor = row.avPct / 100;
        concPq.forEach(c => {
          const cantEjec = Math.min(c.cantidad, +(c.cantidad * factor).toFixed(4));
          if(cantEjec > 0) items.push({ cid: c._id, cantEjec });
        });
      });
    }

    estimaciones.push({
      id,
      num: e.numEst,
      lote: e.lote,
      proto: loteObj.proto,
      etapa: loteObj.etapa,
      contratoId: contratoExist?.id || null,
      contratista: e.contratista || contratoExist?.contratista || '',
      paquetes: paquetesEst,
      fi: e.fi, ff: e.ff,
      notas: e.notas || '',
      iva: e.iva || 'exento',
      planta: e.planta || 'completa',
      estado: e.estado === 'cerrada' ? 'cerrada' : e.estado === 'progreso' ? 'progreso' : 'cerrada',
      items
    });
    importadas++;
  });

  autoSave();
  renderEstimaciones();
  renderPresupuesto();
  renderDashboard();
  closeMo('mo-import-est');

  let msg = `✅ ${importadas} estimación${importadas>1?'es':''} importada${importadas>1?'s':''}.`;
  if(omitidas) msg += ` ${omitidas} omitida${omitidas>1?'s':''} (ya existían o sin lote).`;
  if(errores.length) msg += ` ${errores.length} advertencia${errores.length>1?'s':''}.`;
  toast(msg);
  if(errores.length) console.warn('[ImportEst] Advertencias:', errores);
}

// ── Plantilla CSV detalle ─────────────────────────────────────────────────
function descargarPlantillaImportEst(){
  const header = 'NumEst,Lote,Contratista,FechaInicio,FechaFin,IVA,Estado,ClavePaquete,ClaveConcepto,CantidadEjecutada,Notas,Planta';
  const ejemplos = [
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,PRE,PRE-001,1,Preliminares terminados,completa',
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,CIM,CIM-001,85.50,Cimentación parcial,completa',
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,CIM,CIM-002,12,Cimentación acero,completa',
    '2,POS47,Construcciones ABC,2025-02-16,2025-03-15,exento,cerrada,CIM,CIM-001,20,Segunda estimación,completa',
    '2,POS47,Construcciones ABC,2025-02-16,2025-03-15,exento,cerrada,MPB,MPB-001,45,Muros planta baja,a',
    '1,RAV30,Constructora XYZ,2025-01-10,2025-02-10,exento,cerrada,PRE,PRE-001,1,,completa',
  ].join('\n');
  const blob = new Blob([header + '\n' + ejemplos], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'plantilla_historial_estimaciones_detalle.csv'; a.click();
  URL.revokeObjectURL(url);
  toast('Plantilla detalle descargada');
}

// ── Plantilla CSV resumen ─────────────────────────────────────────────────
function descargarPlantillaResumenImportEst(){
  const header = 'NumEst,Lote,Contratista,FechaInicio,FechaFin,IVA,Estado,ClavePaquete,AvancePct,Notas,Planta';
  const ejemplos = [
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,PRE,100%,Est.1 terminada,completa',
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,CIM,60%,,completa',
    '1,POS47,Construcciones ABC,2025-01-15,2025-02-15,exento,cerrada,MPB,25%,,a',
    '2,POS47,Construcciones ABC,2025-02-16,2025-03-15,exento,cerrada,CIM,100%,,completa',
    '2,POS47,Construcciones ABC,2025-02-16,2025-03-15,exento,cerrada,MPB,75%,,a',
    '1,RAV30,Constructora XYZ,2025-01-10,2025-02-10,exento,cerrada,PRE,100%,,completa',
    '1,RAV30,Constructora XYZ,2025-01-10,2025-02-10,exento,cerrada,CIM,40%,,completa',
  ].join('\n');
  const blob = new Blob([header + '\n' + ejemplos], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'plantilla_historial_estimaciones_resumen.csv'; a.click();
  URL.revokeObjectURL(url);
  toast('Plantilla resumen descargada');
}

function goEstMain(){
  goSubModule('vivienda','estimaciones');
  const mainView=document.getElementById('est-main');
  const detView =document.getElementById('viv-est-det');
  if(mainView) mainView.classList.add('active');
  if(detView)  detView.classList.remove('active');
  activeEstId=null;
  renderEstimaciones();
}



// Override modular de Urbanización: presupuesto por concepto, contrato, estimaciones y programa
if(typeof urbPresConceptos==='undefined') urbPresConceptos = [];
let editingUrbConceptId = null;
const URB_UI_STAGES = [
  {id:'E0', nom:'Etapa 0', desc:'Infraestructura Común'},
  {id:'E1', nom:'Etapa 1', desc:'Urbanización'},
  {id:'E2', nom:'Etapa 2', desc:'Urbanización'},
  {id:'E3', nom:'Etapa 3', desc:'Urbanización'}
];

function _urbStageLabel(id){ return (URB_UI_STAGES.find(x=>x.id===id)?.nom)||id||'—'; }
function _urbEsc(v){ return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function _urbNorm(v){ return String(v||'').trim().toUpperCase(); }
function _urbConcept(id){ return urbPresConceptos.find(c=>c.id===id); }
function _urbConceptosEtapa(etapaId){ return urbPresConceptos.filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===etapaId); }
function _urbPresupuestoEtapa(etapaId){ return _urbConceptosEtapa(etapaId).reduce((a,c)=>a+(c.presupuesto||0),0); }
function _urbExecConcepto(conceptoId, excludeEstId){
  // 🚀 OPTIMIZACIÓN: Single-pass loop en lugar de nested reduce
  let total = 0;
  for(const est of urbEstimaciones) {
    if(excludeEstId && est.id === excludeEstId) continue;
    for(const it of (est.items || [])) {
      if(it.conceptoId === conceptoId) {
        total += it.monto || 0;
      }
    }
  }
  return total;
}
function _urbEstimadoEtapa(etapaId){
  // 🚀 OPTIMIZACIÓN: Single-pass loop
  let total = 0;
  for(const e of urbEstimaciones) {
    if((e.etapa || 'E2') === etapaId) {
      for(const it of (e.items || [])) {
        total += it.monto || 0;
      }
    }
  }
  return total;
}
function _urbSemanas(fi, ff){
  if(!fi||!ff) return '';
  const n=Math.max(1,Math.ceil((new Date(ff)-new Date(fi))/(7*864e5)));
  return Number.isFinite(n)?n:'';
}
function _urbGetProgConcepto(etapaId, conceptoId){
  if(!urbProgramas[etapaId]) urbProgramas[etapaId]={fechaInicio:'',conceptos:{}};
  if(!urbProgramas[etapaId].conceptos) urbProgramas[etapaId].conceptos={};
  if(!urbProgramas[etapaId].conceptos[conceptoId]) urbProgramas[etapaId].conceptos[conceptoId]={fi:'',ff:'',avFisico:0};
  return urbProgramas[etapaId].conceptos[conceptoId];
}
function _urbAvanceProgConcepto(p){
  if(!p?.fi||!p?.ff) return null;
  const fi=new Date(p.fi), ff=new Date(p.ff), hoy=new Date();
  fi.setHours(0,0,0,0); ff.setHours(0,0,0,0); hoy.setHours(0,0,0,0);
  if(hoy<=fi) return 0;
  if(hoy>=ff) return 100;
  return Math.max(0,Math.min(100,((hoy-fi)/(ff-fi))*100));
}
function _urbAvanceProgEtapa(etapaId){
  const vals=_urbConceptosEtapa(etapaId).map(c=>_urbAvanceProgConcepto(_urbGetProgConcepto(etapaId,c.id))).filter(v=>v!=null);
  return vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:null;
}
function _urbAvanceFisicoEtapa(etapaId){
  const vals=_urbConceptosEtapa(etapaId).map(c=>_urbGetProgConcepto(etapaId,c.id).avFisico||0).filter(v=>v>0);
  return vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;
}

function renderUrbanizacion(sub){
  const activeSub = sub || activeSubModule['urbanizacion'] || 'presupuesto';
  activeSubModule['urbanizacion'] = activeSub;
  ['presupuesto','programacion','estimaciones'].forEach(s=>{
    const el=document.getElementById('urb-sub-'+s);
    const tab=document.getElementById('vt-urb-'+s);
    if(el){ el.style.display=s===activeSub?'block':'none'; el.classList.toggle('active',s===activeSub); }
    if(tab) tab.classList.toggle('active',s===activeSub);
  });
  if(activeSub==='presupuesto') _renderUrbPresupuesto();
  else if(activeSub==='programacion') _renderUrbProgramacion();
  else _renderUrbEstimaciones();
  updateSidebar();
}

function _renderUrbPresupuesto(){
  const soloConcepts = urbPresConceptos.filter(c=>c.tipo!=='agrupador');
  const nAgrups = urbPresConceptos.filter(c=>c.tipo==='agrupador').length;
  const pres     = soloConcepts.reduce((a,c)=>a+(c.presupuesto||0),0);
  const ivaTotal = soloConcepts.reduce((a,c)=>a+(c.presupuesto||0)*(c.iva!=null?c.iva:0.16),0);
  const totalConIva = pres + ivaTotal;
  const ejec = urbEstimaciones.reduce((a,e)=>a+((e.items||[]).reduce((s,it)=>s+(it.monto||0),0)),0);
  const av   = totalConIva>0?(ejec/totalConIva)*100:0;
  _setEl('upk-cont',   pres>0?fmtP(pres):'Sin presupuesto');
  _setEl('upk-cont-s', `${soloConcepts.length} conceptos${nAgrups?' · '+nAgrups+' agrupadores':''} · +IVA ${fmtP(ivaTotal)} · Total ${fmtP(totalConIva)}`);
  _setEl('upk-ejec',   fmtP(ejec));
  _setEl('upk-ejec-s', `${urbEstimaciones.length} estimaciones`);
  _setEl('upk-av',     fmtPct(av));
  _setEl('upk-saldo',  fmtP(Math.max(0,totalConIva-ejec)));
  const bar = document.getElementById('upk-av-bar');
  if(bar){ bar.style.width=`${Math.min(100,av).toFixed(1)}%`; bar.style.background=pctColor(av); }
  renderUrbPresContainer();
}

let _urbPresGroupBy = 'subpartida'; // 'subpartida' | 'etapa' | 'plano'

function renderUrbPresContainer(){
  const cont=document.getElementById('urb-pres-container');
  if(!cont) return;
  if(!urbPresConceptos.length){
    cont.innerHTML='<div class="empty"><div class="empty-icon">🛣️</div><div class="empty-title">Sin conceptos presupuestales</div><div class="empty-sub">Usa "⬆ Cargar CSV" o "+ Concepto" para comenzar.</div></div>';
    return;
  }

  // Separar agrupadores y conceptos
  const agrupadores = urbPresConceptos.filter(c=>c.tipo==='agrupador');
  const conceptos   = urbPresConceptos.filter(c=>c.tipo!=='agrupador');

  // Agrupar conceptos: primero bajo su agrupador, luego por partida→subpartida
  // Estructura: [{label, tipo:'agrupador'|'partida', items:[], key}]
  const grupos = [];
  const usados = new Set();

  // Agrupadores definidos explícitamente
  agrupadores.forEach(ag=>{
    const hijos = conceptos.filter(c=>c.agrupadorId===ag.id);
    grupos.push({label:`${ag.clave?' ['+ag.clave+'] ':''}${ag.concepto}`, tipo:'agrupador', agId:ag.id, agItem:ag, items:hijos, key:'ag_'+ag.id});
    hijos.forEach(h=>usados.add(h.id));
  });

  // Conceptos sin agrupador — agrupar por Partida → Subpartida
  const sinAgrupar = conceptos.filter(c=>!usados.has(c.id));
  const subGrupos = {};
  sinAgrupar.forEach(c=>{
    const partida    = c.partida||'Sin partida';
    const subpartida = c.subpartida||c.subcuenta||'Sin subpartida';
    const gk = partida+'|||'+subpartida;
    if(!subGrupos[gk]) subGrupos[gk]={partida,subpartida,items:[]};
    subGrupos[gk].items.push(c);
  });
  Object.entries(subGrupos).sort(([a],[b])=>a.localeCompare(b)).forEach(([gk,g])=>{
    grupos.push({label:`${g.partida} › ${g.subpartida}`, tipo:'partida', partida:g.partida, subpartida:g.subpartida, items:g.items, key:'pt_'+gk.replace(/[^a-zA-Z0-9]/g,'_')});
  });

  // Columnas de la tabla
  const THs = `
    <th style="padding:6px 10px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Clave</th>
    <th style="padding:6px 10px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Etapa</th>
    <th style="padding:6px 10px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Cuenta catálogo</th>
    <th style="padding:6px 10px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Concepto / Subcuenta</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Cantidad</th>
    <th style="padding:6px 10px;text-align:center;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Unidad</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">P.U.</th>
    <th style="padding:6px 10px;text-align:center;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">IVA</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Pres. neto</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--accent3);font-family:var(--display)">+IVA</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Total c/IVA</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--accent2);font-family:var(--display)">Estimado</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--accent);font-family:var(--display)">Saldo</th>
    <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;text-transform:uppercase;color:var(--text3);font-family:var(--display)">%</th>
    <th style="padding:6px 10px;width:60px"></th>`;

  let html = '';

  grupos.forEach(g=>{
    const gPres = g.items.reduce((s,c)=>s+(c.presupuesto||0),0);
    const gIva  = g.items.reduce((s,c)=>s+(c.presupuesto||0)*(c.iva!=null?c.iva:0.16),0);
    const gTotal= gPres+gIva;
    const gEjec = g.items.reduce((s,c)=>s+_urbExecConcepto(c.id),0);
    const gAv   = gTotal>0?(gEjec/gTotal)*100:0;
    const isCollapsed = _urbGruposCollapsed[g.key];

    // Encabezado de grupo
    const isAgrupador = g.tipo === 'agrupador';
    const hdrBg   = isAgrupador ? 'rgba(91,155,255,.06)' : 'var(--bg2)';
    const hdrClr  = isAgrupador ? 'var(--accent)' : 'var(--text3)';
    const hdrIcon = isAgrupador ? '⊞' : '▶';

    html += `<div style="margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:${hdrBg};border:1px solid var(--border);border-radius:${isCollapsed?'8px':'8px 8px 0 0'};cursor:pointer;user-select:none" onclick="_urbToggleGrupo('${g.key}')">
        <span id="ugrp-arr-${g.key}" style="font-size:9px;color:${hdrClr};display:inline-block;transform:rotate(${isCollapsed?0:90}deg);transition:transform .15s;width:10px">${hdrIcon}</span>
        ${isAgrupador?`<span style="font-size:9px;background:rgba(91,155,255,.12);color:var(--accent);padding:1px 6px;border-radius:4px;font-weight:700;font-family:var(--display)">AGRUPADOR</span>`:``}
        <span style="font-size:${isAgrupador?'12px':'11px'};font-weight:${isAgrupador?'800':'600'};color:${isAgrupador?'var(--text)':'var(--text2)'};font-family:var(--display)">${_urbEsc(g.label)}</span>
        ${isAgrupador?`
          <button class="btn btn-ghost btn-sm" style="font-size:8px;padding:1px 6px;margin-left:4px" onclick="event.stopPropagation();abrirModalPresUrb('${g.agId}')">✎</button>
          <button class="btn btn-ghost btn-sm" style="font-size:8px;padding:1px 6px;color:var(--danger)" onclick="event.stopPropagation();deleteUrbAgrupador('${g.agId}')">✕</button>`
        :`<button class="btn btn-ghost btn-sm" style="font-size:8px;padding:1px 8px;margin-left:4px;color:var(--accent2);border-color:rgba(38,228,168,.3)" onclick="event.stopPropagation();openUrbContratoMo({subpartida:${JSON.stringify(g.subpartida||g.label||'')},etapa:${JSON.stringify(g.items[0]?.etapa||'E2')}})">+ Contrato</button>`}
        <span style="font-size:9px;color:var(--text3);margin-left:2px">${g.items.length} concepto${g.items.length!==1?'s':''}</span>
        <div style="margin-left:auto;display:flex;gap:18px;align-items:center">
          <span style="font-family:var(--mono);font-size:10px;color:var(--text2)" title="Presupuesto neto">${fmtP(gPres)}</span>
          <span style="font-family:var(--mono);font-size:10px;color:var(--accent3)" title="+IVA">${gIva>0?'+'+fmtP(gIva):'Exento'}</span>
          <span style="font-family:var(--mono);font-size:11px;color:var(--text);font-weight:700" title="Total c/IVA">${fmtP(gTotal)}</span>
          <span style="font-family:var(--mono);font-size:10px;color:var(--accent2)" title="Estimado">${gEjec>0?fmtP(gEjec):'—'}</span>
          <div style="display:flex;align-items:center;gap:5px">
            <div style="width:50px;height:3px;background:var(--bg3);border-radius:2px"><div style="height:3px;border-radius:2px;width:${Math.min(100,gAv).toFixed(1)}%;background:${pctColor(gAv)}"></div></div>
            <span style="font-family:var(--mono);font-size:9px;color:${pctColor(gAv)};min-width:28px">${gTotal>0?fmtPct(gAv):'—'}</span>
          </div>
        </div>
      </div>
      <div id="ugrp-body-${g.key}" style="display:${isCollapsed?'none':'block'};background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 8px 8px;overflow:hidden">
        ${g.items.length===0?
          `<div style="padding:14px 16px;display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:10px;color:var(--text3)">Sin conceptos aún</span>
            ${isAgrupador?`<button class="btn btn-primary btn-sm" style="font-size:9px" onclick="abrirModalPresUrb({ag:'${g.agId}'})">+ Concepto</button>`:''}
          </div>`
        :`<table style="width:100%;border-collapse:collapse">
          <thead><tr style="background:var(--bg3);border-bottom:1px solid var(--border)">${THs}</tr></thead>
          <tbody>${g.items.map((c,i)=>{
            const ejec    = _urbExecConcepto(c.id);
            const cIva    = c.iva!=null?c.iva:0.16;
            const cIvaAmt = (c.presupuesto||0)*cIva;
            const cTotal  = (c.presupuesto||0)+cIvaAmt;
            const cSaldo  = cTotal - ejec;
            const cAv     = cTotal>0?(ejec/cTotal)*100:0;
            const ivaLbl  = cIva===0?'Exento':(cIva*100).toFixed(0)+'%';
            const ivaClr  = cIva===0?'var(--text3)':cIva===0.16?'var(--accent3)':'var(--accent)';
            // Jerarquía de cuenta
            const cuentaTxt = c.cuentaClave
              ? `<span style="font-family:var(--mono);font-size:9px;font-weight:700;color:var(--accent)">${_urbEsc(c.cuentaClave)}</span><span style="font-size:9px;color:var(--text3)"> ${_urbEsc(c.cuentaNom||'')}</span>`
              : `<span style="font-size:9px;color:var(--text3)">—</span>`;
            return `<tr onclick="abrirModalPresUrb('${c.id}')" style="cursor:pointer;background:${i%2===0?'var(--card)':'var(--bg2)'};border-bottom:1px solid rgba(255,255,255,.03)">
              <td style="padding:7px 10px;font-family:var(--mono);font-size:9px;font-weight:700;color:var(--text)">${_urbEsc(c.clave||'—')}</td>
              <td style="padding:7px 10px"><span class="erc-badge erc-${String(c.etapa||'E2').toLowerCase()}" style="font-size:8px">${_urbEsc(c.etapa||'E2')}</span></td>
              <td style="padding:7px 10px">${cuentaTxt}</td>
              <td style="padding:7px 10px">
                <div style="font-size:10px;color:var(--text);font-weight:500">${_urbEsc(c.concepto||'—')}</div>
                ${c.subcuenta?`<div style="font-size:9px;color:var(--text3)">${_urbEsc(c.subcuenta)}</div>`:''}
              </td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:9px;color:var(--text2)">${c.cantidad>0?c.cantidad.toLocaleString('es-MX'):'—'}</td>
              <td style="padding:7px 10px;text-align:center;font-size:9px;color:var(--text3)">${_urbEsc(c.unidad||'—')}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:9px;color:var(--text2)">${c.precioUnitario>0?fmtP(c.precioUnitario):'—'}</td>
              <td style="padding:7px 10px;text-align:center"><span style="font-size:9px;font-weight:700;color:${ivaClr};background:${cIva===0?'rgba(255,255,255,.04)':'rgba(245,158,42,.1)'};padding:2px 6px;border-radius:4px">${ivaLbl}</span></td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px">${fmtP(c.presupuesto||0)}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:var(--accent3)">${cIva>0?fmtP(cIvaAmt):'—'}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;font-weight:600">${fmtP(cTotal)}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:var(--accent2)">${ejec>0?fmtP(ejec):'—'}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${cSaldo<0?'var(--danger)':'var(--text2)'}">${(c.presupuesto||0)?fmtP(cSaldo):'—'}</td>
              <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${pctColor(cAv)}">${(c.presupuesto||0)?fmtPct(cAv):'—'}</td>
              <td style="padding:7px 10px;white-space:nowrap">
                <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 6px" onclick="event.stopPropagation();abrirModalPresUrb('${c.id}')">✎</button>
                <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:2px 6px;color:var(--danger);margin-left:2px" onclick="event.stopPropagation();deleteUrbConceptoDirecto('${c.id}')" title="Eliminar">✕</button>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table>
        ${isAgrupador?`<div style="padding:7px 12px;background:rgba(0,0,0,.1);border-top:1px solid var(--border);display:flex;justify-content:flex-end">
          <button class="btn btn-ghost btn-sm" style="font-size:9px;color:var(--accent2)" onclick="abrirModalPresUrb({ag:'${g.agId}'})">+ Concepto</button>
        </div>`:''}
        `}
      </div>
    </div>`;
  });

  // Total global
  const totPres = conceptos.reduce((s,c)=>s+(c.presupuesto||0),0);
  const totIva  = conceptos.reduce((s,c)=>s+(c.presupuesto||0)*(c.iva!=null?c.iva:0.16),0);
  const totCIva = totPres + totIva;
  const totEjec = conceptos.reduce((s,c)=>s+_urbExecConcepto(c.id),0);
  const totSaldo= totCIva - totEjec;
  const totAv   = totCIva>0?(totEjec/totCIva)*100:0;
  html += `<div style="display:flex;justify-content:flex-end;gap:20px;padding:10px 14px;background:var(--bg2);border:1px solid var(--border);border-radius:8px;font-size:10px;font-family:var(--mono)">
    <span style="color:var(--text3);font-family:var(--display);font-weight:700;letter-spacing:.5px;text-transform:uppercase;font-size:8px;align-self:center">TOTAL GLOBAL</span>
    <span title="Presupuesto neto" style="color:var(--text2)">${fmtP(totPres)}</span>
    <span title="+IVA" style="color:var(--accent3)">${totIva>0?'+'+fmtP(totIva):'Exento'}</span>
    <span title="Total c/IVA" style="color:var(--text);font-weight:700">${fmtP(totCIva)}</span>
    <span title="Estimado" style="color:var(--accent2)">${totEjec>0?fmtP(totEjec):'—'}</span>
    <span title="Saldo" style="color:var(--accent)">${fmtP(Math.max(0,totSaldo))}</span>
    <span title="% Avance" style="color:${pctColor(totAv)}">${totCIva>0?fmtPct(totAv):'—'}</span>
  </div>`;

  cont.innerHTML = html;
}

let _urbGruposCollapsed={};
function _urbToggleGrupo(key){
  _urbGruposCollapsed[key]=!_urbGruposCollapsed[key];
  const body=document.getElementById('ugrp-body-'+key);
  const arr=document.getElementById('ugrp-arr-'+key);
  if(body) body.style.display=_urbGruposCollapsed[key]?'none':'block';
  if(arr)  arr.style.transform=_urbGruposCollapsed[key]?'rotate(0deg)':'rotate(90deg)';
}

function getUrbPartidas(){
  // Obtener partidas únicas existentes
  const partidas = [...new Set(urbPresConceptos.map(c=>c.partida).filter(Boolean))].sort();
  return partidas;
}

function getUrbSubpartidas(){
  // Obtener subpartidas únicas existentes
  const subpartidas = [...new Set(urbPresConceptos.map(c=>c.subpartida).filter(Boolean))].sort();
  return subpartidas;
}

function getUrbCuentas(){
  // Obtener cuentas únicas (clave - nombre)
  const cuentas = [];
  const vistas = new Set();
  urbPresConceptos.forEach(c=>{
    if(c.cuentaClave && !vistas.has(c.cuentaClave)){
      vistas.add(c.cuentaClave);
      cuentas.push({clave: c.cuentaClave, nombre: c.cuentaNom||''});
    }
  });
  return cuentas.sort((a,b)=>a.clave.localeCompare(b.clave));
}

// abrirModalPresUrb(null)            → nuevo agrupador
// abrirModalPresUrb('id')            → editar agrupador o concepto existente
// abrirModalPresUrb({ag:'id'})       → nuevo concepto bajo ese agrupador
function abrirModalPresUrb(arg){
  editingUrbConceptId = null;
  let modo = 'agrupador';
  let agrupadorPresel = '';
  let item = null;

  if(arg && typeof arg === 'object' && arg.ag){
    modo = 'concepto';
    agrupadorPresel = arg.ag;
    item = { tipo:'concepto', clave:'', concepto:'', subcuenta:'', etapa:'E2',
      presupuesto:0, nota:'', partida:'Hard Cost', subpartida:'',
      cuentaGrupo:'', cuentaClave:'', cuentaNom:'', iva:0.16, lote:'', agrupadorId:agrupadorPresel };
  } else if(arg && typeof arg === 'string'){
    editingUrbConceptId = arg;
    item = _urbConcept(arg);
    if(!item) return;
    modo = (item.tipo === 'agrupador') ? 'agrupador' : 'concepto';
    if(modo === 'concepto') agrupadorPresel = item.agrupadorId || '';
  } else {
    modo = 'agrupador';
    item = { tipo:'agrupador', clave:'', concepto:'', etapa:'E2',
      nota:'', partida:'Hard Cost', subpartida:'', cuentaGrupo:'', cuentaClave:'', cuentaNom:'' };
  }

  // Destruir modal anterior si existe
  const old = document.getElementById('mo-pres-urb');
  if(old) old.remove();
  const mo = document.createElement('div');
  mo.id = 'mo-pres-urb'; mo.className = 'mo';
  mo.addEventListener('click', e=>{ if(e.target===mo) mo.classList.remove('open'); });
  document.body.appendChild(mo);

  const isAgr = modo === 'agrupador';
  const agPadre = !isAgr ? urbPresConceptos.find(c=>c.tipo==='agrupador'&&c.id===agrupadorPresel) : null;
  const titleTxt = isAgr ? (editingUrbConceptId?'Editar agrupador':'Nuevo agrupador')
                         : (editingUrbConceptId?'Editar concepto':'Nuevo concepto');

  mo.innerHTML = `<div class="mo-box" style="width:${isAgr?'540px':'700px'};max-width:97vw;padding:20px">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
      <span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:4px;font-family:var(--display);letter-spacing:.5px;
        ${isAgr?'background:rgba(91,155,255,.12);color:var(--accent)':'background:rgba(38,228,168,.12);color:var(--accent2)'}">
        ${isAgr?'AGRUPADOR':'CONCEPTO'}
      </span>
      <div class="mo-title" style="margin:0;flex:1">${titleTxt}</div>
      ${!isAgr && agPadre?`<span style="font-size:9px;color:var(--text3);font-family:var(--mono);background:var(--bg3);padding:2px 9px;border-radius:4px">
        agrupador: <strong style="color:var(--accent)">${_urbEsc(agPadre.clave?agPadre.clave+' — ':'')}${_urbEsc(agPadre.concepto)}</strong></span>`:''}
    </div>
    <input type="hidden" id="mpu-tipo" value="${modo}"/>
    <input type="hidden" id="mpu-ag-id" value="${agrupadorPresel}"/>

    <!-- IDENTIFICACIÓN -->
    <div class="mpu-sec-lbl" style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent2);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">Identificación</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:7px;margin-bottom:11px">
      <div><label class="fl">Clave</label>
        <input class="fi" id="mpu-clave" placeholder="${isAgr?'GRP-01':'3.3.1'}" value="${_urbEsc(item.clave||'')}"/>
      </div>
      <div><label class="fl">Etapa</label>
        <select class="fi" id="mpu-etapa">
          ${URB_UI_STAGES.map(e=>`<option value="${e.id}"${(item.etapa||'E2')===e.id?' selected':''}>${e.nom}</option>`).join('')}
        </select>
      </div>
      <div><label class="fl">${isAgr?'Nombre del agrupador *':'Concepto / Descripción *'}</label>
        <input class="fi" id="mpu-concepto" placeholder="${isAgr?'Ej: Infraestructura Hidráulica, Vialidades…':'Descripción del concepto presupuestal'}" value="${_urbEsc(item.concepto||'')}"/>
      </div>
    </div>
    ${!isAgr?`<div style="margin-bottom:11px"><label class="fl">Subcuenta / Área</label>
      <input class="fi" id="mpu-subcuenta" placeholder="Ej: RED SANITARIA / PAVIMENTO…" value="${_urbEsc(item.subcuenta||'')}"/>
    </div>`:''}

    <!-- CLASIFICACIÓN PRESUPUESTAL — cascada Hard Cost -->
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">${isAgr?'Clasificación del agrupador':'Cuenta del catálogo *'}</div>
    <div style="background:var(--bg3);border:1px solid var(--border);border-radius:7px;padding:10px;margin-bottom:11px">
      <div style="display:grid;grid-template-columns:1fr 2fr;gap:7px;margin-bottom:7px">
        <div>
          <label class="fl">Partida <span style="color:var(--accent3)">(Hard Cost)</span></label>
          <select class="fi" id="mpu-partida" onchange="mpuOnPartidaChange()" style="opacity:.7;pointer-events:none">
            <option value="Hard Cost" selected>Hard Cost</option>
          </select>
        </div>
        <div>
          <label class="fl">Subpartida</label>
          <select class="fi" id="mpu-subpartida" onchange="mpuOnSubpartidaChange()">
            <option value="">— Seleccionar subpartida —</option>
          </select>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:7px">
        <div>
          <label class="fl">Cuenta</label>
          <select class="fi" id="mpu-cuenta-grupo" onchange="mpuOnCuentaGrupoChange()">
            <option value="">— Seleccionar cuenta —</option>
          </select>
        </div>
        <div>
          <label class="fl">${isAgr?'Subcuenta / Clave (referencia)':'Subcuenta / Clave *'}</label>
          <select class="fi" id="mpu-cuenta-clave" onchange="mpuOnCuentaClaveChange()">
            <option value="">— Seleccionar —</option>
          </select>
        </div>
      </div>
      <div id="mpu-cuenta-info" style="font-size:9px;color:var(--text3);font-family:var(--mono);padding:4px 7px;background:var(--bg);border-radius:4px;min-height:22px;display:flex;align-items:center;gap:6px">
        <span>Selecciona la cuenta para vincular este ${isAgr?'agrupador':'concepto'} al reporte</span>
      </div>
    </div>

    <!-- PRESUPUESTO — solo conceptos -->
    ${!isAgr?`<div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent3);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">Presupuesto</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr 1fr;gap:7px;margin-bottom:11px">
      <div><label class="fl">Cantidad *</label>
        <input class="fi" id="mpu-cantidad" type="number" min="0" step="0.01" placeholder="0.00" value="${item.cantidad||''}" oninput="mpuRecalcTotal()"/>
      </div>
      <div><label class="fl">Precio unitario ($)</label>
        <input class="fi" id="mpu-precio" type="number" min="0" step="0.01" placeholder="0.00" value="${item.precioUnitario||''}" oninput="mpuRecalcTotal()"/>
      </div>
      <div><label class="fl">Presupuesto neto</label>
        <input class="fi" id="mpu-monto" type="number" min="0" step="0.01" placeholder="0.00" value="${item.presupuesto||''}" oninput="mpuRecalcManual()"/>
      </div>
      <div><label class="fl">IVA</label>
        <select class="fi" id="mpu-iva" onchange="mpuRecalcTotal()">
          <option value="0.16"${(item.iva===0.16||item.iva==null)?' selected':''}>16%</option>
          <option value="0"${item.iva===0?' selected':''}>Exento</option>
          <option value="0.08"${item.iva===0.08?' selected':''}>8% (frontera)</option>
        </select>
      </div>
      <div><label class="fl">Total c/IVA</label>
        <input class="fi" id="mpu-total-display" readonly style="background:var(--bg);color:var(--accent2);font-family:var(--mono);font-weight:700" value="$0.00"/>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:11px">
      <div><label class="fl">Unidad de medida</label>
        <input class="fi" id="mpu-unidad" placeholder="m², ml, pza, global…" value="${_urbEsc(item.unidad||'')}"/>
      </div>
      <div><label class="fl">Lote</label>
        <select class="fi" id="mpu-lote">${_egresoLoteOptions(item.lote||'')}</select>
      </div>
    </div>`:''}

    <div><label class="fl">Notas</label>
      <input class="fi" id="mpu-nota" placeholder="Observaciones…" value="${_urbEsc(item.nota||'')}"/>
    </div>

    <div class="mo-actions" style="justify-content:space-between;margin-top:14px">
      <button class="btn btn-ghost btn-sm" onclick="deleteUrbConcepto()" style="${editingUrbConceptId?'':'visibility:hidden'}">Eliminar</button>
      <div style="display:flex;gap:7px">
        <button class="btn btn-ghost btn-sm" onclick="closeMo('mo-pres-urb')">Cancelar</button>
        <button class="btn btn-primary btn-sm" onclick="guardarPresUrb()">Guardar</button>
      </div>
    </div>
  </div>`;

  mo.classList.add('open');

  setTimeout(()=>{
    // Cascada siempre desde Hard Cost
    mpuOnPartidaChange('Hard Cost', item.subpartida||'', item.cuentaGrupo||'', item.cuentaClave||'');
    if(!isAgr) mpuRecalcTotal();
  }, 40);
}

// ── Toggle tipo ya no necesario (flujo fijo), se mantiene como stub ──
function mpuSetTipo(tipo){}

// ── Cascada de cuenta ────────────────────────────────────────────────────
function mpuOnPartidaChange(partidaVal, subpartidaVal, cuentaGrupoVal, cuentaClaveVal){
  const partida = partidaVal || document.getElementById('mpu-partida')?.value || '';
  const subSel   = document.getElementById('mpu-subpartida');
  const grpSel   = document.getElementById('mpu-cuenta-grupo');
  const clvSel   = document.getElementById('mpu-cuenta-clave');
  if(!subSel) return;

  // Subpartidas únicas para la partida
  const subs = [...new Set(CATALOGO_CUENTAS.filter(c=>!partida||c.partida===partida).map(c=>c.subpartida).filter(Boolean))].sort();
  subSel.innerHTML = '<option value="">— Seleccionar subpartida —</option>' +
    subs.map(s=>`<option value="${_urbEsc(s)}"${s===subpartidaVal?' selected':''}>${_urbEsc(s)}</option>`).join('');
  grpSel.innerHTML = '<option value="">— Seleccionar cuenta —</option>';
  clvSel.innerHTML = '<option value="">— Seleccionar —</option>';
  mpuUpdateCuentaInfo('');

  if(subpartidaVal){
    subSel.value = subpartidaVal;
    mpuOnSubpartidaChange(partida, subpartidaVal, cuentaGrupoVal, cuentaClaveVal);
  }
}

function mpuOnSubpartidaChange(partidaVal, subpartidaVal, cuentaGrupoVal, cuentaClaveVal){
  const partida    = partidaVal    || document.getElementById('mpu-partida')?.value    || '';
  const subpartida = subpartidaVal || document.getElementById('mpu-subpartida')?.value || '';
  const grpSel     = document.getElementById('mpu-cuenta-grupo');
  const clvSel     = document.getElementById('mpu-cuenta-clave');
  if(!grpSel) return;

  // Grupos de cuenta (claveCuenta + cuenta) — conceptos que tienen cuentaClave
  const cuentasGrupo = [...new Map(
    CATALOGO_CUENTAS
      .filter(c=>(!partida||c.partida===partida)&&(!subpartida||c.subpartida===subpartida)&&c.claveCuenta)
      .map(c=>[c.claveCuenta, {clave:c.claveCuenta, nombre:c.cuenta}])
  ).values()];

  // También conceptos sin grupo de cuenta (claveCuenta vacío)
  const sinGrupo = CATALOGO_CUENTAS.filter(c=>
    (!partida||c.partida===partida)&&(!subpartida||c.subpartida===subpartida)&&!c.claveCuenta
  );

  if(cuentasGrupo.length > 0){
    grpSel.innerHTML = '<option value="">— Seleccionar cuenta —</option>' +
      cuentasGrupo.map(cg=>`<option value="${_urbEsc(cg.clave)}"${cg.clave===cuentaGrupoVal?' selected':''}>${_urbEsc(cg.clave)} — ${_urbEsc(cg.nombre)}</option>`).join('');
    if(cuentaGrupoVal){
      grpSel.value = cuentaGrupoVal;
      mpuOnCuentaGrupoChange(partida, subpartida, cuentaGrupoVal, cuentaClaveVal);
    } else {
      clvSel.innerHTML = '<option value="">— Seleccionar —</option>';
    }
  } else {
    // No hay grupos: ir directo a claves
    grpSel.innerHTML = '<option value="">— Sin subgrupo —</option>';
    mpuPopClaves(partida, subpartida, '', cuentaClaveVal, sinGrupo);
  }
}

function mpuOnCuentaGrupoChange(partidaVal, subpartidaVal, cuentaGrupoVal, cuentaClaveVal){
  const partida     = partidaVal     || document.getElementById('mpu-partida')?.value        || '';
  const subpartida  = subpartidaVal  || document.getElementById('mpu-subpartida')?.value     || '';
  const cuentaGrupo = cuentaGrupoVal || document.getElementById('mpu-cuenta-grupo')?.value   || '';
  const rows = CATALOGO_CUENTAS.filter(c=>
    (!partida||c.partida===partida)&&
    (!subpartida||c.subpartida===subpartida)&&
    (cuentaGrupo?c.claveCuenta===cuentaGrupo:!c.claveCuenta)
  );
  mpuPopClaves(partida, subpartida, cuentaGrupo, cuentaClaveVal, rows);
}

function mpuPopClaves(partida, subpartida, cuentaGrupo, selectedClave, rows){
  const clvSel = document.getElementById('mpu-cuenta-clave');
  if(!clvSel) return;
  clvSel.innerHTML = '<option value="">— Seleccionar subcuenta/clave —</option>' +
    rows.map(r=>`<option value="${_urbEsc(r.clave)}" data-partida="${_urbEsc(r.partida)}" data-subpartida="${_urbEsc(r.subpartida)}" data-cuenta="${_urbEsc(r.cuenta||r.claveCuenta||'')}" data-nom="${_urbEsc(r.nombre)}"
      ${r.clave===selectedClave?' selected':''}>${_urbEsc(r.clave)} — ${_urbEsc(r.nombre)}</option>`).join('');
  if(selectedClave){
    clvSel.value = selectedClave;
    mpuUpdateCuentaInfo(selectedClave);
  }
}

function mpuOnCuentaClaveChange(){
  const sel = document.getElementById('mpu-cuenta-clave');
  if(!sel) return;
  mpuUpdateCuentaInfo(sel.value);
}

function mpuUpdateCuentaInfo(clave){
  const infoEl = document.getElementById('mpu-cuenta-info');
  if(!infoEl) return;
  if(!clave){ infoEl.textContent='Selecciona una cuenta del catálogo para vincular este concepto al reporte'; return; }
  const row = CATALOGO_CUENTAS.find(c=>c.clave===clave);
  if(!row){ infoEl.textContent=clave; return; }
  infoEl.innerHTML = `
    <span style="background:rgba(91,155,255,.12);color:var(--accent);padding:1px 6px;border-radius:3px;font-weight:700">${_urbEsc(row.partida)}</span>
    <span style="color:var(--text3)">›</span>
    <span style="color:var(--text2)">${_urbEsc(row.subpartida)}</span>
    ${row.cuenta?`<span style="color:var(--text3)">›</span><span style="color:var(--text2)">${_urbEsc(row.cuenta)}</span>`:''}
    <span style="color:var(--text3)">›</span>
    <span style="color:var(--accent2);font-weight:700">${_urbEsc(row.clave)}</span>
    <span style="color:var(--text)">${_urbEsc(row.nombre)}</span>`;
}

function mpuRecalcTotal(){
  const cant  = parseFloat(document.getElementById('mpu-cantidad')?.value) || 0;
  const precio= parseFloat(document.getElementById('mpu-precio')?.value)   || 0;
  const iva   = parseFloat(document.getElementById('mpu-iva')?.value)       || 0;

  // Si hay cantidad y precio, calculamos el presupuesto neto automáticamente
  if(cant > 0 && precio > 0){
    const neto = cant * precio;
    const montoEl = document.getElementById('mpu-monto');
    if(montoEl) montoEl.value = neto.toFixed(2);
    const total = neto * (1 + iva);
    const el = document.getElementById('mpu-total-display');
    if(el) el.value = '$' + total.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
  } else {
    // Sin cantidad/precio, solo recalculamos el total desde el campo manual
    mpuRecalcManual();
  }
}

function mpuRecalcManual(){
  const imp = parseFloat(document.getElementById('mpu-monto')?.value) || 0;
  const iva = parseFloat(document.getElementById('mpu-iva')?.value)   || 0;
  const total = imp * (1 + iva);
  const el = document.getElementById('mpu-total-display');
  if(el) el.value = '$' + total.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
}

function _buildCatalogoCascada(){ return ''; } // placeholder — la cascada se construye dinámicamente

function guardarPresUrb(){
  const tipo      = document.getElementById('mpu-tipo')?.value || 'concepto';
  const clave     = document.getElementById('mpu-clave')?.value.trim() || '';
  const concepto  = document.getElementById('mpu-concepto')?.value.trim() || '';
  const subcuenta = document.getElementById('mpu-subcuenta')?.value.trim() || '';  // no existe en agrupador
  const etapa     = document.getElementById('mpu-etapa')?.value || 'E2';
  const nota      = document.getElementById('mpu-nota')?.value.trim() || '';
  const partida   = document.getElementById('mpu-partida')?.value || 'Hard Cost';
  const subpartida= document.getElementById('mpu-subpartida')?.value || '';
  const cuentaGrupo = document.getElementById('mpu-cuenta-grupo')?.value || '';
  const cuentaClaveEl = document.getElementById('mpu-cuenta-clave');
  const cuentaClave   = cuentaClaveEl?.value || '';

  // Nombre de la cuenta desde el catálogo
  const catRow = CATALOGO_CUENTAS.find(c=>c.clave===cuentaClave);
  const cuentaNom = catRow?.nombre || cuentaClaveEl?.options[cuentaClaveEl.selectedIndex]?.dataset?.nom || '';

  if(!concepto){ toast('⚠️ Captura el nombre / concepto'); return; }

  const dup = urbPresConceptos.find(c=>
    c.id!==editingUrbConceptId && _urbNorm(c.clave)===_urbNorm(clave) && clave
  );
  if(dup){ toast('⚠️ Ya existe un elemento con esa clave'); return; }

  let presupuesto = 0, iva = 0.16, lote = '', agrupadorId = '', cantidad = 0, precioUnitario = 0, unidad = '';
  if(tipo === 'concepto'){
    cantidad       = Math.max(0, parseFloat(document.getElementById('mpu-cantidad')?.value)||0);
    precioUnitario = Math.max(0, parseFloat(document.getElementById('mpu-precio')?.value)||0);
    // Presupuesto = cantidad×precio si ambos existen, si no usa el campo manual
    if(cantidad > 0 && precioUnitario > 0){
      presupuesto = cantidad * precioUnitario;
    } else {
      presupuesto = Math.max(0, parseFloat(document.getElementById('mpu-monto')?.value)||0);
    }
    iva         = parseFloat(document.getElementById('mpu-iva')?.value || '0.16') || 0;
    lote        = document.getElementById('mpu-lote')?.value || '';
    agrupadorId = document.getElementById('mpu-ag-id')?.value || '';
    unidad      = document.getElementById('mpu-unidad')?.value.trim() || '';
  }

  const payload = {
    id: editingUrbConceptId||('UPC'+(urbNcId++)),
    tipo, clave, concepto, subcuenta, etapa, presupuesto, nota,
    partida: partida||'Hard Cost', subpartida, cuentaGrupo, cuentaClave, cuentaNom,
    iva, lote, agrupadorId,
    cantidad, precioUnitario, unidad
  };

  if(editingUrbConceptId){
    const i=urbPresConceptos.findIndex(c=>c.id===editingUrbConceptId);
    if(i>=0) urbPresConceptos[i]=payload;
  } else {
    urbPresConceptos.push(payload);
  }
  autoSave();
  closeMo('mo-pres-urb');
  _renderUrbPresupuesto();
  renderDashboard();
  toast(`${tipo==='agrupador'?'Agrupador':'Concepto'} "${clave||concepto}" guardado ✓`);
}

function deleteUrbConceptoDirecto(conceptoId){
  if(!conceptoId) return;
  const c=_urbConcept(conceptoId); if(!c) return;
  const usado=urbContratos.some(x=>x.conceptoId===conceptoId||x.conceptoIds?.includes(conceptoId))||urbEstimaciones.some(e=>(e.items||[]).some(it=>it.conceptoId===conceptoId));
  if(usado){ alert('No se puede eliminar: el concepto tiene contratos o estimaciones asociados.'); return; }
  if(!confirm(`¿Eliminar concepto "${c.clave||c.concepto}"?\nEsta acción no se puede deshacer.`)) return;
  urbPresConceptos=urbPresConceptos.filter(x=>x.id!==conceptoId);
  Object.values(urbProgramas||{}).forEach(p=>{ if(p?.conceptos) delete p.conceptos[conceptoId]; });
  autoSave(); _renderUrbPresupuesto(); renderDashboard();
  toast('Concepto eliminado');
}

function deleteUrbAgrupador(agId){
  const ag = _urbConcept(agId); if(!ag||ag.tipo!=='agrupador') return;
  const hijos = urbPresConceptos.filter(c=>c.agrupadorId===agId);
  const usados = hijos.filter(c=>
    urbContratos.some(x=>x.conceptoId===c.id||x.conceptoIds?.includes(c.id))||
    urbEstimaciones.some(e=>(e.items||[]).some(it=>it.conceptoId===c.id))
  );
  if(usados.length){ alert(`No se puede eliminar: ${usados.length} concepto(s) del agrupador tienen contratos o estimaciones asociados.`); return; }
  const msg = hijos.length
    ? `¿Eliminar agrupador "${ag.clave||ag.concepto}" y sus ${hijos.length} concepto(s)?\nEsta acción no se puede deshacer.`
    : `¿Eliminar agrupador "${ag.clave||ag.concepto}"?`;
  if(!confirm(msg)) return;
  const idsElim = [agId, ...hijos.map(c=>c.id)];
  urbPresConceptos = urbPresConceptos.filter(c=>!idsElim.includes(c.id));
  autoSave(); _renderUrbPresupuesto(); renderDashboard();
  toast(`Agrupador "${ag.clave||ag.concepto}" eliminado${hijos.length?` con ${hijos.length} concepto(s)`:''}`);
}
function deleteUrbConcepto(){
  if(!editingUrbConceptId) return;
  const usado=urbContratos.some(c=>c.conceptoId===editingUrbConceptId)||urbEstimaciones.some(e=>(e.items||[]).some(it=>it.conceptoId===editingUrbConceptId));
  if(usado){ alert('Este concepto ya tiene contratos o estimaciones asociadas.'); return; }
  if(!confirm('¿Eliminar concepto presupuestal?')) return;
  urbPresConceptos=urbPresConceptos.filter(c=>c.id!==editingUrbConceptId);
  Object.values(urbProgramas||{}).forEach(p=>{ if(p?.conceptos) delete p.conceptos[editingUrbConceptId]; });
  editingUrbConceptId=null;
  autoSave();
  closeMo('mo-pres-urb');
  _renderUrbPresupuesto();
  renderDashboard();
}

function _renderUrbProgramacion(){
  renderUrbProgLista();
  const lista=document.getElementById('urb-prog-lista');
  const det=document.getElementById('urb-prog-det');
  if(lista){ lista.classList.add('active'); lista.style.display='block'; }
  if(det){ det.classList.remove('active'); det.style.display='none'; }
}

function renderUrbProgLista(){
  const conPrograma=URB_UI_STAGES.filter(e=>_urbConceptosEtapa(e.id).some(c=>{ const p=_urbGetProgConcepto(e.id,c.id); return p.fi||p.ff||p.avFisico; })).length;
  _setEl('uprg-k1', conPrograma);
  _setEl('uprg-k1s', `de ${URB_UI_STAGES.length} etapas`);
  const tbody=document.getElementById('urb-prog-tbody');
  if(!tbody) return;
  tbody.innerHTML=URB_UI_STAGES.map(e=>{
    const conceptos=_urbConceptosEtapa(e.id);
    const fi=urbProgramas[e.id]?.fechaInicio||'—';
    const avP=_urbAvanceProgEtapa(e.id);
    const avF=_urbAvanceFisicoEtapa(e.id);
    return `<tr>
      <td class="td-clave">${e.id}</td>
      <td style="font-size:11px">${_urbEsc(e.desc)}</td>
      <td style="font-family:var(--mono);font-size:10px;color:${fi==='—'?'var(--text3)':'var(--text2)'}">${_urbEsc(fi)}</td>
      <td class="td-r td-mono">${conceptos.length||'—'}</td>
      <td class="td-r" style="color:${avP==null?'var(--text3)':pctColor(avP)};font-family:var(--mono)">${avP==null?'—':fmtPct(avP)}</td>
      <td class="td-r" style="color:${avF>0?pctColor(avF):'var(--text3)'};font-family:var(--mono)">${avF>0?fmtPct(avF):'—'}</td>
      <td><button class="btn btn-ghost btn-sm" style="font-size:10px" onclick="openUrbProgDet('${e.id}')">Ver →</button></td>
    </tr>`;
  }).join('');
}

function openUrbProgDet(etapaId){
  activeUrbEtapa=etapaId;
  document.getElementById('urb-prog-lista').classList.remove('active');
  document.getElementById('urb-prog-lista').style.display='none';
  document.getElementById('urb-prog-det').classList.add('active');
  document.getElementById('urb-prog-det').style.display='block';
  renderUrbProgDetalle(etapaId);
}

function goUrbProgLista(){
  document.getElementById('urb-prog-det').classList.remove('active');
  document.getElementById('urb-prog-det').style.display='none';
  document.getElementById('urb-prog-lista').classList.add('active');
  document.getElementById('urb-prog-lista').style.display='block';
  renderUrbProgLista();
}

function renderUrbProgDetalle(etapaId){
  const conceptos=_urbConceptosEtapa(etapaId);
  const prog=urbProgramas[etapaId]||(urbProgramas[etapaId]={fechaInicio:'',conceptos:{}});
  _setEl('urb-prog-det-crumb',`RIVIERI · Urbanización · Programación · ${_urbStageLabel(etapaId)}`);
  const fiInput=document.getElementById('urb-prog-fi');
  if(fiInput) fiInput.value=prog.fechaInicio||'';
  const tbody=document.getElementById('urb-prog-det-tbody');
  if(!tbody) return;
  if(!conceptos.length){
    tbody.innerHTML='<tr><td colspan="6" style="text-align:center;color:var(--text3);padding:12px">Da de alta conceptos presupuestales en esta etapa para poder programarlos.</td></tr>';
    return;
  }
  tbody.innerHTML=conceptos.map(c=>{
    const p=_urbGetProgConcepto(etapaId,c.id);
    const sems=_urbSemanas(p.fi,p.ff);
    const af=p.avFisico||0;
    return `<tr>
      <td><div style="font-size:10px;font-weight:600">${_urbEsc(c.concepto||'—')}</div><div style="font-size:9px;color:var(--text3)">${_urbEsc(c.subcuenta||'—')}</div></td>
      <td class="td-r td-mono">${fmtP(c.presupuesto||0)}</td>
      <td><input type="date" class="prog-date-input" value="${_urbEsc(p.fi||'')}" onchange="setUrbProgFecha('${etapaId}','${c.id}','fi',this.value)"/></td>
      <td><input type="date" class="prog-date-input" value="${_urbEsc(p.ff||'')}" onchange="setUrbProgFecha('${etapaId}','${c.id}','ff',this.value)"/></td>
      <td class="td-r td-mono">${sems?sems+'s':'—'}</td>
      <td style="background:rgba(245,158,42,.04);padding:4px 8px"><input type="number" min="0" max="100" step="1" class="prog-dur-input" style="width:62px;font-size:9px" value="${af||''}" placeholder="0" onblur="setUrbAvFisico('${etapaId}','${c.id}',this.value)" onkeydown="if(event.key==='Enter'){this.blur();event.preventDefault();}"/></td>
    </tr>`;
  }).join('');
}

function setUrbProgFecha(etapaId, conceptoId, campo, val){
  const p=_urbGetProgConcepto(etapaId, conceptoId);
  p[campo]=val;
  if(campo==='fi'&&val){
    const prog=urbProgramas[etapaId];
    if(!prog.fechaInicio||val<prog.fechaInicio) prog.fechaInicio=val;
  }
}
function setUrbAvFisico(etapaId, conceptoId, val){ _urbGetProgConcepto(etapaId, conceptoId).avFisico=Math.max(0,Math.min(100,parseFloat(val)||0)); }
function onUrbProgFiChange(){
  const val=document.getElementById('urb-prog-fi')?.value||'';
  if(!activeUrbEtapa) return;
  if(!urbProgramas[activeUrbEtapa]) urbProgramas[activeUrbEtapa]={fechaInicio:'',conceptos:{}};
  urbProgramas[activeUrbEtapa].fechaInicio=val;
}
function saveUrbPrograma(){ autoSave(); renderUrbProgLista(); renderDashboard(); toast('Programa de urbanización guardado'); }
function abrirCargaProgramaUrb(){
  if(!activeUrbEtapa){
    // Si hay solo una etapa con conceptos, autoseleccionarla; si hay varias, pedir al usuario
    const etapasConConceptos = URB_UI_STAGES.filter(e=>_urbConceptosEtapa(e.id).length>0);
    if(etapasConConceptos.length===1){
      activeUrbEtapa=etapasConConceptos[0].id;
    } else if(etapasConConceptos.length>1){
      const opts=etapasConConceptos.map((e,i)=>`${i+1}) ${e.nom}`).join('\n');
      const idx=parseInt(prompt('¿Para qué etapa cargar el programa?\n'+opts))||1;
      activeUrbEtapa=(etapasConConceptos[idx-1]||etapasConConceptos[0]).id;
    } else {
      toast('Primero agrega conceptos en Presupuesto.'); return;
    }
  }
  document.getElementById('urb-prog-upload-input')?.click();
}
function _parseRowsProgramaUrb(rows, etapaId){
  if(!rows?.length) return 0;
  const hdr=rows[0].map(h=>String(h||'').toUpperCase().replace(/[\s_]/g,''));
  const col=(...keys)=>{ for(const k of keys){ const i=hdr.findIndex(h=>h.includes(k)); if(i>=0) return i; } return -1; };
  const iClave=col('CLAVE','CODIGO','CODE');
  const iCon=col('CONCEPTO','DESCRIPCION');
  const iSub=col('SUBCUENTA','SUBCTA');
  const iEt=col('ETAPA');
  const iFi=col('FECHAINICIO','INICIO','FI');
  const iFf=col('FECHAFIN','FIN','FF');
  const iAv=col('AVANCE','AVFISICO','PORCENTAJE');
  let count=0,minFi='';
  rows.slice(1).forEach(r=>{
    const et=((iEt>=0?String(r[iEt]||'').trim().toUpperCase():etapaId)||etapaId);
    if(et!==etapaId) return;
    const clave=_urbNorm(iClave>=0?r[iClave]:'');
    const concepto=_urbNorm(iCon>=0?r[iCon]:'');
    const subcuenta=_urbNorm(iSub>=0?r[iSub]:'');
    const item=urbPresConceptos.find(c=>(c.etapa||'E2')===etapaId&&((clave&&_urbNorm(c.clave)===clave)||(!clave&&_urbNorm(c.concepto)===concepto&&_urbNorm(c.subcuenta)===subcuenta)));
    if(!item) return;
    const p=_urbGetProgConcepto(etapaId,item.id);
    p.fi=iFi>=0?_normFecha(r[iFi])||'':'';
    p.ff=iFf>=0?_normFecha(r[iFf])||'':'';
    p.avFisico=Math.max(0,Math.min(100,parseFloat(r[iAv])||0));
    if(p.fi&&(!minFi||p.fi<minFi)) minFi=p.fi;
    count++;
  });
  if(count&&minFi&&!urbProgramas[etapaId].fechaInicio) urbProgramas[etapaId].fechaInicio=minFi;
  return count;
}
async function procesarArchivoProgramaUrb(input){
  const file=input.files?.[0];
  if(!file||!activeUrbEtapa) return;
  let rows=[];
  const ext=file.name.split('.').pop().toLowerCase();
  try{
    if(ext==='csv'){
      rows=_parseCSV(await file.text());
    }else if(ext==='xlsx'||ext==='xls'){
      if(!window._SHEETJS){
        toast('Cargando lector Excel…');
        try{ window._SHEETJS=await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs'); }
        catch(e){ toast('No se pudo cargar el lector Excel. Usa CSV.'); input.value=''; return; }
      }
      const wb=window._SHEETJS.read(await file.arrayBuffer(),{type:'array',raw:false,dateNF:'yyyy-mm-dd'});
      rows=window._SHEETJS.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,dateNF:'yyyy-mm-dd'});
    }else{
      toast('Formato no soportado. Usa CSV o Excel.');
      input.value=''; return;
    }
    const count=_parseRowsProgramaUrb(rows, activeUrbEtapa);
    autoSave();
    renderUrbProgDetalle(activeUrbEtapa);
    renderUrbProgLista();
    renderDashboard();
    toast(count?`Programa cargado: ${count} conceptos`:'No se encontraron conceptos para esta etapa');
  }catch(e){
    console.error(e);
    toast('Error al cargar programa');
  }finally{
    input.value='';
  }
}

function _renderUrbEstimaciones(){
  const total=urbEstimaciones.reduce((a,e)=>a+((e.items||[]).reduce((s,it)=>s+(it.monto||0),0)),0);
  const avance=urbContratos.length?urbContratos.reduce((a,c)=>{
    const cobrado=urbEstimaciones.filter(e=>e.contratoId===c.id).reduce((s,e)=>s+((e.items||[]).reduce((m,it)=>m+(it.monto||0),0)),0);
    return a+(c.monto>0?(cobrado/c.monto)*100:0);
  },0)/urbContratos.length:0;
  _setEl('uek-contratos', urbContratos.length);
  _setEl('uek-ests', urbEstimaciones.length);
  _setEl('uek-cobrado', fmtP(total));
  _setEl('uek-avance', fmtPct(avance));
  const bar=document.getElementById('uek-av-bar');
  if(bar){ bar.style.width=`${Math.min(100,avance).toFixed(1)}%`; bar.style.background=pctColor(avance); }
  renderUrbEstimaciones();
}

function renderUrbEstimaciones(){
  // Renderizar contratos con detalle en el nuevo contenedor
  const containerContratos = document.getElementById('urb-contratos-detalle-container');
  const emptyContratos = document.getElementById('urb-contratos-empty');
  
  if(!urbContratos.length){
    if(containerContratos) containerContratos.innerHTML = '';
    if(emptyContratos) emptyContratos.style.display = 'block';
  } else {
    if(emptyContratos) emptyContratos.style.display = 'none';

    let html = '';

    urbContratos.forEach((contrato, idx) => {
      const estsDelContrato = urbEstimaciones.filter(e => e.contratoId === contrato.id);
      const cpto = _urbConcept(contrato.conceptoId);
      
      // Calcular KPIs del contrato
      const montoContrato = contrato.monto || 0;
      const anticipoContrato = contrato.anticipo || 0;
      const cobradoContrato = estsDelContrato.reduce((a,e) => a + ((e.items||[]).reduce((s,it) => s + (it.monto||0), 0)), 0);
      const avanceContrato = montoContrato > 0 ? (cobradoContrato / montoContrato) * 100 : 0;
      const saldoContrato = montoContrato - cobradoContrato;
      
      const colorAvance = pctColor(avanceContrato);
      const collapseKey = 'urb_contrato_' + contrato.id;
      const isOpen = pdCollapsed[collapseKey] !== false;
      
      const nivelLabel = `<span style="font-size:9px;font-family:var(--mono);color:var(--text3)">${_urbEsc(contrato.subpartidaKey||contrato.conceptoId||'—')}</span>`;
      const cptosContrato = (contrato.conceptoIds||[]).map(id=>_urbConcept(id)).filter(Boolean);
      const presPorContrato = cptosContrato.reduce((a,c)=>a+(c.presupuesto||0),0);
      
      // Encabezado del contrato (colapsable)
      html += `
      <div style="margin-bottom:12px">
        <div style="background:var(--bg2);border:1px solid var(--border);border-radius:${isOpen?'9px 9px 0 0':'9px'};overflow:hidden">
          <!-- Fila superior -->
          <div style="display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;user-select:none"
               onclick="togglePresEtapa('${collapseKey}')">
            <span style="font-size:9px;color:var(--text3);transition:transform .15s;display:inline-block;transform:rotate(${isOpen?90:0}deg);width:10px;flex-shrink:0">▶</span>
            <div style="flex:1;min-width:0">
              <div style="font-family:var(--display);font-size:12px;font-weight:800;color:var(--text)">
                ${contrato.num} — <span style="color:var(--text2);font-weight:600">${_urbEsc(contrato.contratista||'—')}</span>
              </div>
              <div style="display:flex;gap:8px;margin-top:2px;flex-wrap:wrap">
                <span style="font-size:9px;font-family:var(--mono);font-weight:700;color:var(--accent2);background:rgba(38,228,168,.1);padding:1px 6px;border-radius:3px">PARTIDA</span>
                <span style="font-size:9px;font-family:var(--mono);color:var(--accent)">${_urbEsc(contrato.subpartidaKey||'—')}</span>
                <span style="font-size:9px;color:var(--text3)">${_urbEsc(contrato.etapa||'E2')} · ${estsDelContrato.length} estimacion${estsDelContrato.length!==1?'es':''}</span>
              </div>
            </div>
            <!-- Barra avance -->
            <div style="flex:0 0 90px;display:flex;flex-direction:column;gap:3px;align-items:flex-end">
              <div style="width:100%;height:3px;background:var(--bg3);border-radius:2px">
                <div style="height:3px;border-radius:2px;width:${Math.min(100,avanceContrato).toFixed(1)}%;background:${colorAvance}"></div>
              </div>
              <span style="font-family:var(--mono);font-size:10px;font-weight:700;color:${colorAvance}">${fmtPct(avanceContrato)}</span>
            </div>
            <div style="display:flex;gap:3px;flex-shrink:0" onclick="event.stopPropagation()">
              <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 7px" onclick="openUrbContratoMo('${contrato.id}')" title="Editar contrato">✎</button>
              <button class="btn btn-ghost btn-sm" style="font-size:9px;padding:3px 7px" onclick="exportarUrbEst('${contrato.id}')" title="Descargar">📄</button>
              <button class="btn btn-danger btn-sm" style="font-size:9px;padding:3px 6px" onclick="deleteUrbContrato('${contrato.id}')">🗑️</button>
            </div>
          </div>
          <!-- KPIs siempre visibles -->
          <div style="display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--border);background:rgba(0,0,0,.15)">
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Presupuesto</div>
              <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--text3)">${fmtP(presPorContrato)}</div>
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Contratado</div>
              <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--text)">${fmtP(montoContrato)}</div>
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Anticipo</div>
              <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent3)">${fmtP(anticipoContrato)}</div>
            </div>
            <div style="padding:8px 12px;border-right:1px solid var(--border)">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Estimado acum.</div>
              <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent2)">${fmtP(cobradoContrato)}</div>
              <div style="font-size:8px;color:var(--text3)">${estsDelContrato.length} est.</div>
            </div>
            <div style="padding:8px 12px">
              <div style="font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display);margin-bottom:3px">Saldo</div>
              <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:${saldoContrato<=0?'var(--accent2)':'var(--accent)'}">${fmtP(Math.max(0,saldoContrato))}</div>
            </div>
          </div>
        </div>`;
      
      // Contenido expandido — solo estimaciones
      if(isOpen){
        if(estsDelContrato.length === 0){
          html += `
          <div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;padding:18px;text-align:center">
            <div style="font-size:10px;color:var(--text3);margin-bottom:10px">Sin estimaciones en este contrato</div>
            <button class="btn btn-primary btn-sm" onclick="openUrbEstimacionMo('${contrato.id}')">+ Primera estimación</button>
          </div>`;
        } else {
          let acumEst = 0;
          html += `
          <div style="background:var(--card);border:1px solid var(--border);border-top:none;border-radius:0 0 9px 9px;overflow:hidden">
            <table style="width:100%;border-collapse:collapse">
              <thead style="background:rgba(255,255,255,.02);border-bottom:1px solid var(--border)">
                <tr>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">N°</th>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Período</th>
                  <th style="padding:6px 10px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Estado</th>
                  <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Monto período</th>
                  <th style="padding:6px 10px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Acumulado</th>
                  <th style="padding:6px 10px;min-width:110px;font-size:8px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--accent2);font-family:var(--display)">% Avance</th>
                  <th style="width:50px"></th>
                </tr>
              </thead>
              <tbody>`;

          estsDelContrato.slice().sort((a,b)=>a.num-b.num).forEach(est=>{
            const total = (est.items||[]).reduce((s,it)=>s+(it.monto||0),0);
            acumEst += total;
            const avAcum = montoContrato>0?(acumEst/montoContrato)*100:0;
            const colorAv = pctColor(avAcum);
            const estadoLabel = est.estado==='cerrada'?'Cerrada':est.estado==='progreso'?'En progreso':'Borrador';
            const estadoBadge = est.estado==='cerrada'?'sbadge-c':est.estado==='progreso'?'sbadge-p':'sbadge-b';
            const periodo = est.fi&&est.ff?`${est.fi} – ${est.ff}`:est.fi||'—';
            html += `
              <tr style="border-bottom:1px solid rgba(255,255,255,.03);cursor:pointer"
                  onmouseover="this.style.background='rgba(255,255,255,.02)'" onmouseout="this.style.background=''"
                  onclick="openUrbEst('${est.id}')">
                <td style="padding:7px 10px;font-family:var(--mono);font-size:11px;color:var(--accent);font-weight:700">URB ${String(est.num).padStart(2,'0')}</td>
                <td style="padding:7px 10px;font-size:10px;color:var(--text3);font-family:var(--mono)">${periodo}</td>
                <td style="padding:7px 10px"><span class="sbadge ${estadoBadge}">${estadoLabel}</span></td>
                <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--accent3);font-weight:600">${total>0?fmtP(total):'—'}</td>
                <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;color:var(--text)">${acumEst>0?fmtP(acumEst):'—'}</td>
                <td style="padding:7px 10px">
                  <div style="display:flex;align-items:center;gap:5px">
                    <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;min-width:50px">
                      <div style="height:3px;border-radius:2px;width:${Math.min(100,avAcum).toFixed(1)}%;background:${colorAv}"></div>
                    </div>
                    <span style="font-family:var(--mono);font-size:9px;color:${colorAv};min-width:30px;text-align:right;font-weight:700">${fmtPct(avAcum)}</span>
                  </div>
                </td>
                <td style="padding:6px 8px;text-align:right" onclick="event.stopPropagation()">
                  <button class="btn btn-danger btn-sm" style="font-size:8px;padding:2px 5px" onclick="deleteUrbEst('${est.id}')">🗑️</button>
                </td>
              </tr>`;
          });

          html += `
              </tbody>
            </table>
            <div style="padding:8px 10px;background:rgba(255,255,255,.02);display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border)">
              <span style="font-size:9px;color:var(--text3);font-family:var(--mono)">${estsDelContrato.length} est. · Estimado: ${fmtP(cobradoContrato)} · Saldo: ${fmtP(Math.max(0,saldoContrato))}</span>
              <button class="btn btn-ghost btn-sm" style="font-size:9px" onclick="openUrbEstimacionMo('${contrato.id}')">+ Nueva estimación</button>
            </div>
          </div>`;
        }
        html += `</div>`;
      }
      html += `</div>`;
    });

    if(containerContratos) containerContratos.innerHTML = html;
  }

  // Renderizar lista de estimaciones
  renderUrbEstimacionesLista();
}

// renderUrbEstimacionesLista con filtro por etapa — definida en sección estimaciones urb

function _urbBuildSubpartidaOptions(etapa, selectedKey){
  const keys=[...new Set(urbPresConceptos.filter(c=>(c.etapa||'E2')===etapa&&(c.subpartida||c.subcuenta)).map(c=>c.subpartida||c.subcuenta))];
  if(!keys.length) return '<option value="">Sin subpartidas en esta etapa</option>';
  return '<option value="">Selecciona partida</option>'+keys.map(k=>`<option value="${_urbEsc(k)}" ${k===selectedKey?'selected':''}>${_urbEsc(k)}</option>`).join('');
}
function _urbBuildConceptOptions(etapa, selectedId){
  const rows=_urbConceptosEtapa(etapa||'E2');
  if(!rows.length) return '<option value="">Sin conceptos en esta etapa</option>';
  return '<option value="">Selecciona concepto</option>'+rows.map(c=>`<option value="${c.id}" ${c.id===selectedId?'selected':''}>${_urbEsc(c.clave||'—')} · ${_urbEsc(c.subcuenta||'—')} · ${_urbEsc(c.concepto||'—')}</option>`).join('');
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTRATOS URBANIZACIÓN — siempre por partida, creados desde el presupuesto
// arg: null → nuevo (elige partida), {subpartida, etapa} → pre-cargado, 'UCT...' → editar
// ─────────────────────────────────────────────────────────────────────────────
let _uctEditId = null;

function openUrbContratoMo(arg){
  _uctEditId = null;
  let preEtapa = 'E2', preSubpartida = '', preConceptos = [];
  let editData = null;

  if(arg && typeof arg === 'object'){
    preEtapa     = arg.etapa     || 'E2';
    preSubpartida= arg.subpartida|| '';
    preConceptos = urbPresConceptos.filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===preEtapa&&(c.subpartida||c.subcuenta||'')===preSubpartida);
  } else if(arg && typeof arg === 'string'){
    _uctEditId = arg;
    editData   = urbContratos.find(c=>c.id===arg);
    if(!editData) return;
    preEtapa      = editData.etapa      || 'E2';
    preSubpartida = editData.subpartidaKey || '';
    preConceptos  = urbPresConceptos.filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===preEtapa&&(c.subpartida||c.subcuenta||'')===preSubpartida);
  }

  const old = document.getElementById('mo-urb-contrato');
  if(old) old.remove();
  const mo = document.createElement('div'); mo.id='mo-urb-contrato'; mo.className='mo';
  mo.addEventListener('click',e=>{ if(e.target===mo) mo.classList.remove('open'); });
  document.body.appendChild(mo);

  const totPres = preConceptos.reduce((a,c)=>a+(c.presupuesto||0),0);
  const totIva  = preConceptos.reduce((a,c)=>a+(c.presupuesto||0)*(c.iva!=null?c.iva:0.16),0);
  const totCIva = totPres + totIva;

  // Subpartidas disponibles por etapa
  const etapaSel = preEtapa;
  const todasSubparts = [...new Set(urbPresConceptos
    .filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===etapaSel&&(c.subpartida||c.subcuenta))
    .map(c=>c.subpartida||c.subcuenta))];

  const subpartOpts = '<option value="">— Seleccionar partida —</option>' +
    todasSubparts.map(s=>`<option value="${_urbEsc(s)}"${s===preSubpartida?' selected':''}>${_urbEsc(s)}</option>`).join('');

  // Tabla de conceptos del presupuesto para esta partida
  const conceptosTabla = preConceptos.length ? `
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent);font-family:var(--display);margin-bottom:6px;margin-top:12px">
      Conceptos del presupuesto de esta partida
    </div>
    <div style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;overflow:hidden;margin-bottom:12px">
      <table style="width:100%;border-collapse:collapse">
        <thead><tr style="background:rgba(0,0,0,.15)">
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Clave</th>
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Concepto</th>
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Cuenta</th>
          <th style="padding:5px 8px;text-align:right;font-size:8px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">Presupuesto</th>
        </tr></thead>
        <tbody>${preConceptos.map((c,i)=>`
          <tr style="border-top:1px solid rgba(255,255,255,.04);background:${i%2===0?'transparent':'rgba(255,255,255,.02)'}">
            <td style="padding:5px 8px;font-family:var(--mono);font-size:9px;font-weight:700;color:var(--accent)">${_urbEsc(c.clave||'—')}</td>
            <td style="padding:5px 8px;font-size:9px;color:var(--text2)">${_urbEsc(c.concepto||'—')}</td>
            <td style="padding:5px 8px;font-family:var(--mono);font-size:8px;color:var(--text3)">${_urbEsc(c.cuentaClave||'—')}</td>
            <td style="padding:5px 8px;text-align:right;font-family:var(--mono);font-size:9px;font-weight:600;color:var(--accent3)">${fmtP(c.presupuesto||0)}</td>
          </tr>`).join('')}
          <tr style="border-top:1px solid var(--border);background:rgba(0,0,0,.1)">
            <td colspan="3" style="padding:6px 8px;text-align:right;font-size:9px;font-weight:700;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Total presupuestado</td>
            <td style="padding:6px 8px;text-align:right;font-family:var(--mono);font-size:10px;font-weight:700;color:var(--text)">${fmtP(totPres)} <span style="color:var(--text3);font-size:8px">+IVA</span> ${fmtP(totCIva)}</td>
          </tr>
        </tbody>
      </table>
    </div>` : `<div style="font-size:10px;color:var(--text3);padding:10px 0;margin-bottom:8px">Selecciona etapa y partida para ver el desglose presupuestal.</div>`;

  mo.innerHTML = `<div class="mo-box" style="width:740px;max-width:97vw;padding:20px">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
      <div class="mo-title" style="margin:0;flex:1">${_uctEditId?'Editar contrato':'Nuevo contrato — Urbanización'}</div>
      ${_uctEditId?`<span style="font-size:9px;font-family:var(--mono);color:var(--text3);background:var(--bg3);padding:2px 8px;border-radius:4px">${editData?.num||''}</span>`:''}
    </div>

    <!-- IDENTIFICACIÓN DEL CONTRATO -->
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent2);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">Identificación</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-bottom:7px">
      <div><label class="fl">N° Contrato *</label>
        <input class="fi" id="uct-num" value="${editData?.num||('URB-'+String(urbContratos.length+1).padStart(3,'0'))}" placeholder="URB-001"/>
      </div>
      <div><label class="fl">Etapa *</label>
        <select class="fi" id="uct-etapa" onchange="onUctEtapaChange()">
          ${URB_UI_STAGES.map(e=>`<option value="${e.id}"${(editData?.etapa||preEtapa)===e.id?' selected':''}>${e.nom}</option>`).join('')}
        </select>
      </div>
      <div><label class="fl">Partida / Subpartida *</label>
        <select class="fi" id="uct-partida" onchange="onUctPartidaSel()">
          ${subpartOpts}
        </select>
      </div>
    </div>
    <div id="uct-conceptos-preview">${conceptosTabla}</div>

    <!-- DATOS DEL CONTRATISTA -->
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">Contratista</div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:7px;margin-bottom:7px">
      <div><label class="fl">Razón social / Contratista *</label>
        <input class="fi" id="uct-contratista" value="${editData?.contratista||''}" placeholder="Nombre o razón social"/>
      </div>
      <div><label class="fl">RFC</label>
        <input class="fi" id="uct-rfc" value="${editData?.rfc||''}" placeholder="XAXX010101000"/>
      </div>
    </div>

    <!-- CONDICIONES ECONÓMICAS -->
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent3);font-family:var(--display);margin-bottom:7px;padding-bottom:4px;border-bottom:1px solid var(--border)">Condiciones económicas</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:7px;margin-bottom:7px">
      <div><label class="fl">Monto contratado ($) *</label>
        <input class="fi" id="uct-monto" type="number" step="0.01" value="${editData?.monto||totPres||''}" placeholder="0.00"/>
      </div>
      <div><label class="fl">Anticipo ($)</label>
        <input class="fi" id="uct-anticipo" type="number" step="0.01" value="${editData?.anticipo||''}" placeholder="0.00"/>
      </div>
      <div><label class="fl">IVA del contrato</label>
        <select class="fi" id="uct-iva">
          <option value="0.16"${(editData?.iva||preConceptos[0]?.iva||0.16)===0.16?' selected':''}>16%</option>
          <option value="0"${(editData?.iva||preConceptos[0]?.iva)===0?' selected':''}>Exento</option>
          <option value="0.08"${(editData?.iva||preConceptos[0]?.iva)===0.08?' selected':''}>8% (frontera)</option>
        </select>
      </div>
      <div>
        <label class="fl">Pres. total c/IVA</label>
        <input class="fi" readonly style="background:var(--bg);color:var(--accent2);font-family:var(--mono);font-weight:600" value="${fmtP(totCIva)}"/>
      </div>
    </div>

    <!-- VIGENCIA -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px">
      <div><label class="fl">Fecha inicio</label>
        <input class="fi" id="uct-fi" type="date" value="${editData?.fi||new Date().toISOString().slice(0,10)}"/>
      </div>
      <div><label class="fl">Fecha término</label>
        <input class="fi" id="uct-ff" type="date" value="${editData?.ff||''}"/>
      </div>
    </div>

    <div class="mo-actions" style="justify-content:space-between">
      ${_uctEditId?`<button class="btn btn-ghost btn-sm" onclick="deleteUrbContrato('${_uctEditId}');closeMo('mo-urb-contrato')" style="color:var(--danger)">Eliminar</button>`:'<span></span>'}
      <div style="display:flex;gap:7px">
        <button class="btn btn-ghost btn-sm" onclick="closeMo('mo-urb-contrato')">Cancelar</button>
        <button class="btn btn-primary btn-sm" onclick="saveUrbContrato()">Guardar contrato</button>
      </div>
    </div>
  </div>`;

  mo.classList.add('open');
}

function onUctEtapaChange(){
  const etapa = document.getElementById('uct-etapa')?.value || 'E2';
  const selP  = document.getElementById('uct-partida');
  if(!selP) return;
  const subs = [...new Set(urbPresConceptos
    .filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===etapa&&(c.subpartida||c.subcuenta))
    .map(c=>c.subpartida||c.subcuenta))];
  selP.innerHTML = '<option value="">— Seleccionar partida —</option>' +
    subs.map(s=>`<option value="${_urbEsc(s)}">${_urbEsc(s)}</option>`).join('');
  onUctPartidaSel();
}

function onUctPartidaSel(){
  const etapa = document.getElementById('uct-etapa')?.value || 'E2';
  const sub   = document.getElementById('uct-partida')?.value || '';
  const prev  = document.getElementById('uct-conceptos-preview');
  if(!prev) return;

  const cpts = sub
    ? urbPresConceptos.filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===etapa&&(c.subpartida||c.subcuenta||'')===sub)
    : [];
  const totPres = cpts.reduce((a,c)=>a+(c.presupuesto||0),0);
  const totIva  = cpts.reduce((a,c)=>a+(c.presupuesto||0)*(c.iva!=null?c.iva:0.16),0);

  if(!sub || !cpts.length){
    prev.innerHTML = `<div style="font-size:10px;color:var(--text3);padding:10px 0;margin-bottom:8px">
      ${sub?'Sin conceptos presupuestados en esta partida.':'Selecciona una partida para ver el desglose.'}
    </div>`;
    return;
  }

  // Actualizar monto sugerido
  const montoEl = document.getElementById('uct-monto');
  if(montoEl && !montoEl.value) montoEl.value = totPres;

  // Actualizar IVA desde primer concepto
  const ivaEl = document.getElementById('uct-iva');
  if(ivaEl && cpts[0]?.iva!=null) ivaEl.value = cpts[0].iva.toString();

  prev.innerHTML = `
    <div style="font-size:8px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--accent);font-family:var(--display);margin-bottom:6px;margin-top:12px">
      Conceptos del presupuesto — ${_urbEsc(sub)}
    </div>
    <div style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;overflow:hidden;margin-bottom:12px">
      <table style="width:100%;border-collapse:collapse">
        <thead><tr style="background:rgba(0,0,0,.15)">
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;color:var(--text3);font-family:var(--display)">Clave</th>
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;color:var(--text3);font-family:var(--display)">Concepto</th>
          <th style="padding:5px 8px;text-align:left;font-size:8px;font-weight:700;color:var(--text3);font-family:var(--display)">Cuenta</th>
          <th style="padding:5px 8px;text-align:right;font-size:8px;font-weight:700;color:var(--text3);font-family:var(--display)">Presupuesto</th>
        </tr></thead>
        <tbody>${cpts.map((c,i)=>`
          <tr style="border-top:1px solid rgba(255,255,255,.04);background:${i%2===0?'transparent':'rgba(255,255,255,.02)'}">
            <td style="padding:5px 8px;font-family:var(--mono);font-size:9px;font-weight:700;color:var(--accent)">${_urbEsc(c.clave||'—')}</td>
            <td style="padding:5px 8px;font-size:9px;color:var(--text2)">${_urbEsc(c.concepto||'—')}</td>
            <td style="padding:5px 8px;font-family:var(--mono);font-size:8px;color:var(--text3)">${_urbEsc(c.cuentaClave||'—')}</td>
            <td style="padding:5px 8px;text-align:right;font-family:var(--mono);font-size:9px;font-weight:600;color:var(--accent3)">${fmtP(c.presupuesto||0)}</td>
          </tr>`).join('')}
          <tr style="border-top:1px solid var(--border);background:rgba(0,0,0,.1)">
            <td colspan="3" style="padding:6px 8px;text-align:right;font-size:9px;font-weight:700;color:var(--text3);font-family:var(--display);text-transform:uppercase;letter-spacing:.5px">Total</td>
            <td style="padding:6px 8px;text-align:right;font-family:var(--mono);font-size:10px;font-weight:700;color:var(--text)">${fmtP(totPres)} + IVA = ${fmtP(totPres+totIva)}</td>
          </tr>
        </tbody>
      </table>
    </div>`;
}

// Alias para compatibilidad con botones de presupuesto
function onUctNivelChange(){ onUctPartidaSel(); }
function onUctPartidaChange(){ onUctPartidaSel(); }
function onUctConceptoChange(){}

function saveUrbContrato(){
  const num         = document.getElementById('uct-num')?.value.trim() || '';
  const etapa       = document.getElementById('uct-etapa')?.value || 'E2';
  const subpartida  = document.getElementById('uct-partida')?.value || '';
  const contratista = document.getElementById('uct-contratista')?.value.trim() || '';
  const rfc         = document.getElementById('uct-rfc')?.value.trim() || '';
  const monto       = Math.max(0, parseFloat(document.getElementById('uct-monto')?.value)||0);
  const anticipo    = Math.max(0, parseFloat(document.getElementById('uct-anticipo')?.value)||0);
  const iva         = parseFloat(document.getElementById('uct-iva')?.value||'0.16')||0;
  const fi          = document.getElementById('uct-fi')?.value || '';
  const ff          = document.getElementById('uct-ff')?.value || '';

  if(!num)        { toast('⚠️ Ingresa el número de contrato'); return; }
  if(!subpartida) { toast('⚠️ Selecciona la partida del contrato'); return; }
  if(!contratista){ toast('⚠️ Ingresa el contratista'); return; }
  if(!monto)      { toast('⚠️ Ingresa el monto contratado'); return; }

  // Verificar que el monto no exceda el presupuesto de la partida
  const cpts = urbPresConceptos.filter(c=>c.tipo!=='agrupador'&&(c.etapa||'E2')===etapa&&(c.subpartida||c.subcuenta||'')===subpartida);
  const totPres = cpts.reduce((a,c)=>a+(c.presupuesto||0),0);
  if(totPres > 0 && monto > totPres * 1.5){
    if(!confirm(`El monto contratado (${fmtP(monto)}) supera en más del 50% el presupuesto de la partida (${fmtP(totPres)}). ¿Continuar?`)) return;
  }

  // IDs de conceptos de esta partida para vincular
  const conceptoIds = cpts.map(c=>c.id);

  const payload = {
    id:    _uctEditId || ('UCT'+(urbNcId++)),
    num, etapa, nivel:'partida', conceptoId:'', subpartidaKey:subpartida,
    conceptoIds, // todos los conceptos de la partida
    contratista, rfc, monto, anticipo, fi, ff, iva
  };

  if(_uctEditId){
    const ix = urbContratos.findIndex(c=>c.id===_uctEditId);
    if(ix>=0) urbContratos[ix] = payload;
  } else {
    urbContratos.push(payload);
  }

  autoSave();
  closeMo('mo-urb-contrato');
  _renderUrbEstimaciones();
  toast(`Contrato ${num} guardado`);
}

function openUrbEstimacionMo(contratoId){
  let mo=document.getElementById('mo-urb-est');
  if(!mo){
    mo=document.createElement('div'); mo.id='mo-urb-est'; mo.className='mo';
    mo.innerHTML=`<div class="mo-box">
      <div class="mo-title">Nueva estimación — Urbanización</div>
      <div class="fg">
        <div><label class="fl">Número</label><input class="fi" id="une-num" type="number" min="1"/></div>
        <div><label class="fl">Contrato</label><select class="fi" id="une-contrato" onchange="onUneContratoChange()"></select></div>
        <div><label class="fl">Contratista</label><input class="fi" id="une-contratista" placeholder=""/></div>
        <div><label class="fl">Etapa</label><select class="fi" id="une-etapa">${URB_UI_STAGES.map(e=>`<option value="${e.id}" ${e.id==='E2'?'selected':''}>${e.nom}</option>`).join('')}</select></div>
        <div><label class="fl">Período inicio</label><input class="fi" id="une-fi" type="date"/></div>
        <div><label class="fl">Período fin</label><input class="fi" id="une-ff" type="date"/></div>
        <div class="fg-full"><label class="fl">Notas</label><input class="fi" id="une-notas" placeholder="Observaciones"/></div>
      </div>
      <div class="mo-actions"><button class="btn btn-ghost btn-sm" onclick="closeMo('mo-urb-est')">Cancelar</button><button class="btn btn-primary btn-sm" onclick="createUrbEst()">Crear estimación</button></div>
    </div>`;
    mo.addEventListener('click',e=>{ if(e.target===mo) mo.classList.remove('open'); });
    document.body.appendChild(mo);
  }
  const sel=document.getElementById('une-contrato');
  sel.innerHTML='<option value="">Selecciona contrato</option>'+urbContratos.map(c=>`<option value="${c.id}">${_urbEsc(c.num)} · ${_urbEsc(c.contratista)} · ${_urbEsc(_urbConcept(c.conceptoId)?.subcuenta||'')}</option>`).join('');
  if(contratoId) sel.value=contratoId;
  document.getElementById('une-num').value=urbEstimaciones.length?Math.max(...urbEstimaciones.map(e=>e.num))+1:1;
  document.getElementById('une-fi').value=new Date().toISOString().slice(0,10);
  document.getElementById('une-ff').value=new Date().toISOString().slice(0,10);
  document.getElementById('une-notas').value='';
  onUneContratoChange();
  mo.classList.add('open');
}

function onUneContratoChange(){
  const ct=urbContratos.find(c=>c.id===document.getElementById('une-contrato')?.value);
  if(!ct) return;
  document.getElementById('une-contratista').value=ct.contratista||'';
  document.getElementById('une-etapa').value=ct.etapa||'E2';
  if(ct.fi) document.getElementById('une-fi').value=ct.fi;
  if(ct.ff) document.getElementById('une-ff').value=ct.ff;
}

function createUrbEst(){
  const contratoId=document.getElementById('une-contrato').value;
  const ct=urbContratos.find(c=>c.id===contratoId);
  if(!ct){ alert('Selecciona un contrato.'); return; }
  const cpto=_urbConcept(ct.conceptoId);
  const id='UE'+(urbNeId++);
  const num=parseInt(document.getElementById('une-num').value)||1;
  // Items: por partida → todos los conceptos de la subpartida; por concepto → uno solo
  let estItems;
  if(ct.nivel==='partida'&&ct.subpartidaKey){
    const cpts=urbPresConceptos.filter(c=>(c.etapa||'E2')===(ct.etapa||'E2')&&(c.subpartida||c.subcuenta)===ct.subpartidaKey);
    estItems=cpts.length?cpts.map(c=>({conceptoId:c.id,clave:c.clave||'',monto:0})):[{conceptoId:'',clave:ct.subpartidaKey,monto:0}];
  } else {
    estItems=[{conceptoId:ct.conceptoId,clave:cpto?.clave||'',monto:0}];
  }
  urbEstimaciones.push({
    id, num, contratoId, conceptoId:ct.conceptoId, subpartidaKey:ct.subpartidaKey||'', nivel:ct.nivel||'concepto',
    contratista:document.getElementById('une-contratista').value.trim()||ct.contratista,
    etapa:document.getElementById('une-etapa').value, fi:document.getElementById('une-fi').value, ff:document.getElementById('une-ff').value,
    notas:document.getElementById('une-notas').value.trim(), estado:'borrador',
    items:estItems
  });
  autoSave();
  closeMo('mo-urb-est');
  _renderUrbEstimaciones();
  openUrbEst(id);
}

function openUrbEst(id){
  activeUrbEstId=id;
  const est=urbEstimaciones.find(e=>e.id===id); if(!est) return;
  document.getElementById('urb-est-main').classList.remove('active');
  document.getElementById('urb-est-main').style.display='none';
  document.getElementById('urb-est-det').classList.add('active');
  document.getElementById('urb-est-det').style.display='block';
  renderUrbEstDet(est);
}

function goUrbEstMain(){
  activeUrbEstId=null;
  document.getElementById('urb-est-det').classList.remove('active');
  document.getElementById('urb-est-det').style.display='none';
  document.getElementById('urb-est-main').classList.add('active');
  document.getElementById('urb-est-main').style.display='block';
  _renderUrbEstimaciones();
}

function renderUrbEstDet(est){
  // 🚀 OPTIMIZACIÓN: Cachear referencias DOM
  const els = {
    crumb: document.getElementById('urb-det-crumb'),
    num: document.getElementById('urb-det-num'),
    title: document.getElementById('urb-det-title'),
    sub: document.getElementById('urb-det-sub'),
    badge: document.getElementById('urb-det-badge'),
    btnEst: document.getElementById('urb-det-btn-est'),
    meta: document.getElementById('urb-det-meta'),
    total: document.getElementById('urb-det-total'),
    tbody: document.getElementById('urb-det-tbody'),
  };
  
  const ct=urbContratos.find(c=>c.id===est.contratoId);
  const sl=est.estado==='cerrada'?'Cerrada':est.estado==='progreso'?'En progreso':'Borrador';
  const sc=est.estado==='cerrada'?'sbadge-c':est.estado==='progreso'?'sbadge-p':'sbadge-b';
  const _detNivelLabel=est.nivel==='partida'?(est.subpartidaKey||'Partida'):((_urbConcept(est.conceptoId)?.subcuenta)||'Sin subcuenta');
  
  if(els.crumb) els.crumb.textContent=`RIVIERI · Urbanización · Est.${est.num} · ${est.etapa}`;
  if(els.num) els.num.textContent=`Estimación Urb. ${String(est.num).padStart(2,'0')}`;
  if(els.title) els.title.textContent=`${_urbStageLabel(est.etapa)} · ${_detNivelLabel}`;
  if(els.sub) els.sub.textContent=est.contratista||'Sin contratista';
  if(els.badge) els.badge.innerHTML=`<span class="sbadge ${sc}">${sl}</span>`;

  // ── Botones de acción por rol y estado ───────────────────────────────────
  const btnEst = document.getElementById('urb-det-btn-est');
  const actionsEl = document.getElementById('urb-det-actions-extra');
  const saveBtn = document.getElementById('urb-det-save-btn');
  const canEdit = canEditEst(est);

  if(btnEst){
    if(est.estado==='borrador'||est.estado==='progreso'){
      btnEst.textContent='Cerrar estimación';
      btnEst.className='btn btn-sm btn-ghost';
      btnEst.disabled=!canCerrarEst();
      btnEst.style.opacity=canCerrarEst()?'1':'.4';
    } else {
      btnEst.textContent='Reabrir';
      btnEst.className='btn btn-sm btn-ghost';
      btnEst.disabled=!canReopenEst();
      btnEst.style.opacity=canReopenEst()?'1':'.4';
    }
  }
  if(actionsEl){
    let ex='';
    if(est.estado==='cerrada'&&canAutorizarEst())
      ex+=`<button class="btn btn-sm" style="background:rgba(213,70,239,.15);color:#d546ef;border:1px solid rgba(213,70,239,.25)" onclick="accionUrbEstimacion('autorizar')">✓ Autorizar</button>`;
    if(est.estado==='autorizada'&&canPagarEst())
      ex+=`<button class="btn btn-sm btn-success" onclick="accionUrbEstimacion('pagar')">💵 Marcar pagada</button>`;
    actionsEl.innerHTML=ex;
  }
  if(saveBtn){ saveBtn.disabled=!canEdit; saveBtn.style.opacity=canEdit?'1':'.4'; }

  const delBtn=document.querySelector('[onclick="deleteUrbEst()"]');
  if(delBtn){
    const puedeBorrar=(est.estado==='borrador'||est.estado==='progreso')||isAdmin();
    delBtn.disabled=!puedeBorrar; delBtn.style.opacity=puedeBorrar?'1':'.4';
    delBtn.title=puedeBorrar?'Eliminar':'No se puede eliminar — cerrada/autorizada/pagada';
  }
  
  if(els.meta) els.meta.innerHTML=`<span>Periodo: <strong>${est.fi||'—'} al ${est.ff||'—'}</strong></span>${ct?`<span>Contrato: <strong>${_urbEsc(ct.num)}</strong></span>`:''}${est.notas?`<span>${_urbEsc(est.notas)}</span>`:''}`;
  
  const _estSubtotal=(est.items||[]).reduce((a,it)=>a+(it.monto||0),0);
  const _estCt=urbContratos.find(c=>c.id===est.contratoId);
  const _estIva=_estCt?.iva!=null?_estCt.iva:(_urbConcept(_estCt?.conceptoId)?.iva!=null?_urbConcept(_estCt?.conceptoId)?.iva:0.16);
  const _estIvaAmt=_estSubtotal*_estIva;
  const _estTotal=_estSubtotal+_estIvaAmt;
  const ivaTag=_estIva===0?'Exento de IVA':`IVA ${(_estIva*100).toFixed(0)}%`;
  
  if(els.total) els.total.innerHTML=`<span style="font-size:10px;color:var(--text3)">Subtotal: </span><span style="font-family:var(--mono)">${fmtP(_estSubtotal)}</span>${_estIva>0?` <span style="font-size:10px;color:var(--accent3)"> + ${ivaTag}: <span style="font-family:var(--mono)">${fmtP(_estIvaAmt)}</span></span> <strong style="color:var(--text)"> = ${fmtP(_estTotal)}</strong>`:'<span style="font-size:10px;color:var(--text3)"> (Exento IVA)</span>'}`;
  
  const tbody = els.tbody;
  if(!tbody) return;
  const isClosed=est.estado==='cerrada';
  tbody.innerHTML=(est.items||[]).map(it=>{
    const c=_urbConcept(it.conceptoId);
    const pres=c?.presupuesto||0;
    const cantTotal=c?.cantidad||0;
    const pu=c?.precioUnitario||0;
    const unidad=c?.unidad||'';
    const ant=_urbExecConcepto(it.conceptoId, est.id);
    const cantEjec=it.cantidadEjec||0;
    const per=it.monto||(cantEjec>0&&pu>0?cantEjec*pu:0);
    const acum=ant+per;
    const av=pres>0?(acum/pres)*100:0;
    // Cantidad acumulada anterior (estim anteriores)
    const cantAnt = pu>0 ? ant/pu : 0;
    return `<tr>
      <td class="td-clave">${_urbEsc(c?.clave||'—')}</td>
      <td style="font-size:10px;color:var(--text2)">${_urbEsc(c?.concepto||c?.subcuenta||'—')}</td>
      <td style="text-align:right;font-family:var(--mono);font-size:9px;color:var(--text3)">${cantTotal>0?cantTotal.toLocaleString('es-MX'):'—'} ${_urbEsc(unidad)}</td>
      <td style="text-align:right;font-family:var(--mono);font-size:9px;color:var(--text3)">${pu>0?fmtP(pu):'—'}</td>
      <td class="td-r td-mono">${fmtP(pres)}</td>
      <td class="td-r td-mono" style="color:var(--text3)">${ant>0?fmtP(ant):'—'}</td>
      <td style="background:rgba(245,158,42,.04);padding:4px 8px">
        ${cantTotal>0&&pu>0?`
        <div style="display:flex;gap:4px;align-items:center">
          <input type="number" min="0" step="0.01" class="qty-input"
            style="width:80px;font-size:10px;text-align:right;padding:3px 6px;background:var(--bg);border:1px solid ${cantEjec>0?'var(--accent3)':'var(--border)'};border-radius:4px;color:${cantEjec>0?'var(--accent3)':'var(--text2)'}"
            value="${cantEjec>0?cantEjec:''}" placeholder="cant." ${isClosed?'disabled':''}
            oninput="setUrbEjecCant('${est.id}','${it.conceptoId}',this,${pu})"/>
          <span style="font-size:8px;color:var(--text3)">${_urbEsc(unidad)||'u'}</span>
        </div>`:
        `<input type="number" min="0" step="0.01" class="qty-input"
          style="width:100px;font-size:10px;text-align:right;padding:3px 6px;background:var(--bg);border:1px solid ${per>0?'var(--accent3)':'var(--border)'};border-radius:4px;color:${per>0?'var(--accent3)':'var(--text2)'}"
          value="${per>0?per:''}" placeholder="monto $" ${isClosed?'disabled':''}
          oninput="setUrbEjec('${est.id}','${it.conceptoId}',this)"/>`}
      </td>
      <td class="td-r td-mono" style="color:var(--accent3)">${fmtP(acum)}</td>
      <td class="td-r" style="font-family:var(--mono);font-size:10px;color:${pctColor(av)}">${pres>0?av.toFixed(1)+'%':'—'}</td>
    </tr>`;
  }).join('')||'<tr><td colspan="9" style="text-align:center;color:var(--text3);padding:16px">Esta estimación no tiene conceptos asignados.</td></tr>';
}

function setUrbEjecCant(estId, conceptoId, input, pu){
  // Captura por cantidad ejecutada — calcula monto automáticamente
  const est=urbEstimaciones.find(e=>e.id===estId);
  if(!est||est.estado==='cerrada') return;
  const cant=Math.max(0,parseFloat(input.value)||0);
  const monto=cant*pu;
  const it=(est.items||[]).find(x=>x.conceptoId===conceptoId);
  if(it){ it.cantidadEjec=cant; it.monto=monto; }
  else est.items.push({conceptoId,cantidadEjec:cant,monto});
  if(est.estado==='borrador'&&cant>0) est.estado='progreso';
  _urbRefreshEstTotal(est);
  debounceAutoSave();
}

function setUrbEjec(estId, conceptoId, input){
  const est=urbEstimaciones.find(e=>e.id===estId);
  if(!est||est.estado==='cerrada') return;
  const val=Math.max(0,parseFloat(input.value)||0);
  const it=(est.items||[]).find(x=>x.conceptoId===conceptoId);
  if(it){ it.monto=val; it.cantidadEjec=0; }
  else est.items.push({conceptoId,monto:val,cantidadEjec:0});
  if(est.estado==='borrador'&&val>0) est.estado='progreso';
  _urbRefreshEstTotal(est);
  debounceAutoSave();
}

function _urbRefreshEstTotal(est){
  const _sub=(est.items||[]).reduce((a,x)=>a+(x.monto||0),0);
  const _ct2=urbContratos.find(c=>c.id===est.contratoId);
  const _iva2=_ct2?.iva!=null?_ct2.iva:0.16;
  const _ivaAmt2=_sub*_iva2;
  const _tot2=_sub+_ivaAmt2;
  const _totEl2=document.getElementById('urb-det-total');
  if(_totEl2) _totEl2.innerHTML=`<span style="font-size:10px;color:var(--text3)">Subtotal: </span><span style="font-family:var(--mono)">${fmtP(_sub)}</span>${_iva2>0?` <span style="font-size:10px;color:var(--accent3)"> + IVA ${(_iva2*100).toFixed(0)}%: <span style="font-family:var(--mono)">${fmtP(_ivaAmt2)}</span></span> <strong> = ${fmtP(_tot2)}</strong>`:''}`;
}

function guardarUrbEstimacion(){
  const est=urbEstimaciones.find(e=>e.id===activeUrbEstId); if(!est) return;
  if(est.estado==='cerrada'){ toast('Estimación cerrada'); return; }
  if(est.estado==='borrador'&&(est.items||[]).some(it=>it.monto>0)) est.estado='progreso';
  autoSave();
  renderDashboard();
  toast(`Est. Urb.${est.num} guardada`);
}

// ── ELIMINAR CONTRATO URBANIZACIÓN ──────────────────────────────────────
function deleteUrbContrato(id){
  const ct=urbContratos.find(c=>c.id===id);
  if(!ct){toast('Contrato no encontrado');return;}
  
  // VALIDACIÓN 1: Advertencia si tiene estimaciones
  const ests=urbEstimaciones.filter(e=>e.contratoId===id);
  
  // VALIDACIÓN 2: Construir mensaje personalizado
  let msg=`¿Eliminar contrato "${ct.num}"?`;
  if(ests.length>0){
    const totalEst=(ests||[]).reduce((a,e)=>a+((e.items||[]).reduce((s,it)=>s+(it.monto||0),0)),0);
    msg+=`\n\n⚠️ Tiene ${ests.length} estimación(es) con ${fmtP(totalEst)} en monto.\nSe eliminarán también todas las estimaciones asociadas.\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  urbContratos=urbContratos.filter(c=>c.id!==id);
  urbEstimaciones=urbEstimaciones.filter(e=>e.contratoId!==id);
  autoSave();
  renderUrbEstimaciones();
  toast('✅ Contrato y estimaciones asociadas eliminadas');
}

function deleteUrbEst(){
  if(!activeUrbEstId) return;
  const est=urbEstimaciones.find(e=>e.id===activeUrbEstId);
  if(!est) return;
  
  // VALIDACIÓN 1: No permitir eliminar estimaciones cerradas
  if(est.estado==='cerrada'){
    toast('❌ No se pueden eliminar estimaciones cerradas. Reabre primero si es necesario.');
    return;
  }
  
  // VALIDACIÓN 2: Verificar si tiene montos capturados
  const tieneMontos=(est.items||[]).some(it=>it.monto>0);
  const totalMonto=(est.items||[]).reduce((a,it)=>a+(it.monto||0),0);
  
  // VALIDACIÓN 3: Construir mensaje personalizado
  let msg=`¿Eliminar Estimación Urb. ${String(est.num).padStart(2,'0')}?`;
  if(tieneMontos){
    msg+=`\n\n⚠️ Tiene ${(est.items||[]).length} concepto(s) con monto total: ${fmtP(totalMonto)}\n\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  urbEstimaciones=urbEstimaciones.filter(e=>e.id!==activeUrbEstId);
  activeUrbEstId=null;
  autoSave();
  renderDashboard();
  toast('✅ Estimación eliminada');
  goUrbEstMain();
}

function accionUrbEstimacion(accion){
  const est=urbEstimaciones.find(e=>e.id===activeUrbEstId); if(!est) return;
  switch(accion){
    case 'cerrar':
      if(!canCerrarEst()){ toast('⛔ Sin permiso'); return; }
      if(est.estado==='cerrada'||est.estado==='autorizada'||est.estado==='pagada') return;
      est.estado='cerrada'; toast('✅ Estimación cerrada'); break;
    case 'autorizar':
      if(!canAutorizarEst()){ toast('⛔ Solo Dirección puede autorizar'); return; }
      if(est.estado!=='cerrada'){ toast('⚠️ Debe estar cerrada primero'); return; }
      est.estado='autorizada'; toast('✅ Estimación autorizada'); break;
    case 'pagar':
      if(!canPagarEst()){ toast('⛔ Solo Dirección puede marcar como pagada'); return; }
      if(est.estado!=='autorizada'){ toast('⚠️ Debe estar autorizada primero'); return; }
      est.estado='pagada'; toast('✅ Estimación marcada como pagada'); break;
    case 'reabrir':
      if(!canReopenEst()){ toast('⛔ Solo Dirección puede reabrir'); return; }
      if(est.estado==='pagada'&&!confirm('⚠️ Reabrir una estimación pagada es una acción de auditoría. ¿Confirmas?')) return;
      est.estado='progreso'; toast('✅ Estimación reabierta'); break;
    default: return;
  }
  autoSave(); renderUrbEstDet(est); renderDashboard();
}

function toggleUrbEstado(){
  const est=urbEstimaciones.find(e=>e.id===activeUrbEstId); if(!est) return;
  if(est.estado==='borrador'||est.estado==='progreso') accionUrbEstimacion('cerrar');
  else accionUrbEstimacion('reabrir');
}

// ── FILTRO ETAPA EN ESTIMACIONES URB ────────────────────────────────────
let _urbEstEtapaFiltro = '';
function filtrarUrbEstEtapa(etapa){
  _urbEstEtapaFiltro = etapa;
  // Actualizar botones
  document.querySelectorAll('.uest-etapa-btn').forEach(b => b.classList.remove('active'));
  const btnId = etapa ? ('uest-btn-'+etapa) : 'uest-btn-all';
  const btn = document.getElementById(btnId);
  if(btn) btn.classList.add('active');
  renderUrbEstimaciones();
}

// Override renderUrbEstimacionesLista para respetar filtro de etapa
const _origRenderUrbEstLista = typeof renderUrbEstimacionesLista === 'function' ? renderUrbEstimacionesLista : null;
function renderUrbEstimacionesLista(){
  const cards = document.getElementById('urb-est-cards');
  const estEmpty = document.getElementById('urb-est-empty');
  const ests = _urbEstEtapaFiltro
    ? urbEstimaciones.filter(e => (e.etapa||'E2') === _urbEstEtapaFiltro)
    : urbEstimaciones;
  if(!ests.length){
    if(cards) cards.innerHTML = '';
    if(estEmpty) estEmpty.style.display = 'block';
  } else {
    if(estEmpty) estEmpty.style.display = 'none';
    if(cards) cards.innerHTML = ests.slice().sort((a,b)=>b.num-a.num).map(e=>{
      const ct = urbContratos.find(c => c.id === e.contratoId);
      const total = (e.items||[]).reduce((s,it) => s + (it.monto||0), 0);
      const av = ct && ct.monto > 0 ? (total / ct.monto) * 100 : 0;
      const sl = e.estado === 'cerrada' ? 'Cerrada' : e.estado === 'progreso' ? 'En progreso' : 'Borrador';
      const sc = e.estado === 'cerrada' ? 'sbadge-c' : e.estado === 'progreso' ? 'sbadge-p' : 'sbadge-b';
      const _detNivelLabel = e.nivel === 'partida' ? (e.subpartidaKey || '—') : (_urbConcept(e.conceptoId)?.subcuenta || 'Sin concepto');
      const _nivelBadge = e.nivel === 'partida' ? `<span style="font-size:7px;font-weight:700;background:rgba(45,212,160,.15);color:var(--accent2);padding:1px 4px;border-radius:3px;margin-left:4px">PARTIDA</span>` : '';
      return `<div class="est-card" onclick="openUrbEst('${e.id}')">
        <div class="ec-num">Urb.${String(e.num).padStart(2,'0')}<span class="sbadge ${sc}">${sl}</span>${_nivelBadge}<span style="margin-left:auto;font-size:8px;color:var(--text3)">${_urbEsc(e.etapa||'E2')}</span></div>
        <div class="ec-title">${_urbEsc(_detNivelLabel)}</div>
        <div class="ec-sub" style="font-size:9px">${_urbEsc(e.contratista||'—')} · ${e.fi?fmtFechaDoc(e.fi):'—'} – ${e.ff?fmtFechaDoc(e.ff):'—'}</div>
        <div class="ec-bar-track"><div class="ec-bar-fill" style="width:${Math.min(100,av).toFixed(1)}%;background:${pctColor(av)}"></div></div>
        <div class="ec-footer"><div class="ec-monto">${fmtP(total)}</div><span class="ec-pct">${fmtPct(av)}</span></div>
      </div>`;
    }).join('');
  }
}

// ── REPORTE ÁREAS URBANIZACIÓN — EXCEL ──────────────────────────────────
function exportarReporteAreasUrb(){
  try{
    const wb = MicroXLSX.createWorkbook();
    const ST = _makeStyles(wb);
    const mk = (o={}) => wb._styles.style(o);
    const thin = {style:'thin', color:'FFC8D4EE'};
    const B = {left:thin,right:thin,top:thin,bottom:thin};

    // ── Agrupar conceptos por etapa → subpartida → concepto ──
    const etapas = [...new Set(urbPresConceptos.map(c => c.etapa||'E2'))].sort();

    etapas.forEach(etapa => {
      const wsName = ('URB ' + etapa).slice(0,31);
      const ws = MicroXLSX.addSheet(wb, wsName);
      [1.2,8,20,26,14,14,14,12,10].forEach((w,i) => MicroXLSX.setColWidth(ws,i,w));

      let R = 0;
      // Cabecera
      MicroXLSX.setRowHeight(ws, R, 5); R++;
      MicroXLSX.setRowHeight(ws, R, 40);
      MicroXLSX.setCell(ws,R,1,'VELAS\nINVEST', ST.hdrLogo); MicroXLSX.merge(ws,`B${R+1}:C${R+1}`);
      MicroXLSX.setCell(ws,R,3,`REPORTE DE ÁREAS — URBANIZACIÓN ${etapa}`, ST.hdrTitleSm); MicroXLSX.merge(ws,`D${R+1}:I${R+1}`);
      R++;
      MicroXLSX.setRowHeight(ws, R, 16);
      MicroXLSX.setCell(ws,R,1,'PROYECTO: RIVIERI', ST.subHdrL); MicroXLSX.merge(ws,`B${R+1}:C${R+1}`);
      MicroXLSX.setCell(ws,R,3,'Cabo San Lucas, Baja California Sur', ST.subHdrM); MicroXLSX.merge(ws,`D${R+1}:G${R+1}`);
      MicroXLSX.setCell(ws,R,7,_hoy().toUpperCase(), ST.subHdrR); MicroXLSX.merge(ws,`H${R+1}:I${R+1}`);
      R++;
      MicroXLSX.setRowHeight(ws, R, 5); R++;

      // Headers de columnas
      MicroXLSX.setRowHeight(ws, R, 22);
      const HDR = ['','CLAVE','SUBCUENTA','CONCEPTO','PRESUPUESTO','CONTRATADO','ESTIMADO','SALDO','% AV.'];
      HDR.forEach((h,i) => MicroXLSX.setCell(ws,R,i,h, ST.subHdrCol));
      R++;

      // Agrupar por subpartida — solo conceptos reales (sin agrupadores)
      const grupos = {};
      urbPresConceptos.filter(c => c.tipo!=='agrupador' && (c.etapa||'E2') === etapa).forEach(c => {
        const gk = c.subpartida || c.subcuenta || 'Sin grupo';
        if(!grupos[gk]) grupos[gk] = [];
        grupos[gk].push(c);
      });

      let totPres=0, totCont=0, totEjec=0;

      Object.entries(grupos).forEach(([grpNom, items]) => {
        // Fila de grupo
        MicroXLSX.setRowHeight(ws, R, 18);
        MicroXLSX.setCell(ws,R,0,'', mk({bg:'1A2030',border:B}));
        MicroXLSX.setCell(ws,R,1,grpNom, mk({sz:9,bold:true,color:'E8EDF5',bg:'1A2030',align:'left',valign:'center',border:B}));
        MicroXLSX.merge(ws,`C${R+1}:I${R+1}`);
        // Calcular totales del grupo
        const gpPres = items.reduce((a,c) => a+(c.presupuesto||0),0);
        const gpCont = urbContratos.filter(ct => items.some(c => c.id===ct.conceptoId||(ct.nivel==='partida'&&(c.subpartida||c.subcuenta)===ct.subpartidaKey))).reduce((a,ct) => a+ct.monto,0);
        const gpEjec = items.reduce((a,c) => a+_urbExecConcepto(c.id,null),0);
        MicroXLSX.setCell(ws,R,4, gpPres, mk({sz:9,bold:true,color:'C8D4EE',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}));
        MicroXLSX.setCell(ws,R,5, gpCont, mk({sz:9,bold:true,color:'F59E2A',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}));
        MicroXLSX.setCell(ws,R,6, gpEjec, mk({sz:9,bold:true,color:'2DD4A0',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}));
        MicroXLSX.setCell(ws,R,7, gpPres-gpEjec, mk({sz:9,bold:true,color:'4F8FFF',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}));
        MicroXLSX.setCell(ws,R,8, gpPres>0?gpEjec/gpPres:0, mk({sz:9,bold:true,color:'2DD4A0',bg:'1A2030',align:'center',valign:'center',border:B,numFmt:'0.0%'}));
        R++;

        // Filas de conceptos
        items.forEach((c, idx) => {
          const pres = c.presupuesto||0;
          const ejec = _urbExecConcepto(c.id, null);
          const cont = urbContratos.find(ct => ct.conceptoId===c.id)?.monto || 0;
          const saldo = pres - ejec;
          const av = pres>0 ? ejec/pres : 0;
          const bg = idx%2===0 ? 'F0F4FA' : 'FFFFFF';
          const s  = mk({sz:8,bg,border:B,valign:'center'});
          MicroXLSX.setRowHeight(ws, R, 15);
          MicroXLSX.setCell(ws,R,0,'', s);
          MicroXLSX.setCell(ws,R,1, c.clave||'—',   mk({sz:8,bold:true,color:'4F8FFF',bg,border:B,valign:'center',align:'center'}));
          MicroXLSX.setCell(ws,R,2, c.subcuenta||'—', mk({sz:8,color:'444444',bg,border:B,valign:'center'}));
          MicroXLSX.setCell(ws,R,3, c.concepto||'—',  mk({sz:8,color:'222222',bg,border:B,valign:'center'}));
          MicroXLSX.setCell(ws,R,4, pres, mk({sz:8,bg,border:B,align:'right',valign:'center',numFmt:'"$"#,##0.00'}));
          MicroXLSX.setCell(ws,R,5, cont, mk({sz:8,color:cont>0?'F59E2A':'888888',bg,border:B,align:'right',valign:'center',numFmt:'"$"#,##0.00'}));
          MicroXLSX.setCell(ws,R,6, ejec, mk({sz:8,color:ejec>0?'2DD4A0':'888888',bg,border:B,align:'right',valign:'center',numFmt:'"$"#,##0.00'}));
          MicroXLSX.setCell(ws,R,7, saldo, mk({sz:8,color:saldo<0?'F05050':'4F8FFF',bg,border:B,align:'right',valign:'center',numFmt:'"$"#,##0.00'}));
          MicroXLSX.setCell(ws,R,8, av,   mk({sz:8,color:av>=0.9?'2DD4A0':av>=0.5?'4F8FFF':av>0?'F59E2A':'888888',bg,border:B,align:'center',valign:'center',numFmt:'0.0%'}));
          R++;
          totPres+=pres; totCont+=cont; totEjec+=ejec;
        });
      });

      // Fila de total
      MicroXLSX.setRowHeight(ws, R, 20);
      MicroXLSX.setCell(ws,R,0,'', ST.totLbl);
      MicroXLSX.setCell(ws,R,1,'TOTAL '+etapa, ST.totLbl); MicroXLSX.merge(ws,`C${R+1}:D${R+1}`);
      MicroXLSX.setCell(ws,R,4, totPres, ST.totW);
      MicroXLSX.setCell(ws,R,5, totCont, ST.totA);
      MicroXLSX.setCell(ws,R,6, totEjec, ST.totG);
      MicroXLSX.setCell(ws,R,7, totPres-totEjec, ST.totB);
      MicroXLSX.setCell(ws,R,8, totPres>0?totEjec/totPres:0, mk({sz:10,bold:true,color:'2DD4A0',bg:'1A2030',align:'center',valign:'center',border:B,numFmt:'0.0%'}));
    });

    const fecha = new Date().toISOString().slice(0,10);
    downloadXLSX(wb, `RIVIERI_Reporte_Areas_Urb_${fecha}.xlsx`);
    toast('✅ Reporte de áreas generado');
  } catch(err){
    console.error('[exportarReporteAreasUrb]', err);
    toast('❌ Error al generar reporte: ' + err.message);
  }
}

function exportarUrbEst(estId){
  const est=urbEstimaciones.find(e=>e.id===estId); if(!est){ toast('No encontrada'); return; }
  try{
    const wb=MicroXLSX.createWorkbook();
    const ST=_makeStyles(wb);
    const ws=MicroXLSX.addSheet(wb,'Estimacion Urb');
    [1.4,6,16,24,12,12,12,8,1.4].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));
    MicroXLSX.setRowHeight(ws,1,40);
    MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo); MicroXLSX.merge(ws,'B2:C2');
    MicroXLSX.setCell(ws,1,3,'ESTIMACIÓN URBANIZACIÓN — RIVIERI',ST.hdrTitleSm); MicroXLSX.merge(ws,'D2:I2');
    MicroXLSX.setCell(ws,2,1,'URB. Est. '+String(est.num).padStart(2,'0'),ST.subHdrL); MicroXLSX.merge(ws,'B3:C3');
    MicroXLSX.setCell(ws,2,3,_urbStageLabel(est.etapa),ST.subHdrM); MicroXLSX.merge(ws,'D3:F3');
    MicroXLSX.setCell(ws,2,6,_fF(est.fi)+' al '+_fF(est.ff),ST.subHdrR); MicroXLSX.merge(ws,'G3:I3');
    // IVA info row
    const _estCtExp=urbContratos.find(c=>c.id===est.contratoId);
    const _ivaExp=_estCtExp?.iva!=null?_estCtExp.iva:(_urbConcept(_estCtExp?.conceptoId)?.iva!=null?_urbConcept(_estCtExp?.conceptoId)?.iva:0.16);
    MicroXLSX.setRowHeight(ws,3,14);
    MicroXLSX.setCell(ws,3,1,`IVA aplicable: ${_ivaExp===0?'Exento':(_ivaExp*100).toFixed(0)+'%'}`,mk({sz:8,color:'888888',fill:'F5F5F5',border:true}));
    MicroXLSX.merge(ws,'B4:I4');
    let R=4;
    ['CLAVE','SUBCUENTA','CONCEPTO','PRESUPUESTO','ANTERIOR','PERÍODO','ACUMULADO','% AV.'].forEach((h,i)=>MicroXLSX.setCell(ws,R,i+1,h,ST.subHdrCol)); R++;
    let total=0;
    (est.items||[]).forEach((it,idx)=>{
      const c=_urbConcept(it.conceptoId);
      const pres=c?.presupuesto||0, ant=_urbExecConcepto(it.conceptoId, est.id), per=it.monto||0, acum=ant+per, av=pres>0?(acum/pres)*100:0;
      const bg=idx%2===0?'F0F4FA':'FFFFFF';
      const mk=s=>wb._styles.style({...s,bg,border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}}});
      MicroXLSX.setCell(ws,R,1,c?.clave||'',mk({sz:7,color:'4F8FFF',align:'center',valign:'center'}));
      MicroXLSX.setCell(ws,R,2,c?.subcuenta||'',mk({sz:7,color:'666666',align:'left',valign:'center'}));
      MicroXLSX.setCell(ws,R,3,c?.concepto||'',mk({sz:7,color:'222222',align:'left',valign:'center'}));
      MicroXLSX.setCell(ws,R,4,pres,mk({sz:7,color:'555555',align:'right',valign:'center',numFmt:'\"$\"#,##0.00'}));
      MicroXLSX.setCell(ws,R,5,ant,mk({sz:7,color:'888888',align:'right',valign:'center',numFmt:'\"$\"#,##0.00'}));
      MicroXLSX.setCell(ws,R,6,per,mk({sz:7,color:'F59E2A',align:'right',valign:'center',numFmt:'\"$\"#,##0.00'}));
      MicroXLSX.setCell(ws,R,7,acum,mk({sz:7,color:'4F8FFF',align:'right',valign:'center',numFmt:'\"$\"#,##0.00'}));
      MicroXLSX.setCell(ws,R,8,`${av.toFixed(1)}%`,mk({sz:7,color:av>=95?'2DD4A0':av>=50?'4F8FFF':'F59E2A',align:'center',valign:'center'}));
      total+=per; R++;
    });
    MicroXLSX.setCell(ws,R,1,'TOTAL PERÍODO',ST.totLbl); MicroXLSX.merge(ws,`B${R+1}:E${R+1}`);
    MicroXLSX.setCell(ws,R,5,total,ST.totG); MicroXLSX.merge(ws,`F${R+1}:I${R+1}`);
    downloadXLSX(wb,`ESTIMACION_URB_${String(est.num).padStart(2,'0')}_${est.etapa}.xlsx`);
    autoSave();
  }catch(e){ console.error(e); alert('Error al exportar: '+e.message); }
}

// ── URBANIZACIÓN ──────────────────────────────────────────────────────────────






// ── ESTIMACIONES ──────────────────────────────────────────────────────────────
function getEst(id){return estimaciones.find(e=>e.id===id);}
function estGetAcumAnt(estId,cid){
  const est=getEst(estId);
  return estimaciones.filter(e=>e.lote===est.lote&&e.proto===est.proto&&e.num<est.num)
    .reduce((a,e)=>{const it=e.items.find(x=>x.cid===cid);return a+(it?it.cantEjec:0);},0);
}
function estGetEjec(est,cid){const it=est.items.find(x=>x.cid===cid);return it?it.cantEjec:0;}
function estStats(est){
  const catLote=getCatalogoPara(est.lote,est.proto);
  const pqs=est.paquetes&&est.paquetes.length?est.paquetes:null;
  const catFilt=pqs?catLote.filter(c=>pqs.includes(c.paquete)):catLote;
  let montoCobrar=0,montoBase=0,pending=0;
  catFilt.forEach(c=>{
    const aa=estGetAcumAnt(est.id,c._id);const ej=estGetEjec(est,c._id);
    montoCobrar+=ej*c.precio;montoBase+=c.cantidad*c.precio;
    if(aa+ej<c.cantidad)pending++;
  });
  const totalEjec=estimaciones.filter(e=>e.lote===est.lote&&e.proto===est.proto&&e.num<=est.num)
    .reduce((a,e)=>a+e.items.reduce((b,it)=>{const c=catLote.find(x=>x._id===it.cid);return b+(c?it.cantEjec*c.precio:0);},0),0);
  // IVA según configuración
  const ivaPct=est.iva==='16'?0.16:0;
  return {montoCobrar,montoCobrarConIva:montoCobrar*(1+ivaPct),ivaPct,avPct:pct(totalEjec,montoBase),pending};
}
function openNuevaMo(){
  const n=estimaciones.length?Math.max(...estimaciones.map(e=>e.num))+1:1;
  document.getElementById('ne-num').value=n;document.getElementById('ne-lote').value='';document.getElementById('ne-cont').value='';document.getElementById('ne-notas').value='';
  document.getElementById('ne-etapa').value=activeEtapaId||'E2';
  const today=new Date().toISOString().slice(0,10);document.getElementById('ne-fi').value=today;document.getElementById('ne-ff').value=today;
  openMo('mo-nueva-est');
}
function openNuevaMoLote(clave,proto,etapa){
  const n=estimaciones.filter(e=>e.lote===clave).length+1;
  document.getElementById('ne-num').value=estimaciones.length?Math.max(...estimaciones.map(e=>e.num))+1:1;
  document.getElementById('ne-lote').value=clave;document.getElementById('ne-proto').value=proto;
  document.getElementById('ne-etapa').value=etapa||activeEtapaId;
  document.getElementById('ne-cont').value='';document.getElementById('ne-notas').value='';
  const today=new Date().toISOString().slice(0,10);document.getElementById('ne-fi').value=today;document.getElementById('ne-ff').value=today;
  openMo('mo-nueva-est');
}

function openEst(id){
  activeEstId=id;
  const est=getEst(id);if(!est) return;
  activeEtapaId=est.etapa||'E2';
  // 1. Activar el sub-módulo de estimaciones (sin que renderEstimaciones resetee las vistas)
  activeSubModule['vivienda']='estimaciones';
  goModule('vivienda');
  // 2. Mostrar el sub-módulo de estimaciones
  const subEl=document.getElementById('viv-sub-estimaciones');
  if(subEl){ subEl.style.display='block'; subEl.classList.add('active'); }
  ['presupuesto','programacion'].forEach(s=>{
    const el=document.getElementById('viv-sub-'+s);
    if(el){el.style.display='none';el.classList.remove('active');}
  });
  document.getElementById('vt-viv-estimaciones')?.classList.add('active');
  document.getElementById('vt-viv-presupuesto')?.classList.remove('active');
  document.getElementById('vt-viv-programacion')?.classList.remove('active');
  // 3. Dentro del sub-módulo: mostrar detalle y ocultar lista
  const mainView=document.getElementById('est-main');
  const detView =document.getElementById('viv-est-det');
  if(mainView) mainView.classList.remove('active');
  if(detView)  detView.classList.add('active');
  // 4. Renderizar contenido
  estBuildDetFp(est);estRenderDet();renderPqCards();updateSidebar();
}
function eliminarEstCard(estId){
  const e=estimaciones.find(x=>x.id===estId);
  if(!e){toast('Estimación no encontrada');return;}
  
  // VALIDACIÓN 1: No permitir eliminar estimaciones cerradas
  if(e.estado==='cerrada'){
    toast('❌ No se pueden eliminar estimaciones cerradas. Reabre primero si es necesario.');
    return;
  }
  
  // VALIDACIÓN 2: Verificar si tiene cantidades capturadas
  const tieneCantidades=(e.desglose||[]).some(d=>d.ejecutado>0);
  
  // VALIDACIÓN 3: Construir mensaje personalizado
  let msg=`¿Eliminar Estimación ${String(e.num).padStart(2,'0')}?`;
  if(tieneCantidades){
    msg+=`\n\n⚠️ Tiene datos capturados.\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  estimaciones=estimaciones.filter(x=>x.id!==estId);
  if(activeEstId===estId) activeEstId=null;
  autoSave();
  renderEstimaciones();
  toast('✅ Estimación eliminada');
}

function deleteEst(){
  if(!activeEstId){toast('Sin estimación activa');return;}
  const e=getEst(activeEstId);
  if(!e){toast('Estimación no encontrada');return;}
  
  // VALIDACIÓN 1: No permitir eliminar estimaciones cerradas
  if(e.estado==='cerrada'){
    toast('❌ No se pueden eliminar estimaciones cerradas. Reabre primero si es necesario.');
    return;
  }
  
  // VALIDACIÓN 2: Verificar si tiene cantidades capturadas
  const tieneCantidades=(e.desglose||[]).some(d=>d.ejecutado>0);
  const totalEjecutado=(e.desglose||[]).reduce((a,d)=>a+(d.ejecutado||0),0);
  
  // VALIDACIÓN 3: Construir mensaje personalizado
  let msg=`¿Eliminar Estimación ${String(e.num).padStart(2,'0')}?`;
  if(tieneCantidades){
    msg+=`\n\n⚠️ Tiene ${(e.desglose||[]).length} concepto(s) con cantidad ejecutada.\n\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  const idToDelete=activeEstId;
  activeEstId=null;
  estimaciones=estimaciones.filter(x=>x.id!==idToDelete);
  autoSave();
  const mainView=document.getElementById('est-main');
  const detView =document.getElementById('viv-est-det');
  if(mainView) mainView.classList.add('active');
  if(detView)  detView.classList.remove('active');
  renderEstimaciones();
  toast('✅ Estimación eliminada');
}

// Eliminar estimación (desde tarjeta - solo borrador)
function deleteEstFromCard(estId){
  const est = estimaciones.find(e => e.id === estId);
  if(!est) return;
  
  if(est.estado !== 'borrador'){
    alert('❌ Solo se pueden eliminar estimaciones en estado Borrador');
    return;
  }
  
  if(confirm(`¿Eliminar Est.${est.num}?\n\nEsta acción no se puede deshacer.`)){
    estimaciones = estimaciones.filter(e => e.id !== estId);
    autoSave();
    renderEstimaciones();
    toast('✅ Estimación eliminada');
  }
}

// Autorizar estimación
function authorizeEst(estId){
  const est = estimaciones.find(e => e.id === estId);
  if(!est) return;
  
  if(est.estado !== 'borrador'){
    alert('❌ Solo se pueden autorizar estimaciones en estado Borrador');
    return;
  }
  
  if(confirm(`¿Autorizar Est.${est.num}?`)){
    est.estado = 'autorizado';
    autoSave();
    renderEstimaciones();
    toast(`✅ Est.${est.num} autorizada`);
  }
}

// Abrir modal para editar estimación
function openEditEstMo(estId){
  const est = estimaciones.find(e => e.id === estId);
  if(!est) return;
  
  if(est.estado !== 'borrador'){
    alert('❌ Solo se pueden editar estimaciones en estado Borrador');
    return;
  }
  
  // Llenar modal con datos actuales
  document.getElementById('ne-num').value = est.num;
  document.getElementById('ne-lote-sel').value = est.lote;
  onNeLoteChange(); // Actualizar contratos y plants selector
  document.getElementById('ne-contrato').value = est.contratoId || '';
  document.getElementById('ne-fi').value = est.fi || '';
  document.getElementById('ne-ff').value = est.ff || '';
  document.getElementById('ne-notas').value = est.notas || '';
  document.getElementById('ne-iva').value = est.iva || 'exento';
  document.getElementById('ne-planta').value = est.planta || 'completa';
  
  // Marcar modal como edición
  window.editingEstId = estId;
  
  // Cambiar título y botón
  const mo = document.getElementById('mo-estimacion');
  if(mo) mo.dataset.editing = estId;
  
  openMo('mo-estimacion');
}

// Guardar cambios de estimación (modificada createEst)
function saveEditEst(){
  if(!window.editingEstId) return;
  
  const estId = window.editingEstId;
  const est = estimaciones.find(e => e.id === estId);
  if(!est) return;
  
  const fi = document.getElementById('ne-fi').value;
  const ff = document.getElementById('ne-ff').value;
  const notas = document.getElementById('ne-notas').value.trim();
  const planta = document.getElementById('ne-planta')?.value || 'completa';
  
  // Actualizar
  est.fi = fi;
  est.ff = ff;
  est.notas = notas;
  est.planta = planta;
  
  window.editingEstId = null;
  closeMo('mo-estimacion');
  renderEstimaciones();
  autoSave();
  toast(`✅ Est.${est.num} actualizada`);
}

// ── FLUJO DE ESTADOS DE ESTIMACIÓN ────────────────────────────────────────
// borrador/progreso → (Presupuestos/Dir cierra) → cerrada
//   cerrada → (Dir autoriza) → autorizada
//   cerrada → (Dir reabre)   → progreso
//   autorizada → (Dir marca) → pagada
//   autorizada → (Dir reabre) → cerrada

function accionEstimacion(accion){
  const e=getEst(activeEstId); if(!e) return;
  switch(accion){
    case 'cerrar':
      if(!canCerrarEst()){ toast('⛔ Sin permiso para cerrar estimaciones'); return; }
      if(e.estado==='cerrada'||e.estado==='autorizada'||e.estado==='pagada'){ toast('Esta estimación ya está '+e.estado); return; }
      e.estado='cerrada';
      toast('✅ Estimación cerrada');
      break;
    case 'autorizar':
      if(!canAutorizarEst()){ toast('⛔ Solo Dirección puede autorizar estimaciones'); return; }
      if(e.estado!=='cerrada'){ toast('⚠️ La estimación debe estar cerrada antes de autorizar'); return; }
      e.estado='autorizada';
      toast('✅ Estimación autorizada — lista para pago');
      break;
    case 'pagar':
      if(!canPagarEst()){ toast('⛔ Solo Dirección puede marcar como pagada'); return; }
      if(e.estado!=='autorizada'){ toast('⚠️ La estimación debe estar autorizada primero'); return; }
      e.estado='pagada';
      toast('✅ Estimación marcada como pagada');
      break;
    case 'reabrir':
      if(!canReopenEst()){ toast('⛔ Solo Dirección puede reabrir estimaciones'); return; }
      if(e.estado==='borrador'||e.estado==='progreso'){ toast('La estimación ya está abierta'); return; }
      if(e.estado==='pagada'){ if(!confirm('⚠️ Reabrir una estimación pagada es una acción de auditoría. ¿Confirmas?')) return; }
      e.estado='progreso';
      toast('✅ Estimación reabierta');
      break;
    default: return;
  }
  autoSave(); estRenderDet(); renderAll();
}

// Alias para compatibilidad con onclick="toggleEstado()"
function toggleEstado(){
  const e=getEst(activeEstId); if(!e) return;
  if(e.estado==='borrador'||e.estado==='progreso') accionEstimacion('cerrar');
  else if(e.estado==='cerrada') accionEstimacion('reabrir');
}
function estBuildDetFp(){const sel=document.getElementById('det-fp');const cur=sel.value;sel.innerHTML='<option value="">Todos los paquetes</option>';PAQUETE_ORDER.forEach(([p,n])=>sel.innerHTML+=`<option value="${p}">${p} — ${n}</option>`);sel.value=cur;}
function detExpand(open){PAQUETE_ORDER.forEach(([p])=>detCol[p]=!open);estRenderDet();}
function estRenderDet(){
  const est=getEst(activeEstId);if(!est) return;
  const isClosed=est.estado==='cerrada';const st=estStats(est);
  document.getElementById('det-crumb').textContent=`RIVIERI · Vivienda · ${etapasViv.find(x=>x.id===est.etapa)?.nombre||'Etapa'} · Est.${est.num} · ${est.lote}`;
  document.getElementById('det-num').textContent=`Estimación ${String(est.num).padStart(2,'0')}`;
  document.getElementById('det-title').textContent=`${est.lote} — ${est.proto}`;
  document.getElementById('det-sub').textContent=est.contratista||est.notas||'Sin notas';
  const sl=est.estado==='cerrada'?'Cerrada':est.estado==='progreso'?'En progreso':'Borrador';
  const sc=est.estado==='cerrada'?'sbadge-c':est.estado==='progreso'?'sbadge-p':'sbadge-b';
  document.getElementById('det-badge').innerHTML=`<span class="sbadge ${sc}">${sl}</span>`;

  // ── Botones de acción según ROL + ESTADO ──────────────────────────────
  const btnEst = document.getElementById('det-btn-est');
  const actionsEl = document.getElementById('det-actions-extra');
  const canEdit = canEditEst(est);
  const isLocked = est.estado==='cerrada'||est.estado==='autorizada'||est.estado==='pagada';

  // Botón principal (Cerrar / Reabrir)
  if(btnEst){
    if(est.estado==='borrador'||est.estado==='progreso'){
      btnEst.textContent='Cerrar estimación';
      btnEst.className='btn btn-sm btn-ghost';
      btnEst.disabled=!canCerrarEst();
      btnEst.style.opacity=canCerrarEst()?'1':'.4';
      btnEst.title=canCerrarEst()?'Cerrar y enviar a revisión':'Sin permiso';
    } else if(est.estado==='cerrada'){
      btnEst.textContent='Reabrir';
      btnEst.className=`btn btn-sm ${canReopenEst()?'btn-ghost':'btn-ghost'}`;
      btnEst.disabled=!canReopenEst();
      btnEst.style.opacity=canReopenEst()?'1':'.4';
      btnEst.title=canReopenEst()?'Reabrir estimación (Dirección)':'Solo Dirección puede reabrir';
    } else {
      // autorizada o pagada
      btnEst.textContent='Reabrir';
      btnEst.className='btn btn-sm btn-ghost';
      btnEst.disabled=!canReopenEst();
      btnEst.style.opacity=canReopenEst()?'1':'.4';
    }
  }

  // Botones extra (Autorizar, Pagar) — solo para Dirección
  if(actionsEl){
    let extraHtml = '';
    if(est.estado==='cerrada' && canAutorizarEst()){
      extraHtml += `<button class="btn btn-sm" style="background:rgba(213,70,239,.15);color:#d546ef;border:1px solid rgba(213,70,239,.25)" onclick="accionEstimacion('autorizar')" title="Autorizar para pago">✓ Autorizar</button>`;
    }
    if(est.estado==='autorizada' && canPagarEst()){
      extraHtml += `<button class="btn btn-sm btn-success" onclick="accionEstimacion('pagar')" title="Marcar como pagada">💵 Marcar pagada</button>`;
    }
    actionsEl.innerHTML = extraHtml;
  }

  // Bloquear inputs si no puede editar
  const saveBtn = document.getElementById('det-save-btn');
  if(saveBtn){ saveBtn.disabled=!canEdit; saveBtn.style.opacity=canEdit?'1':'.4'; saveBtn.title=canEdit?'Guardar':'Sin permiso para editar'; }

  // Botón eliminar
  const delBtn=document.querySelector('[onclick="deleteEst()"]');
  if(delBtn){
    const puedeBorrar = (est.estado==='borrador'||est.estado==='progreso') || isAdmin();
    delBtn.disabled=!puedeBorrar;
    delBtn.style.opacity=puedeBorrar?'1':'.4';
    delBtn.title=puedeBorrar?'Eliminar estimación':'No se puede eliminar — cerrada/autorizada/pagada';
  }
  const ivaLabel=est.iva==='16'?'IVA 16%':est.iva==='exento'?'Exento IVA':'Sin IVA';
  const ivaClr=est.iva==='exento'?'var(--accent2)':'var(--text3)';
  document.getElementById('det-meta').innerHTML=`<span>Periodo: <strong>${est.fi||'—'} al ${est.ff||'—'}</strong></span><span>Prototipo: <strong><span class="proto-tag ${PROTO_CLASS[est.proto]||''}">${est.proto}</span></strong></span>${est.contratista?`<span>Contratista: <strong>${est.contratista}</strong></span>`:''}<span style="color:${ivaClr}"><strong>${ivaLabel}</strong></span><span>Pendientes: <strong style="color:var(--accent3)">${st.pending}</strong></span>`;
  const pf=document.getElementById('det-pfill');pf.style.width=st.avPct.toFixed(1)+'%';pf.style.background=pctColor(st.avPct);
  document.getElementById('det-ppct').textContent=fmtPct(st.avPct);
  document.getElementById('det-monto-cobrar').textContent=`Monto período: ${fmtP(st.montoCobrar)}`;
  const q=document.getElementById('det-q').value.toLowerCase();const fp=document.getElementById('det-fp').value;const sp=document.getElementById('det-pend').checked;
  // Usar catálogo específico del lote; filtrar por paquetes del contrato si existe
  const catBase=getCatalogoPara(est.lote, est.proto);
  const pqsContrato=est.paquetes&&est.paquetes.length?est.paquetes:null;
  const cat=catBase.filter(c=>{
    const mq=!q||(c.clave.toLowerCase().includes(q)||c.concepto.toLowerCase().includes(q));
    const mfp=!fp||c.paquete===fp;
    const mpc=!pqsContrato||pqsContrato.includes(c.paquete);
    const aa=estGetAcumAnt(est.id,c._id);const ej=estGetEjec(est,c._id);
    return mq&&mfp&&mpc&&(!sp||(aa+ej<c.cantidad));
  });
  const useG=!fp&&!q&&!sp;let html='',totalP=0,cntEj=0;
  if(useG){
    const pqOrd=(paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p)).filter(p=>cat.some(c=>c.paquete===p));
    pqOrd.forEach(pq=>{
      const pqRows=cat.filter(c=>c.paquete===pq);const isOpen=!detCol[pq];const c=COLORS[pq]||'#888';const nm=PAQUETE_ORDER.find(([x])=>x===pq)[1];
      let pqM=0;pqRows.forEach(r=>pqM+=estGetEjec(est,r._id)*r.precio);
      const pqAE=pqRows.reduce((a,r)=>a+estGetAcumAnt(est.id,r._id)+estGetEjec(est,r._id),0);
      const pqC=pqRows.reduce((a,r)=>a+r.cantidad,0);const pqPct=pct(pqAE,pqC);
      const pqConCaptura=pqRows.filter(r=>estGetEjec(est,r._id)>0).length;
      html+=`<tr class="gh"><td colspan="10"><div class="gh-inner" onclick="detToggle('${pq}')"><span class="gh-arr${isOpen?' open':''}">▶</span><span class="gh-key" style="color:${c}">${pq}</span><span class="gh-name">${nm}</span><div class="gh-right">${pqConCaptura>0?`<span style="font-size:8px;color:var(--accent3);font-family:var(--mono);margin-right:6px">${pqConCaptura} conc. capturados</span>`:''}<span class="gh-pct" style="color:${pctColor(pqPct)}">${fmtPct(pqPct)}</span><span class="gh-amt">${fmtP(pqM)}</span></div></div></td></tr>`;
      if(isOpen) pqRows.forEach(r=>{const {row,periodo}=detRow(r,est,isClosed);html+=row;totalP+=periodo;});
      else pqRows.forEach(r=>totalP+=estGetEjec(est,r._id)*r.precio);
    });
  } else cat.forEach(r=>{const {row,periodo}=detRow(r,est,isClosed);html+=row;totalP+=periodo;});
  cat.forEach(r=>{if(estGetEjec(est,r._id)>0)cntEj++;});
  document.getElementById('det-tbody').innerHTML=html||'<tr><td colspan="10" style="text-align:center;color:var(--text3);padding:18px">Sin resultados</td></tr>';
  document.getElementById('det-tf-total').textContent=fmtP(totalP);
  document.getElementById('det-tf-sub').textContent=`${cntEj} conceptos capturados`;
  // Actualizar tarjetas de paquete
  renderPqCards();
}
function detRow(c,est,isClosed){
  const aa=estGetAcumAnt(est.id,c._id);const ej=estGetEjec(est,c._id);const aT=aa+ej;
  const avP=pct(aT,c.cantidad);const periodo=ej*c.precio;const isOver=aT>c.cantidad;const bc=pctColor(avP);

  // Límite físico: cantidad ejecutada del CONCEPTO en programas[]
  const progLote=programas[est.lote];
  const cantEjecProg=progLote?.conceptos?.[c._id]?.cantidadEjecutada;
  // Cantidad física disponible = catálogo - cantidad ya ejecutada en programación
  const cantFisDisp = cantEjecProg!=null && cantEjecProg>0
    ? Math.max(0, cantEjecProg - aa)
    : null; // null = sin restricción (no hay avance físico registrado)
  const isOverFis = cantFisDisp!=null && ej>cantFisDisp+0.001;
  const maxAttr = cantFisDisp!=null ? `max="${cantFisDisp.toFixed(3)}"` : '';
  const fisLabel = cantFisDisp!=null
    ? `<span title="Máx. físico disponible" style="font-size:8px;color:${isOverFis?'var(--danger)':'var(--accent3)'};font-family:var(--mono);margin-left:3px">≤${fmt(cantFisDisp)}</span>`
    : '';

  const row=`<tr>
    <td class="td-clave">${c.clave}</td>
    <td style="color:var(--text);font-size:10px;max-width:160px">${c.concepto}</td>
    <td><span class="badge-u">${c.unidad}</span></td>
    <td class="td-r td-mono">${fmt(c.cantidad)}</td>
    <td class="td-r td-mono">${fmt(c.precio)}</td>
    <td class="td-r" style="color:var(--text3);font-family:var(--mono);font-size:10px">${aa>0?fmt(aa):'—'}</td>
    <td style="background:rgba(245,158,42,.04);white-space:nowrap;padding:4px 6px">
      <input type="number" min="0" step="0.01" ${maxAttr}
        class="qty-input${isOver||isOverFis?' over':''}"
        style="width:80px;font-family:var(--mono);font-size:10px;text-align:right;padding:3px 6px;background:var(--bg);border:1px solid ${ej>0?'var(--accent3)':'var(--border)'};border-radius:4px;color:${ej>0?'var(--accent3)':'var(--text2)'}"
        value="${ej>0?ej:''}" placeholder="—" ${isClosed?'disabled':''}
        onchange="setEjec('${est.id}',${c._id},this)"
        oninput="setEjec('${est.id}',${c._id},this)"/>
      ${fisLabel}
    </td>
    <td class="td-r${isOver?' td-red':''}" style="font-family:var(--mono);font-size:10px">${fmt(aT)}</td>
    <td class="td-r" style="color:${bc};font-family:var(--mono);font-size:10px">${fmtPct(avP)}<div class="pct-bar-wrap"><div class="pct-bar" style="width:${Math.min(100,avP).toFixed(1)}%;background:${bc}"></div></div></td>
    <td style="background:rgba(45,212,160,.04);text-align:right;font-family:var(--mono);font-size:10px;color:${periodo>0?'var(--accent2)':'var(--text3)'};font-weight:${periodo>0?'600':'400'}">${periodo>0?fmtP(periodo):'—'}</td>
  </tr>`;
  return {row,periodo};
}
function detToggle(pq){detCol[pq]=!detCol[pq];estRenderDet();}
function setEjec(estId,cid,input){
  const est=getEst(estId);if(!est) return;
  if(!canEditEst(est)){ input.value=''; toast('⛔ Sin permiso para editar esta estimación'); return; }
  const val=Math.max(0,parseFloat(input.value)||0);const c=getCatalogo().find(x=>x._id===cid);
  const aa=estGetAcumAnt(estId,cid);
  // Límite por cantidad ejecutada en programación del CONCEPTO
  const estObj=getEst(estId);
  const progConc=programas[estObj?.lote]?.conceptos?.[cid];
  const cantEjecProg=progConc?.cantidadEjecutada;
  const cantFisDisp=cantEjecProg!=null&&cantEjecProg>0 ? Math.max(0,cantEjecProg-aa) : null;
  const overContrato=aa+val>c?.cantidad;
  const overFis=cantFisDisp!=null&&val>cantFisDisp+0.001;
  input.classList.toggle('over', overContrato||overFis);
  if(overFis&&!overContrato){
    input.style.borderColor='var(--accent3)';
    input.title=`Límite físico: ${cantFisDisp?.toFixed(2)}`;
  } else {
    input.style.borderColor='';input.title='';
  }
  let it=est.items.find(x=>x.cid===cid);if(it)it.cantEjec=val;else est.items.push({cid,cantEjec:val});
  if(est.estado==='borrador'&&val>0)est.estado='progreso';
  const st=estStats(est);
  const pf=document.getElementById('det-pfill');
  if(pf){pf.style.width=st.avPct.toFixed(1)+'%';pf.style.background=pctColor(st.avPct);document.getElementById('det-ppct').textContent=fmtPct(st.avPct);document.getElementById('det-monto-cobrar').textContent=`Monto período: ${fmtP(st.montoCobrar)}`;}
  const cells=input.closest('tr')?.cells;
  if(cells){
    const aT=aa+val;cells[7].textContent=fmt(aT);cells[7].style.color=aT>c.cantidad?'var(--danger)':'';
    const pv=pct(aT,c.cantidad);const bc=pctColor(pv);
    cells[8].style.color=bc;cells[8].innerHTML=fmtPct(pv)+`<div class="pct-bar-wrap"><div class="pct-bar" style="width:${Math.min(100,pv).toFixed(1)}%;background:${bc}"></div></div>`;
    cells[9].textContent=val>0?fmtP(val*c.precio):'—';cells[9].style.color=val>0?'var(--accent2)':'';
  }
  let tot=0;est.items.forEach(it=>{const cc=getCatalogo().find(x=>x._id===it.cid);if(cc)tot+=it.cantEjec*cc.precio;});
  document.getElementById('det-tf-total').textContent=fmtP(tot);
  renderAll();
}

// ── CATÁLOGO ──────────────────────────────────────────────────────────────────
function vivCatSelProto(id){catActiveProto=id;document.getElementById('cat-fp').value='';document.getElementById('cat-q').value='';vivCatBuildFilters();vivCatRender();updateSB('catalogo');}
function vivCatBuildFilters(){
  const rows=getCatActive();const pqs=[...new Set(rows.map(r=>r.paquete))];
  const pqOrd=(paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p)).filter(p=>pqs.includes(p));
  const fp=document.getElementById('cat-fp');const cur=fp.value;
  fp.innerHTML='<option value="">Todos los paquetes</option>';
  pqOrd.forEach(p=>{const nm=PAQUETE_ORDER.find(([x])=>x===p)[1];fp.innerHTML+=`<option value="${p}">${p} — ${nm}</option>`;});
  fp.value=cur;
  const fu=document.getElementById('cat-fu');const curu=fu.value;
  const units=[...new Set(rows.map(r=>r.unidad))].sort();
  fu.innerHTML='<option value="">Todas las unidades</option>';units.forEach(u=>fu.innerHTML+=`<option value="${u}">${u}</option>`);fu.value=curu;
  const bar=document.getElementById('cat-proto-bar');
  if(catalogos.length<=1){bar.innerHTML='';return;}
  const catColors={'POSITANO':'#4f8fff','SORRENTO':'#2dd4a0','RAVELLO':'#f59e2a'};
  let h=`<div class="proto-tab${catActiveProto==='__all__'?' active':''}" onclick="vivCatSelProto('__all__')" style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:12px;border:1px solid var(--border);background:var(--bg3);font-size:10px;color:var(--text2)">Todos (${catalogos.length})</div>`;
  catalogos.forEach(c=>{
    const col=catColors[c.proto]||'#888';
    h+=`<div class="proto-tab${catActiveProto===c.id?' active':''}" onclick="vivCatSelProto('${c.id}')" style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:12px;border:1px solid var(--border);background:var(--bg3);font-size:10px;color:var(--text2)"><div style="width:5px;height:5px;border-radius:50%;background:${col}"></div>${c.nombre}</div>`;
  });
  bar.innerHTML=h;
}
function vivCatGetFiltered(){
  const q=document.getElementById('cat-q').value.toLowerCase();
  const fp=document.getElementById('cat-fp').value;const fu=document.getElementById('cat-fu').value;
  return getCatActive().filter(r=>{
    const mq=!q||(r.clave.toLowerCase().includes(q)||r.concepto.toLowerCase().includes(q)||r.paquete.toLowerCase().includes(q));
    return mq&&(!fp||r.paquete===fp)&&(!fu||r.unidad===fu);
  }).map(r=>{return{...r,importe:r.cantidad*r.precio}});
}
function vivCatRender(){
  vivCatBuildFilters();
  const rows=vivCatGetFiltered();const fp=document.getElementById('cat-fp').value;const q=document.getElementById('cat-q').value;
  const showPC=catActiveProto==='__all__'&&catalogos.length>1;
  document.getElementById('cat-th-proto').style.display=showPC?'':'none';
  const allRows=getCatActive().map(r=>{return{...r,importe:r.cantidad*r.precio}});
  const tot=allRows.reduce((a,r)=>a+r.importe,0);
  document.getElementById('ck1').textContent=allRows.length;
  document.getElementById('ck1s').textContent=catActiveProto==='__all__'?'todos los catálogos':'este catálogo';
  document.getElementById('ck2').textContent=[...new Set(allRows.map(r=>r.paquete))].length;
  document.getElementById('ck3').textContent=fmtP(tot);
  document.getElementById('ck3s').textContent=catActiveProto==='__all__'?'importe total':'por unidad';
  document.getElementById('ck4').textContent=catalogos.length;
  document.getElementById('cat-sub').textContent=catalogos.length
    ? catalogos.map(c=>`${c.nombre} (${c.data.length} conc. · ${c.lotesAsignados.length} lotes)`).join('  ·  ')
    : 'Sin catálogos cargados';
  document.getElementById('cat-rc').textContent=rows.length+' resultados';
  const tbody=document.getElementById('cat-tbody');
  if(!rows.length){tbody.innerHTML='<tr><td colspan="8"><div class="empty" style="padding:22px">Sin resultados</div></td></tr>';document.getElementById('cat-tf-total').textContent='—';return;}
  const useG=!fp&&!q;let html='';
  if(useG){
    if(showPC){
      catalogos.forEach(proto=>{
        const pRows=rows.filter(r=>proto.data.some(d=>d._id===r._id));if(!pRows.length) return;
        const pqOrd=(paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p)).filter(p=>pRows.some(r=>r.paquete===p));
        pqOrd.forEach(pq=>{
          const pqRows=pRows.filter(r=>r.paquete===pq);if(!pqRows.length) return;
          const key=proto.id+'_'+pq;const isOpen=!catCol[key];const gt=pqRows.reduce((a,r)=>a+r.importe,0);const c=COLORS[pq]||'#888';const nm=pqRows[0].paqueteNombre;
          html+=`<tr class="gh"><td colspan="8"><div class="gh-inner" onclick="vivCatToggle('${key}')"><span class="gh-arr${isOpen?' open':''}">▶</span><span class="gh-key" style="color:${proto.color}">${proto.nombre}</span><span style="color:var(--text3);margin:0 2px;font-size:9px">·</span><span class="gh-key" style="color:${c}">${pq}</span><span class="gh-name">${nm}</span><div class="gh-right"><span class="gh-cnt">${pqRows.length}</span><span class="gh-amt">${fmtP(gt)}</span></div></div></td></tr>`;
          if(isOpen) pqRows.forEach(r=>html+=vivCatRow(r,showPC,proto));
        });
      });
    } else {
      const proto=prototipos.find(x=>x.id===catActiveProto)||null;
      const pqOrd=(paqueteOrdenCSV.length > 0 ? paqueteOrdenCSV : PAQUETE_ORDER.map(([p])=>p)).filter(p=>rows.some(r=>r.paquete===p));
      pqOrd.forEach(pq=>{
        const pqRows=rows.filter(r=>r.paquete===pq);if(!pqRows.length) return;
        const pid=proto?proto.id:pqRows[0]._pid;const key=pid+'_'+pq;const isOpen=!catCol[key];
        const gt=pqRows.reduce((a,r)=>a+r.importe,0);const c=COLORS[pq]||'#888';const nm=pqRows[0].paqueteNombre;
        html+=`<tr class="gh"><td colspan="8"><div class="gh-inner" onclick="vivCatToggle('${key}')"><span class="gh-arr${isOpen?' open':''}">▶</span><span class="gh-key" style="color:${c}">${pq}</span><span class="gh-name">${nm}</span><div class="gh-right"><span class="gh-cnt">${pqRows.length} conc.</span><span class="gh-amt">${fmtP(gt)}</span></div></div></td></tr>`;
        if(isOpen) pqRows.forEach(r=>html+=vivCatRow(r,false,null));
      });
    }
  } else rows.forEach(r=>html+=vivCatRow(r,showPC,null));
  tbody.innerHTML=html;
  document.getElementById('cat-tf-lbl').textContent=fp?'Total '+fp:(q?'Total filtrado':'Total catálogo');
  document.getElementById('cat-tf-total').textContent=fmtP(rows.reduce((a,r)=>a+r.importe,0));
  document.getElementById('cat-tf-sub').textContent=rows.length+' conceptos';
}
function vivCatRow(r,showPC,cat){
  const c=COLORS[r.paquete]||'#888';
  const catObj=cat||catalogos.find(x=>x.data.some(d=>d._id===r._id));
  const pc=showPC?`<td style="font-size:9px;color:var(--text3)">${catObj?catObj.nombre.slice(0,16):'—'}</td>`:'<td style="display:none"></td>';
  return `<tr><td class="td-clave">${r.clave}</td><td style="color:var(--text);font-size:10px;max-width:200px">${r.concepto}</td>${pc}<td><span class="badge-u">${r.unidad}</span></td><td class="td-r td-mono">${fmt(r.cantidad)}</td><td class="td-r td-mono">${fmt(r.precio)}</td><td class="td-imp">${fmtP(r.importe)}</td><td><button class="edit-btn" onclick="vivCatEditMo(${r._id})">✎</button></td></tr>`;
}
function vivCatToggle(key){catCol[key]=!catCol[key];vivCatRender();}
function vivCatExpand(open){catalogos.forEach(c=>PAQUETE_ORDER.forEach(([pq])=>catCol[c.id+'_'+pq]=!open));vivCatRender();}
function vivCatExport(){
  const rows=vivCatGetFiltered();let csv='Prototipo,Clave,Paquete,Concepto,Unidad,Cantidad,PU,Importe\n';
  rows.forEach(r=>{const p=prototipos.find(x=>x.id===r._pid);csv+=`${p?p.nombre:''},"${r.clave}","${r.paquete}","${r.concepto}","${r.unidad}",${r.cantidad},${r.precio},${r.importe.toFixed(2)}\n`;});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='catalogo_rivieri.csv';a.click();
}
function vivOpenCatMo(){editingCatId=null;editingCatPid=null;document.getElementById('mc-title').textContent='Nuevo concepto';document.getElementById('mc-del').style.display='none';['mc-clave','mc-desc','mc-unidad','mc-cant','mc-precio','mc-imp'].forEach(id=>document.getElementById(id).value='');openMo('mo-concepto');}
function vivCatEditMo(cid){
  let found=null,fp=null;for(const p of prototipos){const r=p.data.find(x=>x._id===cid);if(r){found=r;fp=p;break;}}if(!found) return;
  editingCatId=cid;editingCatPid=fp.id;document.getElementById('mc-title').textContent='Editar concepto';document.getElementById('mc-del').style.display='inline-flex';
  document.getElementById('mc-clave').value=found.clave;document.getElementById('mc-paquete').value=found.paquete;document.getElementById('mc-desc').value=found.concepto;document.getElementById('mc-unidad').value=found.unidad;document.getElementById('mc-cant').value=found.cantidad;document.getElementById('mc-precio').value=found.precio;updMcImp();openMo('mo-concepto');
}
function updMcImp(){const c=parseFloat(document.getElementById('mc-cant').value)||0;const p=parseFloat(document.getElementById('mc-precio').value)||0;document.getElementById('mc-imp').value=fmtP(c*p);}
document.getElementById('mc-cant').addEventListener('input',updMcImp);document.getElementById('mc-precio').addEventListener('input',updMcImp);
function vivCatSave(){
  const clave=document.getElementById('mc-clave').value.trim();const paquete=document.getElementById('mc-paquete').value;const concepto=document.getElementById('mc-desc').value.trim();const unidad=document.getElementById('mc-unidad').value.trim();const cantidad=parseFloat(document.getElementById('mc-cant').value)||0;const precio=parseFloat(document.getElementById('mc-precio').value)||0;
  if(!clave||!concepto||!unidad){alert('Completa los campos.');return;}
  const paqueteNombre=PAQUETE_ORDER.find(([p])=>p===paquete)?.[1]||paquete;
  const targetPid=editingCatPid||(catActiveProto!=='__all__'?catActiveProto:prototipos[0]?.id);
  const proto=prototipos.find(p=>p.id===targetPid);if(!proto){alert('Selecciona prototipo.');return;}
  if(editingCatId){const i=proto.data.findIndex(r=>r._id===editingCatId);if(i>=0)proto.data[i]={...proto.data[i],clave,paquete,paqueteNombre,concepto,unidad,cantidad,precio};}
  else{proto.data.push({_id:ncId++,_pid:proto.id,id:proto.data.length+1,clave,paquete,paqueteNombre,concepto,unidad,cantidad,precio});catCol[proto.id+'_'+paquete]=false;}
  vivCatRender();closeMo('mo-concepto');toast('Concepto guardado');
}
function vivCatDel(){
  if(!editingCatId)return;if(!confirm('¿Eliminar?'))return;
  const proto=prototipos.find(p=>p.id===editingCatPid);if(proto)proto.data=proto.data.filter(r=>r._id!==editingCatId);vivCatRender();closeMo('mo-concepto');toast('Eliminado');
}
// ── CATÁLOGO — carga con asignación de lotes ─────────────────────────────────
let cuPendingData = null;

function vivOpenCatUpload(){
  cuPendingData = null;
  document.getElementById('cu-nombre').value='';
  document.getElementById('cu-proto').value='POSITANO';
  document.getElementById('cu-label').textContent='Arrastra el CSV o haz clic';
  document.getElementById('cu-preview').style.display='none';
  document.getElementById('cu-confirm').disabled=true;
  document.getElementById('cu-confirm').style.opacity='.5';
  document.getElementById('cu-file').value='';
  buildCuLotes();
  openMo('mo-cat-upload');
}

function buildCuLotes(){
  const wrap=document.getElementById('cu-lotes-inner');
  if(!lotes.length){
    wrap.innerHTML='<div style="font-size:10px;color:var(--text3);padding:4px">Sin lotes cargados</div>';
    return;
  }
  // Filtrar lotes por prototipo seleccionado
  const proto=document.getElementById('cu-proto').value;
  const filtered=lotes.filter(l=>{
    if(proto==='POSITANO') return l.proto==='POSITANO';
    return l.proto===proto;
  });
  wrap.innerHTML=filtered.map(l=>`
    <label class="lote-check-item" id="lcil-${l.clave}">
      <input type="checkbox" value="${l.clave}"
        onchange="updateCuCount();document.getElementById('lcil-${l.clave}').classList.toggle('checked',this.checked)"/>
      ${l.clave}
    </label>`).join('');
  updateCuCount();
}
document.getElementById?.('cu-proto')?.addEventListener('change', buildCuLotes);

function updateCuCount(){
  const count=document.querySelectorAll('#cu-lotes-inner input:checked').length;
  document.getElementById('cu-sel-count').textContent=count+' lote'+(count!==1?'s':'')+' seleccionado'+(count!==1?'s':'');
}

function cuSelectAll(){
  document.querySelectorAll('#cu-lotes-inner input').forEach(i=>{
    i.checked=true;
    document.getElementById('lcil-'+i.value)?.classList.add('checked');
  });
  updateCuCount();
}
function cuSelectNone(){
  document.querySelectorAll('#cu-lotes-inner input').forEach(i=>{
    i.checked=false;
    document.getElementById('lcil-'+i.value)?.classList.remove('checked');
  });
  updateCuCount();
}

function vivHandleCuFile(file){
  if(!file)return;
  document.getElementById('cu-label').textContent='📄 '+file.name;
  const r=new FileReader();
  r.onload=e=>vivParseCuCSV(e.target.result);
  r.readAsText(file,'UTF-8');
}

const cuZone=document.getElementById('cu-zone');
if(cuZone){
  cuZone.addEventListener('dragover',e=>{e.preventDefault();cuZone.classList.add('over');});
  cuZone.addEventListener('dragleave',()=>cuZone.classList.remove('over'));
  cuZone.addEventListener('drop',e=>{e.preventDefault();cuZone.classList.remove('over');if(e.dataTransfer.files[0])vivHandleCuFile(e.dataTransfer.files[0]);});
}

function vivParseCuCSV(text){
  if(text.charCodeAt(0)===0xFEFF)text=text.slice(1);
  const lines=text.split(/\r?\n/).filter(l=>l.trim());
  if(!lines.length){vivShowCuErr('Archivo vacío');return;}
  const headers=lines[0].split(',').map(h=>h.trim());
  const req=['ClavePaquete','ClaveConcepto','Concepto','Cantidad','Unidad','PrecioUnitario'];
  const miss=req.filter(h=>!headers.includes(h));
  if(miss.length){vivShowCuErr('Faltan columnas: '+miss.join(', '));return;}
  const idx={};headers.forEach((h,i)=>idx[h]=i);
  const rows=[];
  for(let i=1;i<lines.length;i++){
    const cols=splitCSV(lines[i]);if(cols.length<headers.length)continue;
    const pq=cols[idx['ClavePaquete']].trim();
    const pqNm=idx['Paquete']!==undefined?cols[idx['Paquete']].trim():(PAQUETE_ORDER.find(([p])=>p===pq)?.[1]||pq);
    rows.push({
      _id:ncId++,clave:cols[idx['ClaveConcepto']].trim(),
      paquete:pq,paqueteNombre:pqNm,
      concepto:cols[idx['Concepto']].trim(),
      unidad:cols[idx['Unidad']].trim(),
      cantidad:parseFloat(cols[idx['Cantidad']])||0,
      precio:parseFloat(cols[idx['PrecioUnitario']])||0
    });
  }
  if(!rows.length){vivShowCuErr('Sin filas válidas');return;}
  cuPendingData=rows;
  const prev=document.getElementById('cu-preview');
  prev.style.display='block';
  const total=rows.reduce((a,r)=>a+r.cantidad*r.precio,0);
  const pqs=[...new Set(rows.map(r=>r.paquete))];
  prev.innerHTML=`✓ ${rows.length} conceptos · ${pqs.length} paquetes · <strong style="color:var(--accent2)">${fmtP(total)}</strong> por unidad`;
  document.getElementById('cu-confirm').disabled=false;
  document.getElementById('cu-confirm').style.opacity='1';
}

function vivShowCuErr(msg){
  const p=document.getElementById('cu-preview');
  p.style.display='block';p.textContent='⚠ '+msg;
  document.getElementById('cu-confirm').disabled=true;
  document.getElementById('cu-confirm').style.opacity='.5';
}

function vivConfirmCatUpload(){
  if(!cuPendingData){return;}
  const nombre=document.getElementById('cu-nombre').value.trim();
  const proto=document.getElementById('cu-proto').value;
  const lotesAsignados=[...document.querySelectorAll('#cu-lotes-inner input:checked')].map(i=>i.value);
  if(!nombre){alert('Ingresa un nombre para el catálogo.');return;}
  const id='CAT'+(npId++);
  catalogos.push({id,nombre,proto,lotesAsignados,data:cuPendingData});
  // Actualizar col keys
  PAQUETE_ORDER.forEach(([p])=>{catCol[id+'_'+p]=false;});
  closeMo('mo-cat-upload');
  renderAll();
  autoSave();
    toast(`Catálogo "${nombre}" cargado — ${lotesAsignados.length} lotes asignados`);
}


function openUpMo(){pendingParsed=null;document.getElementById('ul-lote').value='';document.getElementById('ul-proto').value='';document.getElementById('up-label').textContent='Arrastra el CSV o haz clic';document.getElementById('up-preview').style.display='none';document.getElementById('up-confirm').disabled=true;document.getElementById('up-confirm').style.opacity='.5';document.getElementById('up-file').value='';openMo('mo-upload');}
const upZ=document.getElementById('up-zone');
upZ.addEventListener('dragover',e=>{e.preventDefault();upZ.classList.add('over');});upZ.addEventListener('dragleave',()=>upZ.classList.remove('over'));
upZ.addEventListener('drop',e=>{e.preventDefault();upZ.classList.remove('over');if(e.dataTransfer.files[0])handleUpFile(e.dataTransfer.files[0]);});
function handleUpFile(file){if(!file)return;document.getElementById('up-label').textContent='📄 '+file.name;const r=new FileReader();r.onload=e=>parseCSV(e.target.result);r.readAsText(file,'UTF-8');}
function parseCSV(text){
  if(text.charCodeAt(0)===0xFEFF)text=text.slice(1);
  const lines=text.split(/\r?\n/).filter(l=>l.trim());if(!lines.length){showUpErr('Vacío');return;}
  const headers=lines[0].split(',').map(h=>h.trim());const req=['ClavePaquete','Paquete','ClaveConcepto','Concepto','Cantidad','Unidad','PrecioUnitario'];
  const miss=req.filter(h=>!headers.includes(h));if(miss.length){showUpErr('Faltan: '+miss.join(', '));return;}
  const idx={};headers.forEach((h,i)=>idx[h]=i);const rows=[];
  for(let i=1;i<lines.length;i++){
    const cols=splitCSV(lines[i]);if(cols.length<headers.length)continue;
    const pq=cols[idx['ClavePaquete']].trim();let concepto=cols[idx['Concepto']].trim();
    for(const pfx of [pq+' ','LIml '])if(concepto.startsWith(pfx)){concepto=concepto.slice(pfx.length);break;}
    rows.push({id:i,clave:cols[idx['ClaveConcepto']].trim(),paquete:pq,paqueteNombre:cols[idx['Paquete']].trim(),concepto,unidad:cols[idx['Unidad']].trim(),cantidad:parseFloat(cols[idx['Cantidad']])||0,precio:parseFloat(cols[idx['PrecioUnitario']])||0});
  }
  if(!rows.length){showUpErr('Sin filas válidas');return;}
  pendingParsed=rows;const prev=document.getElementById('up-preview');prev.style.display='block';
  prev.textContent=`✓ ${rows.length} conceptos · ${[...new Set(rows.map(r=>r.paquete))].length} paquetes · ${fmtP(rows.reduce((a,r)=>a+r.cantidad*r.precio,0))}`;
  document.getElementById('up-confirm').disabled=false;document.getElementById('up-confirm').style.opacity='1';
}
function showUpErr(msg){const p=document.getElementById('up-preview');p.style.display='block';p.textContent='⚠ '+msg;document.getElementById('up-confirm').disabled=true;document.getElementById('up-confirm').style.opacity='.5';}
function splitCSV(line){const res=[];let cur='',inQ=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"')inQ=!inQ;else if(c===','&&!inQ){res.push(cur);cur='';}else cur+=c;}res.push(cur);return res;}
function confirmUpload(){
  if(!pendingParsed)return;const lote=document.getElementById('ul-lote').value.trim();const nombre=document.getElementById('ul-proto').value.trim();
  if(!lote||!nombre){alert('Ingresa identificador y nombre.');return;}
  const color=PROTO_COLORS[nombre]||'#818cf8';const id='P'+(npId++);
  const data=pendingParsed.map((r,i)=>({_id:ncId++,_pid:id,id:r.id||i+1,...r}));
  prototipos.push({id,lote,nombre,color,data});PAQUETE_ORDER.forEach(([p])=>catCol[id+'_'+p]=false);
  catActiveProto='__all__';vivCatRender();closeMo('mo-upload');toast(`Prototipo "${nombre}" cargado`);
}
function openLoteMoEtapa(etapaId){ openLoteMo(etapaId); }
function addLote(){
  const clave=document.getElementById('nl-clave').value.trim();const proto=document.getElementById('nl-proto').value;const etapa=document.getElementById('nl-etapa').value;
  const fi=document.getElementById('nl-fi').value;const ff=document.getElementById('nl-ff').value;
  if(!clave){alert('Ingresa la clave del lote.');return;}
  lotes.push({id:'LOT'+(nlId++),clave,proto,etapa,fi,ff});
  closeMo('mo-lote');renderAll();if(etapa===activeEtapaId)renderVivEtapa(etapa);
  autoSave();
  toast('Lote '+clave+' agregado');
}

// ── PROGRAMACIÓN ──────────────────────────────────────────────────────────────
// programas[loteBase] = {fechaInicio:'YYYY-MM-DD', paquetes:{PRE:{fi,ff,sems}, CIM:{fi,ff,sems},...}}
let programas = {};
let progEtapaFiltro = 'E2';
let progLoteActivo  = null;

function filterProgEtapa(btn, etapaId){
  progEtapaFiltro = etapaId;
  document.querySelectorAll('.etapa-filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderProgramacion();
}

function goProgLista(){
  progLoteActivo = null;
  document.getElementById('prog-lista').classList.add('active');
  document.getElementById('prog-lote-det').classList.remove('active');
  renderProgramacion();
}

function openProgLote(clave){
  progLoteActivo = clave;
  document.getElementById('prog-lista').classList.remove('active');
  document.getElementById('prog-lote-det').classList.add('active');
  renderProgDetalle(clave);
}


// ── AVANCE PROGRAMADO A HOY ────────────────────────────────────────────────────
function calcAvanceProgramado(lote, catData){
  const prog = programas[lote];
  if(!prog || !Object.keys(prog.paquetes||{}).length) return null;
  const hoy = new Date(); hoy.setHours(0,0,0,0);
  const pqsData = PAQUETE_ORDER.map(([pq])=>pq).filter(pq=>{
    const p=prog.paquetes[pq]; return p&&p.fi&&p.ff;
  });
  if(!pqsData.length) return null;
  let totalPres=0, progPonderado=0;
  pqsData.forEach(pq=>{
    const p=prog.paquetes[pq];
    const pres=catData.filter(c=>c.paquete===pq).reduce((a,c)=>a+c.cantidad*c.precio,0);
    if(!pres) return;
    const fi=new Date(p.fi); fi.setHours(0,0,0,0);
    const ff=new Date(p.ff); ff.setHours(0,0,0,0);
    let avProg=0;
    if(hoy<fi) avProg=0;
    else if(hoy>=ff) avProg=100;
    else {
      const durTotal=ff-fi;
      const transcurrido=hoy-fi;
      avProg=Math.min(100, (transcurrido/durTotal)*100);
    }
    totalPres+=pres;
    progPonderado+=avProg*(pres/1); // peso absoluto, normalizar después
  });
  if(!totalPres) return null;
  return progPonderado/totalPres; // promedio ponderado por presupuesto
}

function calcAvanceFisicoLote(lote, catData){
  const prog=programas[lote];
  if(!prog||!catData.length) return 0;
  // Promedio ponderado por importe de cada concepto
  let totalPres=0, fisPonderado=0;
  catData.forEach(c=>{
    const pres=c.cantidad*c.precio;
    const cantEjec=prog.conceptos?.[c._id]?.cantidadEjecutada||0;
    const afPct=(cantEjec/c.cantidad)*100;
    totalPres+=pres;
    fisPonderado+=afPct*pres;
  });
  return totalPres>0 ? fisPonderado/totalPres : 0;
}

function semasTranscurridas(lote){
  const prog = programas[lote];
  if(!prog||!prog.fechaInicio) return null;
  const fi=new Date(prog.fechaInicio); fi.setHours(0,0,0,0);
  const hoy=new Date(); hoy.setHours(0,0,0,0);
  if(hoy<fi) return 0;
  return Math.floor((hoy-fi)/(7*864e5))+1;
}

function semasTotal(lote){
  const prog=programas[lote];
  if(!prog||!Object.keys(prog.paquetes||{}).length) return null;
  const fis=[],ffs=[];
  Object.values(prog.paquetes).forEach(p=>{if(p.fi)fis.push(p.fi);if(p.ff)ffs.push(p.ff);});
  if(!fis.length||!ffs.length) return null;
  const fi=new Date(fis.sort()[0]);
  const ff=new Date(ffs.sort().reverse()[0]);
  return Math.ceil((ff-fi)/(7*864e5));
}

function renderProgramacion(){
  const lots = lotes.filter(l=>l.etapa===progEtapaFiltro);
  const progCount  = lots.filter(l=>Object.keys(programas[l.clave]?.paquetes||{}).length>0).length;
  const pqCalend   = lots.reduce((a,l)=>{
    const p=programas[l.clave];
    return a+(p?Object.keys(p.paquetes||{}).length:0);
  },0);

  document.getElementById('prog-k1').textContent  = progCount;
  document.getElementById('prog-k1s').textContent = `de ${lots.length} lotes`;

  // Avance programado y físico promedio de la etapa
  const lotsConProg = lots.filter(l=>Object.keys(programas[l.clave]?.paquetes||{}).length>0);
  let sumProg=0, sumFis=0, cntProg=0, cntFis=0;
  lotsConProg.forEach(l=>{
    const catData=getCatalogoPara(l.clave,l.proto);
    const avP=calcAvanceProgramado(l.clave,catData);
    const avF=calcAvanceFisicoLote(l.clave,catData);
    if(avP!=null){sumProg+=avP;cntProg++;}
    if(avF>0){sumFis+=avF;cntFis++;}
  });
  const avgProg=cntProg>0?sumProg/cntProg:null;
  const avgFis=cntFis>0?sumFis/cntFis:0;
  const k2El=document.getElementById('prog-k2');
  const k2bar=document.getElementById('prog-k2bar');
  if(avgProg!=null){
    k2El.textContent=avgProg.toFixed(1)+'%';
    k2bar.style.width=avgProg.toFixed(1)+'%';
  } else { k2El.textContent='—'; }
  document.getElementById('prog-k3').textContent=avgFis>0?avgFis.toFixed(1)+'%':'—';
  const k3bar=document.getElementById('prog-k3bar');
  if(k3bar) k3bar.style.width=avgFis.toFixed(1)+'%';
  document.getElementById('prog-k3s').textContent=avgFis>0&&avgProg!=null?
    (avgFis>=avgProg-1?'▲ En tiempo':'▼ Con retraso'):'sin registro';

  // Duración total
  let minFi=null, maxFf=null;
  lots.forEach(l=>{
    const p=programas[l.clave];
    if(!p) return;
    Object.values(p.paquetes||{}).forEach(pq=>{
      if(pq.fi&&(!minFi||pq.fi<minFi)) minFi=pq.fi;
      if(pq.ff&&(!maxFf||pq.ff>maxFf)) maxFf=pq.ff;
    });
  });
  if(minFi&&maxFf){
    const sems = Math.ceil((new Date(maxFf)-new Date(minFi))/(7*864e5));
    document.getElementById('prog-k4').textContent = sems+' sem.';
  } else document.getElementById('prog-k4').textContent = '—';

  // Tabla de lotes con avance programado vs físico
  let tbody='';
  lots.forEach(l=>{
    const prog=programas[l.clave];
    const catData=getCatalogoPara(l.clave,l.proto);
    // Fecha inicio y semanas
    const lFi=prog?.fechaInicio||'—';
    const semsT=semasTotal(l.clave);
    const semsE=semasTranscurridas(l.clave);
    const durStr=semsT?semsT+'s':'—';
    const semsEStr=semsE!=null?(semsE===0?'Sin iniciar':semsE+'s'):'—';
    // Avance programado hoy (ponderado por presupuesto)
    const avProg=calcAvanceProgramado(l.clave,catData);
    // Avance físico real (ponderado por presupuesto)
    const avFis=calcAvanceFisicoLote(l.clave,catData);
    // Desviación: físico - programado (positivo = adelante, negativo = atrás)
    const desv=(avProg!=null&&avFis>0)?(avFis-avProg):null;
    const desvClr=desv==null?'var(--text3)':desv>2?'var(--accent2)':desv>=-2?'var(--accent3)':'var(--danger)';
    const desvStr=desv==null?'—':(desv>=0?'+':'')+desv.toFixed(1)+'%';
    const hasData=prog&&lFi!=='—';
    tbody+=`<tr>
      <td class="td-clave">${l.clave}</td>
      <td><span class="proto-tag ${PROTO_CLASS[l.proto]||''}">${l.proto}</span></td>
      <td style="font-family:var(--mono);font-size:10px;color:${hasData?'var(--text2)':'var(--text3)'}">
        ${lFi!=='—'?lFi:'<span style="opacity:.4">Sin programa</span>'}
      </td>
      <td class="td-r" style="font-family:var(--mono);font-size:11px;color:${semsE>0?'var(--accent)':'var(--text3)'}">
        ${semsEStr}
      </td>
      <td class="td-r" style="font-family:var(--mono);font-size:11px;color:${semsT?'var(--text2)':'var(--text3)'}">
        ${durStr}
      </td>
      <td style="background:rgba(79,143,255,.04);padding:6px 10px">
        ${avProg!=null?`
          <div style="display:flex;align-items:center;gap:6px">
            <div style="flex:1;height:4px;background:var(--bg3);border-radius:2px">
              <div style="height:4px;border-radius:2px;width:${Math.min(100,avProg).toFixed(1)}%;background:var(--accent);transition:width .4s"></div>
            </div>
            <span style="font-family:var(--mono);font-size:10px;color:var(--accent);min-width:36px;text-align:right">${avProg.toFixed(1)}%</span>
          </div>`
        :'<span style="font-size:9px;color:var(--text3)">Sin fechas</span>'}
      </td>
      <td style="background:rgba(245,158,42,.04);padding:6px 10px">
        ${avFis>0?`
          <div style="display:flex;align-items:center;gap:6px">
            <div style="flex:1;height:4px;background:var(--bg3);border-radius:2px">
              <div style="height:4px;border-radius:2px;width:${Math.min(100,avFis).toFixed(1)}%;background:var(--accent3);transition:width .4s"></div>
            </div>
            <span style="font-family:var(--mono);font-size:10px;color:var(--accent3);min-width:36px;text-align:right">${avFis.toFixed(1)}%</span>
          </div>`
        :'<span style="font-size:9px;color:var(--text3)">Sin registro</span>'}
      </td>
      <td style="text-align:center">
        <span style="font-family:var(--mono);font-size:11px;font-weight:600;color:${desvClr}">${desvStr}</span>
      </td>
      <td><button class="btn btn-ghost btn-sm" style="font-size:10px" onclick="openProgLote('${l.clave}')">Ver →</button></td>
    </tr>`;
  });
  document.getElementById('prog-lotes-tbody').innerHTML=tbody||
    '<tr><td colspan="8"><div class="empty" style="padding:20px"><div class="empty-title">Sin lotes en esta etapa</div></div></td></tr>';
}

function renderProgDetalle(clave){
  const l=lotes.find(x=>x.clave===clave);
  if(!l) return;
  const etapa=etapasViv.find(e=>e.id===l.etapa);
  document.getElementById('prog-det-crumb').textContent=`RIVIERI · Vivienda · Programación · ${clave}`;
  document.getElementById('prog-det-lote').textContent=clave;
  document.getElementById('prog-det-proto').innerHTML=`<span class="proto-tag ${PROTO_CLASS[l.proto]||''}">${l.proto}</span>`;

  // Inicializar programa si no existe
  if(!programas[clave]) programas[clave]={fechaInicio:'',paquetes:{}};
  const prog=programas[clave];

  // Fecha inicio global del lote
  const fiInput=document.getElementById('prog-fecha-inicio');
  fiInput.value=prog.fechaInicio||'';

  // Catálogo del lote
  const catData=getCatalogoPara(clave,l.proto);
  const pqsEnCat=[...new Set(catData.map(c=>c.paquete))];
  const pqsEnProg=[...new Set(Object.keys(prog.paquetes||{}))];
  const pqsVisibles=[...new Set([...pqsEnCat,...pqsEnProg])];

  // Calcular rangos
  let totalPres=0;
  const allFis=[],allFfs=[];
  let tbody='';
  if(!prog.conceptos) prog.conceptos={};

  PAQUETE_ORDER.forEach(([pq,nm])=>{
    if(!pqsVisibles.includes(pq)) return;
    const catPq=catData.filter(c=>c.paquete===pq);
    const pqPres=catPq.reduce((a,c)=>a+c.cantidad*c.precio,0);
    totalPres+=pqPres;
    if(!prog.paquetes[pq]) prog.paquetes[pq]={fi:'',ff:'',sems:1};
    const pqProg=prog.paquetes[pq];
    if(pqProg.fi) allFis.push(pqProg.fi);
    if(pqProg.ff) allFfs.push(pqProg.ff);

    let semNum='—';
    if(prog.fechaInicio&&pqProg.fi){
      const diffMs=new Date(pqProg.fi)-new Date(prog.fechaInicio);
      const semI=Math.floor(diffMs/(7*864e5))+1;
      const semF=pqProg.ff?Math.ceil((new Date(pqProg.ff)-new Date(prog.fechaInicio))/(7*864e5)):semI;
      semNum=`Sem.${semI}–${semF}`;
    }
    const sems=pqProg.fi&&pqProg.ff?
      Math.max(1,Math.ceil((new Date(pqProg.ff)-new Date(pqProg.fi))/(7*864e5))):'';
    const clr=COLORS[pq]||'#888';

    // Avance físico ponderado del paquete (promedio ponderado por importe de sus conceptos)
    const avPqPond = catPq.reduce((a,c)=>{
      const cantEjec=prog.conceptos[c._id]?.cantidadEjecutada||0;
      const af=(cantEjec/c.cantidad)*100; // Convertir cantidad a %
      return a+af*(c.cantidad*c.precio);
    },0) / (pqPres||1);
    const avPqClr=avPqPond>=90?'var(--accent2)':avPqPond>=50?'var(--accent)':avPqPond>0?'var(--accent3)':'var(--text3)';

    // Fila de PAQUETE (encabezado colapsable)
    tbody+=`<tr style="cursor:pointer;background:var(--bg2);border-bottom:2px solid var(--border)" onclick="toggleProgPq('${clave}','${pq}')">
      <td colspan="2" style="padding:8px 12px">
        <div style="display:flex;align-items:center;gap:6px">
          <span id="prog-arr-${clave}-${pq}" style="font-size:8px;transition:.15s;display:inline-block;transform:rotate(0deg);font-weight:700">▶</span>
          <span style="font-family:var(--mono);font-size:11px;font-weight:700;color:${clr}">${pq}</span>
          <span style="font-size:10px;color:var(--text);font-weight:500">${nm}</span>
          <span style="margin-left:auto;font-size:9px;color:var(--text3)">${catPq.length} conceptos</span>
        </div>
      </td>
      <td class="td-r td-mono" style="font-size:10px;padding:8px 12px;font-weight:600">${pqPres>0?fmtP(pqPres):'—'}</td>
      <td style="padding:8px 12px"></td>
      <td style="padding:8px 12px"></td>
      <td style="padding:8px 12px"></td>
      <td style="padding:8px 12px"></td>
      <td style="background:rgba(245,158,42,.08);text-align:center;padding:8px 12px;font-weight:700;border-left:2px solid rgba(245,158,42,.2);border-right:2px solid rgba(245,158,42,.2)">
        <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
          <span style="font-family:var(--mono);font-size:11px;color:${avPqClr};font-weight:700">
            ${avPqPond>0?avPqPond.toFixed(1)+'%':'—'}
          </span>
          <div style="width:100%;height:3px;background:var(--bg3);border-radius:2px">
            <div style="height:3px;border-radius:2px;width:${Math.min(100,avPqPond).toFixed(1)}%;background:${avPqClr}"></div>
          </div>
        </div>
      </td>
      <td style="background:rgba(45,212,160,.08);font-size:8px;color:var(--text2);text-align:center;padding:8px 12px;font-weight:600;border-left:2px solid rgba(45,212,160,.2);border-right:2px solid rgba(45,212,160,.2)">
        ${catPq.length?`${catPq.filter(c=>(prog.conceptos[c._id]?.cantidadEjecutada||0)>0).length}/${catPq.length}` : '0/0'}<br><span style="font-size:7px;color:var(--text3)">con avance</span>
      </td>
    </tr>`;

    // Filas de CONCEPTOS (colapsadas por defecto, se expanden al hacer clic)
    const isOpen = prog._pqOpen?.[pq];
    catPq.forEach((c,ci)=>{
      if(!prog.conceptos[c._id]) prog.conceptos[c._id]={cantidadEjecutada:0};
      const cantEjec=prog.conceptos[c._id].cantidadEjecutada||0;
      const cantDisp=Math.max(0,c.cantidad-cantEjec);
      const afPct=(cantEjec/c.cantidad)*100;
      const afClr=afPct>=90?'var(--accent2)':afPct>=50?'var(--accent)':afPct>0?'var(--accent3)':'var(--text3)';
      const bgC=ci%2===0?'rgba(0,0,0,.02)':'transparent';
      tbody+=`<tr class="prog-conc-row prog-conc-${clave}-${pq}" style="display:${isOpen?'table-row':'none'};background:${bgC};border-bottom:1px solid var(--border)">
        <td style="padding:8px 8px 8px 32px;font-family:var(--mono);font-size:9px;color:${clr};font-weight:600">${c.clave}</td>
        <td style="padding:8px 8px;font-size:9px;color:var(--text2)">${c.concepto}</td>
        <td style="padding:8px 8px;text-align:right;font-size:10px;color:var(--text);font-family:var(--mono);font-weight:600"><span style="color:var(--accent2)">${fmt(c.cantidad)}</span> <span style="color:var(--text3);font-weight:400">${c.unidad}</span></td>
        <td style="padding:8px 8px;text-align:center">
          <div style="display:flex;align-items:center;gap:3px;justify-content:center">
            <input type="number" min="0" step="${c.unidad==='m2'||c.unidad==='m3'?'0.01':'1'}"
              class="prog-dur-input" style="width:70px;font-size:9px;padding:4px 6px;border:1px solid var(--border);border-radius:3px;background:var(--bg3);color:${afClr};font-weight:600"
              value="${cantEjec>0?cantEjec:''}" placeholder="0"
              onblur="setCantidadEjecutada('${clave}',${c._id},${c.cantidad},this.value)"
              onkeydown="if(event.key==='Enter'){this.blur();event.preventDefault();}" />
            <span style="font-size:8px;color:var(--text3);min-width:24px">${c.unidad}</span>
          </div>
        </td>
        <td style="padding:8px;text-align:right;font-family:var(--mono);font-size:9px;color:var(--accent3);font-weight:600">${fmt(cantDisp)}</td>
        <td style="padding:8px"></td>
        <td style="padding:8px"></td>
        <td style="background:rgba(245,158,42,.06);text-align:center;padding:8px;border-left:1px solid rgba(245,158,42,.1);border-right:1px solid rgba(245,158,42,.1)">
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
            <span style="font-family:var(--mono);font-size:9px;font-weight:700;color:${afClr}">
              ${afPct>0?afPct.toFixed(1)+'%':'—'}
            </span>
            <div style="width:100%;height:2px;background:var(--bg3);border-radius:1px">
              <div style="height:2px;border-radius:1px;width:${Math.min(100,afPct).toFixed(1)}%;background:${afClr}"></div>
            </div>
          </div>
        </td>
        <td style="background:rgba(45,212,160,.06);text-align:center;font-size:8px;color:var(--text3);padding:8px;border-left:1px solid rgba(45,212,160,.1);border-right:1px solid rgba(45,212,160,.1)"></td>
      </tr>`;
    });
  });

  document.getElementById('prog-pq-tbody').innerHTML=tbody||
    '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:16px">Sin datos de programa para este lote</td></tr>';

  // Footer
  const fi=allFis.length?allFis.sort()[0]:'—';
  const ff=allFfs.length?allFfs.sort().reverse()[0]:'—';
  const dur=(fi!=='—'&&ff!=='—')?Math.ceil((new Date(ff)-new Date(fi))/(7*864e5))+' semanas':'—';
  document.getElementById('prog-tf-lbl').textContent=`Total — ${clave}`;
  document.getElementById('prog-tf-ini').textContent=fi;
  document.getElementById('prog-tf-fin').textContent=ff;
  document.getElementById('prog-tf-dur').textContent=dur;
  // Avance físico global ponderado por presupuesto
  // Avance físico global: promedio ponderado por importe de cada concepto
  let totalPres2=0, avGlobalSum=0;
  catData.forEach(c=>{
    const pr=c.cantidad*c.precio;
    const cantEjec=prog.conceptos?.[c._id]?.cantidadEjecutada||0;
    const afPct=(cantEjec/c.cantidad)*100;
    totalPres2+=pr; avGlobalSum+=afPct*pr;
  });
  const avGlobal=totalPres2>0?avGlobalSum/totalPres2:0;
  document.getElementById('prog-det-badge').innerHTML=
    `<div style="display:flex;align-items:center;gap:8px">
       <span class="sbadge ${avGlobal>=95?'sbadge-c':avGlobal>0?'sbadge-p':'sbadge-b'}">Físico: ${avGlobal.toFixed(1)}%</span>
       <div style="width:80px;height:4px;background:var(--bg3);border-radius:2px">
         <div style="height:4px;border-radius:2px;width:${Math.min(100,avGlobal).toFixed(1)}%;background:${pctColor(avGlobal)}"></div>
       </div>
     </div>`;

  // Gantt
  renderGantt(clave);
}

function setProgFecha(clave, pq, campo, val){
  if(!programas[clave]) programas[clave]={fechaInicio:'',paquetes:{}};
  if(!programas[clave].paquetes[pq]) programas[clave].paquetes[pq]={fi:'',ff:'',sems:1};
  programas[clave].paquetes[pq][campo]=val;
  // Recalcular semanas
  const p=programas[clave].paquetes[pq];
  if(p.fi&&p.ff) p.sems=Math.max(1,Math.ceil((new Date(p.ff)-new Date(p.fi))/(7*864e5)));
  renderProgDetalle(clave);
}

function toggleProgPq(clave, pq){
  if(!programas[clave]) return;
  if(!programas[clave]._pqOpen) programas[clave]._pqOpen={};
  const isOpen=programas[clave]._pqOpen[pq];
  programas[clave]._pqOpen[pq]=!isOpen;
  // Mostrar/ocultar filas de conceptos
  document.querySelectorAll(`.prog-conc-${clave}-${pq}`).forEach(tr=>{
    tr.style.display=!isOpen?'table-row':'none';
  });
  // Rotar flecha
  const arr=document.getElementById(`prog-arr-${clave}-${pq}`);
  if(arr) arr.style.transform=!isOpen?'rotate(90deg)':'rotate(0deg)';
}

function setCantidadEjecutada(clave, cid, cantidadPresupuestada, val){
  if(!programas[clave]) programas[clave]={fechaInicio:'',paquetes:{},conceptos:{}};
  if(!programas[clave].conceptos) programas[clave].conceptos={};
  const cantEjec=Math.max(0,Math.min(cantidadPresupuestada,parseFloat(val)||0));
  programas[clave].conceptos[cid]={cantidadEjecutada:cantEjec};
  // Actualizar visual inline
  const input=event?.target;
  if(input){
    const row=input.closest('tr');
    if(row){
      const afPct=(cantEjec/cantidadPresupuestada)*100;
      const afClr=afPct>=90?'var(--accent2)':afPct>=50?'var(--accent)':afPct>0?'var(--accent3)':'var(--text3)';
      input.style.color=afClr;
      // Actualizar % en la fila
      const pctCell=row.querySelector('td:nth-child(7)');
      if(pctCell) pctCell.textContent=afPct>0?afPct.toFixed(1)+'%':'—';
      // Actualizar cantidad disponible
      const dispCell=row.querySelector('td:nth-child(5)');
      if(dispCell) dispCell.textContent=fmt(Math.max(0,cantidadPresupuestada-cantEjec));
    }
  }
  // Re-render para actualizar paquete
  setTimeout(()=>{renderProgDetalle(clave);},100);
  autoSave();
}

function setAvanceFisico(clave, pq, val){
  if(!programas[clave]) programas[clave]={fechaInicio:'',paquetes:{}};
  if(!programas[clave].paquetes[pq]) programas[clave].paquetes[pq]={fi:'',ff:'',sems:1,avanceFisico:0};
  const avance=Math.max(0,Math.min(100,parseFloat(val)||0));
  programas[clave].paquetes[pq].avanceFisico=avance;
  // Actualizar barra visual en la misma fila sin re-renderizar
  const input=event?.target;
  if(input){
    const row=input.closest('tr');
    if(row){
      const clr=avance>=90?'var(--accent2)':avance>=50?'var(--accent)':avance>=20?'var(--accent3)':'var(--text3)';
      input.style.color=clr;
      const bar=row.querySelector('div[style*="height:3px;border-radius:2px;width"]');
      if(bar){bar.style.width=Math.min(100,avance).toFixed(1)+'%';bar.style.background=clr;}
      const cantEl=row.cells[row.cells.length-1];
      if(cantEl){
        const catData=getCatalogoPara(clave,lotes.find(x=>x.clave===clave)?.proto||'POSITANO');
        const cantTotal=catData.filter(c=>c.paquete===pq).reduce((a,c)=>a+c.cantidad,0);
        cantEl.textContent=avance>0?fmt(cantTotal*(avance/100)):'—';
        cantEl.style.color=avance>0?'var(--accent2)':'var(--text3)';
      }
    }
  }
  // Actualizar KPIs del detalle
  const k2=document.getElementById('prog-k2');
  if(k2){
    const tots=Object.values(programas[clave]?.paquetes||{}).filter(p=>p.avanceFisico>0).length;
    k2.textContent=tots;
  }
}

function setProgSems(clave, pq, val){
  if(!programas[clave]?.paquetes[pq]) return;
  const p=programas[clave].paquetes[pq];
  const sems=parseInt(val)||1;
  p.sems=sems;
  if(p.fi){
    const ff=new Date(p.fi);
    ff.setDate(ff.getDate()+sems*7);
    p.ff=ff.toISOString().slice(0,10);
  }
  renderProgDetalle(clave);
}

function onProgFechaChange(){
  const val=document.getElementById('prog-fecha-inicio').value;
  if(progLoteActivo){
    if(!programas[progLoteActivo]) programas[progLoteActivo]={fechaInicio:'',paquetes:{}};
    programas[progLoteActivo].fechaInicio=val;
    renderProgDetalle(progLoteActivo);
  }
}

function savePrograma(){
  autoSave();
    toast('Programa guardado ✓');
  renderProgramacion();
  updateSidebar();
}

// ═══════════════════════════════════════════════════════════════════════════
// CARGA DE PROGRAMA DE OBRA — por lote
// Formato soportado: CSV (.csv) y Excel (.xlsx/.xls vía SheetJS)
// ═══════════════════════════════════════════════════════════════════════════
let _progUploadClave = null;

// Descarga plantilla CSV con los paquetes del lote (fechas precargadas si existen)
function exportarPlantillaPrograma(clave){
  if(!clave){ toast('Selecciona un lote primero'); return; }
  const prog = programas[clave] || {};
  const rows = [['PAQUETE','NOMBRE','FECHA_INICIO','FECHA_FIN','SEMANAS','NOTAS']];
  PAQUETE_ORDER.forEach(([pq, nm])=>{
    const p = prog.paquetes?.[pq] || {};
    rows.push([pq, nm, p.fi||'', p.ff||'', p.sems||'', '']);
  });
  const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\r\n');
  const blob = new Blob(['\uFEFF'+csv], {type:'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url; a.download=`PROGRAMA_${clave}.csv`; a.click();
  setTimeout(()=>URL.revokeObjectURL(url), 500);
  toast('📄 Plantilla descargada — PROGRAMA_'+clave+'.csv');
}

// Abre el selector de archivo
function abrirCargaPrograma(clave){
  if(!clave){ toast('Selecciona un lote primero'); return; }
  _progUploadClave = clave;
  const inp = document.getElementById('prog-upload-input');
  if(inp){ inp.value=''; inp.click(); }
}

// Normaliza fecha a YYYY-MM-DD aceptando DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD
function _normFecha(d){
  if(!d) return '';
  const s = String(d).trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m1 = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if(m1) return `${m1[3]}-${m1[2].padStart(2,'0')}-${m1[1].padStart(2,'0')}`;
  const m2 = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if(m2) return `${m2[1]}-${m2[2].padStart(2,'0')}-${m2[3].padStart(2,'0')}`;
  return '';
}

// Parsea CSV simple soportando campos entre comillas
function _parseCSV(text){
  const lines = text.replace(/\r\n/g,'\n').replace(/\r/g,'\n').split('\n');
  return lines.filter(l=>l.trim()).map(line=>{
    const cells=[]; let cur='', inQ=false;
    for(let i=0;i<line.length;i++){
      if(line[i]==='"'){inQ=!inQ;}
      else if(line[i]===','&&!inQ){cells.push(cur.trim());cur='';}
      else cur+=line[i];
    }
    cells.push(cur.trim());
    return cells;
  });
}

// Aplica filas parseadas al programa del lote
function _aplicarFilasPrograma(rows, clave){
  if(!rows.length) return 0;
  const header = rows[0].map(h=>String(h||'').toUpperCase().replace(/[\s_]/g,''));
  const iCol = (...keys)=>{
    for(const k of keys){
      const i=header.findIndex(h=>h.includes(k));
      if(i>=0) return i;
    }
    return -1;
  };
  const colPaq  = iCol('PAQUETE','PKG','CLAVE','CODE');
  const colFi   = iCol('FECHAINICIO','INICIO','START','FI');
  const colFf   = iCol('FECHAFIN','FIN','END','FF');
  const colSems = iCol('SEMANAS','SEMS','WEEKS','DUR');

  if(colPaq<0){ toast('❌ Columna PAQUETE no encontrada'); return 0; }
  if(colFi<0){  toast('❌ Columna FECHA_INICIO no encontrada'); return 0; }

  if(!programas[clave]) programas[clave]={fechaInicio:'',paquetes:{},conceptos:{}};
  const prog = programas[clave];
  let count=0, minFi=null;

  rows.slice(1).forEach(row=>{
    const paq = String(row[colPaq]||'').trim().toUpperCase();
    if(!paq||!PAQUETE_ORDER.find(([p])=>p===paq)) return;
    const fi    = _normFecha(row[colFi]);
    let   ff    = colFf>=0  ? _normFecha(row[colFf]) : '';
    let   sems  = colSems>=0 ? (parseInt(row[colSems])||0) : 0;
    // Calcular semanas si no vienen
    if(!sems && fi && ff){
      sems = Math.max(1, Math.ceil((new Date(ff)-new Date(fi))/(7*864e5)));
    }
    // Calcular fecha fin si no viene pero hay semanas
    if(!ff && fi && sems){
      const d=new Date(fi); d.setDate(d.getDate()+sems*7);
      ff=d.toISOString().slice(0,10);
    }
    prog.paquetes[paq]={...(prog.paquetes[paq]||{}), fi:fi||'', ff:ff||'', sems:sems||0};
    if(fi&&(!minFi||fi<minFi)) minFi=fi;
    count++;
  });

  // Fijar fecha inicio global si no está asignada
  if(minFi) prog.fechaInicio=minFi;
  return count;
}

// Procesa el archivo seleccionado (CSV o Excel vía SheetJS)
async function procesarArchivoPrograma(input){
  const file = input.files[0];
  const clave = _progUploadClave;
  if(!file||!clave){ return; }

  const ext = file.name.split('.').pop().toLowerCase();
  let rows = [];

  try {
    if(ext==='csv'){
      const text = await file.text();
      rows = _parseCSV(text);
    } else if(ext==='xlsx'||ext==='xls'){
      // Cargar SheetJS dinámicamente
      if(!window._SHEETJS){
        toast('Cargando lector Excel…');
        try {
          window._SHEETJS = await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs');
        } catch(e){
          toast('❌ No se pudo cargar SheetJS. Usa el formato CSV.');
          input.value=''; return;
        }
      }
      const buf  = await file.arrayBuffer();
      const wb   = window._SHEETJS.read(buf, {type:'array', raw:false, dateNF:'yyyy-mm-dd'});
      const ws   = wb.Sheets[wb.SheetNames[0]];
      rows = window._SHEETJS.utils.sheet_to_json(ws, {header:1, raw:false, dateNF:'yyyy-mm-dd'});
    } else {
      toast('❌ Formato no soportado. Usa CSV o Excel (.xlsx)');
      input.value=''; return;
    }

    const count = _aplicarFilasPrograma(rows, clave);
    console.log('[programa vivienda] lote:', clave, 'filas:', rows.length, 'paquetes aplicados:', count, programas[clave]);
    if(count>0){
      autoSave();
      const fi = document.getElementById('prog-fecha-inicio');
      if(fi) fi.value = programas[clave]?.fechaInicio||'';
      renderProgDetalle(clave);
      renderGantt(clave);
      toast(`✅ Programa cargado — ${count} paquetes actualizados en ${clave}`);
    } else {
      toast('⚠️ No se encontraron paquetes válidos. Revisa el archivo.');
    }
  } catch(e){
    console.error('Error al procesar programa:', e);
    toast('❌ Error al leer archivo: ' + e.message);
  }
  input.value='';
  _progUploadClave=null;
}

function toggleProgView(){
  const btn=document.getElementById('prog-view-toggle');
  const gantt=document.getElementById('prog-gantt-wrap');
  const isGantt=gantt.style.display!=='none';
  gantt.style.display=isGantt?'none':'block';
  btn.textContent=isGantt?'Vista Gantt':'Ocultar Gantt';
}

function renderGantt(clave){
  const prog=programas[clave];
  const l=lotes.find(x=>x.clave===clave);
  if(!prog||!l) return;

  const catData=getCatalogoPara(clave,l.proto);
  const pqsEnCat=[...new Set(catData.map(c=>c.paquete))];

  // Calcular rango total en semanas
  let globalFi=null,globalFf=null;
  const pqList=[];
  PAQUETE_ORDER.forEach(([pq,nm])=>{
    if(!pqsVisibles.includes(pq)) return;
    const p=prog.paquetes?.[pq];
    if(!p||!p.fi||!p.ff) return;
    pqList.push({pq,nm,fi:new Date(p.fi),ff:new Date(p.ff)});
    if(!globalFi||new Date(p.fi)<globalFi) globalFi=new Date(p.fi);
    if(!globalFf||new Date(p.ff)>globalFf) globalFf=new Date(p.ff);
  });

  const wrap=document.getElementById('prog-gantt-wrap');
  if(!pqList.length){
    wrap.innerHTML='<div style="font-size:10px;color:var(--text3);padding:12px">Asigna fechas a los paquetes para ver el Gantt</div>';
    document.getElementById('prog-gantt-badge').textContent='';
    return;
  }

  // Calcular lunes de la semana de inicio
  const mondayOf=d=>{const dd=new Date(d);dd.setDate(dd.getDate()-((dd.getDay()+6)%7));return dd;};
  const startMon=mondayOf(globalFi);
  const totalWeeks=Math.ceil((globalFf-startMon)/(7*864e5))+1;
  document.getElementById('prog-gantt-badge').textContent=totalWeeks+' semanas';

  // Construir encabezado de semanas
  let headCols='<th class="gantt-lbl">Paquete</th>';
  const weekDates=[];
  for(let w=0;w<totalWeeks;w++){
    const d=new Date(startMon);d.setDate(d.getDate()+w*7);
    weekDates.push(d);
    const label=`${d.getDate()}/${d.getMonth()+1}`;
    headCols+=`<th style="min-width:28px">${label}</th>`;
  }

  // Filas de paquetes
  let bodyRows='';
  PAQUETE_ORDER.forEach(([pq,nm])=>{
    const item=pqList.find(x=>x.pq===pq);
    if(!item) return;
    const clr=COLORS[pq]||'var(--accent)';
    let row=`<td class="gantt-lbl"><span style="color:${clr};font-family:var(--mono);font-weight:700;font-size:9px">${pq}</span> <span style="color:var(--text3);font-size:9px">${nm.slice(0,12)}</span></td>`;
    for(let w=0;w<totalWeeks;w++){
      const wStart=weekDates[w];
      const wEnd=new Date(wStart);wEnd.setDate(wEnd.getDate()+6);
      const active=item.fi<=wEnd&&item.ff>=wStart;
      const isStart=w===0||(active&&item.fi>=wStart&&item.fi<=wEnd);
      const isEnd=active&&item.ff>=wStart&&item.ff<=wEnd;
      if(active){
        const style=`background:${clr};opacity:.8;width:100%;height:14px;border-radius:${isStart&&isEnd?'3px':isStart?'3px 0 0 3px':isEnd?'0 3px 3px 0':'0'}`;
        row+=`<td style="padding:2px"><div style="${style}"></div></td>`;
      } else {
        row+=`<td></td>`;
      }
    }
    bodyRows+=`<tr>${row}</tr>`;
  });

  wrap.innerHTML=`<div class="gantt-wrap"><table class="gantt-table">
    <thead><tr>${headCols}</tr></thead>
    <tbody>${bodyRows}</tbody>
  </table></div>`;
}



// ── GASTO LOTES TERMINADOS ────────────────────────────────────────────────────
function openGastoBloq(clave){
  const l=lotes.find(x=>x.clave===clave);
  if(!l) return;
  document.getElementById('mgb-clave').value=clave;
  document.getElementById('mgb-lote-display').value=`${clave} — ${l.proto}`;
  document.getElementById('mgb-monto').value=l.gastoReal||'';
  document.getElementById('mgb-title').textContent=`Gasto total — ${clave}`;
  openMo('mo-gasto-bloq');
}
function saveGastoBloq(){
  const clave=document.getElementById('mgb-clave').value;
  const monto=parseFloat(document.getElementById('mgb-monto').value)||0;
  const l=lotes.find(x=>x.clave===clave);
  if(!l) return;
  l.gastoReal=monto;
  closeMo('mo-gasto-bloq');
  renderPresupuesto();renderDashboard();
  autoSave();
    toast(`Gasto registrado para ${clave}: ${fmtP(monto)}`);
}







// ══ PERSISTENCIA — Supabase (primario) + localStorage (respaldo) ══════════════
const STORE_KEY = 'rivieri_erp_v3';

function saveState(){
  try {
    const snap = {
      contratos,
      estimaciones,
      urbPresConceptos,
      urbContratos,
      urbEstimaciones,
      urbProgramas,
      programas,
      presupuestoCuentas,
      egresosCuentas,
      presupuestosEgresos,
      ordenesCompra,
      contratoISR,
      // Guardar lotes completos (ya no hardcodeados)
      lotesCompletos: lotes,
      etapasViv,
      egresosItems,
      // Guardar todos los catálogos (ya no hay builtins fijos)
      catalogosTodos: catalogos,
      idCounters: { nContratoId, neId, npId, ncId, urbNeId, urbNcId, nEgresoPres, nEgresoOC },
    };
    localStorage.setItem(STORE_KEY, JSON.stringify(snap));
    if(supabaseClient){
      supabaseClient
        .from('rivieri_state')
        .upsert({ id: STORE_KEY, data: snap, updated_at: new Date().toISOString() }, { onConflict: 'id' })
        .then(({ error }) => { if(error) console.warn('⚠️ Supabase sync:', error.message); })
        .catch(e => console.warn('⚠️ Supabase sync error:', e));
    }
  } catch(e){ console.warn('saveState error:', e); }
}

// Aplica un snapshot al estado de la aplicación
function _applySnap(snap){
  if(snap.idCounters){
    nContratoId = snap.idCounters.nContratoId || nContratoId;
    neId        = snap.idCounters.neId        || neId;
    npId        = snap.idCounters.npId        || npId;
    ncId        = snap.idCounters.ncId        || ncId;
    urbNeId     = snap.idCounters.urbNeId     || urbNeId;
    urbNcId     = snap.idCounters.urbNcId     || urbNcId;
  }
  if(snap.contratos)       contratos       = snap.contratos;
  if(snap.estimaciones)    estimaciones    = snap.estimaciones;
  if(snap.urbPresConceptos) urbPresConceptos = snap.urbPresConceptos;
  if(snap.urbContratos)    urbContratos    = snap.urbContratos;
  if(snap.urbEstimaciones) urbEstimaciones = snap.urbEstimaciones;
  if(snap.urbProgramas)    Object.assign(urbProgramas, snap.urbProgramas);
  if(snap.presupuestoCuentas) presupuestoCuentas = snap.presupuestoCuentas;
  if(snap.egresosCuentas)    egresosCuentas    = snap.egresosCuentas;
  if(snap.programas)       Object.assign(programas, snap.programas);
  // Lotes completos (nueva versión)
  if(snap.lotesCompletos && snap.lotesCompletos.length > 0){
    lotes = snap.lotesCompletos;
  }
  // Etapas guardadas
  if(snap.etapasViv && snap.etapasViv.length > 0){
    etapasViv = snap.etapasViv;
  }
  if(snap.egresosItems && snap.egresosItems.length > 0){
    egresosItems = snap.egresosItems;
  }
  // Catálogos completos (nueva versión)
  if(snap.catalogosTodos && snap.catalogosTodos.length > 0){
    catalogos = snap.catalogosTodos;
    catalogos.forEach(c=>PAQUETE_ORDER.forEach(([p])=>{catCol[c.id+'_'+p]=false;}));
  } else if(snap.catalogosExtra){
    // Compatibilidad con versión anterior
    snap.catalogosExtra.forEach(c=>{
      if(!catalogos.find(x=>x.id===c.id)) catalogos.push(c);
    });
  }
}

async function loadState(){
  try {
    // 1. Intentar cargar desde Supabase (fuente de verdad)
    if(supabaseClient){
      const { data, error } = await supabaseClient
        .from('rivieri_state')
        .select('data')
        .eq('id', STORE_KEY)
        .maybeSingle();
      if(!error && data && data.data){
        _applySnap(data.data);
        // Actualizar caché local
        localStorage.setItem(STORE_KEY, JSON.stringify(data.data));
        console.log('✅ Datos cargados desde Supabase');
        return true;
      }
    }
    // 2. Fallback: localStorage (modo offline o primer uso)
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return false;
    _applySnap(JSON.parse(raw));
    console.log('📦 Datos cargados desde localStorage (offline)');
    return true;
  } catch(e){ console.warn('loadState error:', e); return false; }
}

async function clearState(){
  if(!confirm('¿Borrar todos los datos guardados y volver al estado inicial?')) return;
  localStorage.removeItem(STORE_KEY);
  if(supabaseClient){
    await supabaseClient.from('rivieri_state').delete().eq('id', STORE_KEY);
  }
  location.reload();
}

// Limpiar datos de trabajo (presupuestos, contratos, estimaciones, etc.)
// Mantiene: Lotes, Etapas, Configuración base
function limpiarDatos(){
  if(!confirm('⚠️ ADVERTENCIA: Esto eliminará TODOS los datos de trabajo:\n\n✓ Contratos (VIVIENDA)\n✓ Estimaciones (VIVIENDA)\n✓ Presupuestos EGRESOS\n✓ Órdenes de Compra\n✓ Contratos URBANIZACIÓN\n✓ Estimaciones URBANIZACIÓN\n✓ Programas\n✓ Todos los IDs y contadores\n\n¿CONTINUAR? (No se puede deshacer)')) return;
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 LIMPIAR VIVIENDA
  // ════════════════════════════════════════════════════════════════════
  contratos = [];
  estimaciones = [];
  programas = {};
  nContratoId = 1;
  neId = 1;
  npId = 1;
  ncId = 1;
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 LIMPIAR URBANIZACIÓN
  // ════════════════════════════════════════════════════════════════════
  contratosUrb = [];
  estimacionesUrb = [];
  urbPresConceptos = [];
  urbProgramas = {};
  urbNeId = 1;
  urbNcId = 1;
  nUrbContratoId = 1;
  nUrbEstId = 1;
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 LIMPIAR EGRESOS
  // ════════════════════════════════════════════════════════════════════
  presupuestosEgresos = [];
  ordenesCompra = [];
  egresosItems = [];
  contratoISR = {};
  nEgresoPres = 1;
  nEgresoOC = 1;
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 LIMPIAR PRESUPUESTOS
  // ════════════════════════════════════════════════════════════════════
  presupuestoCuentas = {};
  egresosCuentas = [];
  presUrb = {};
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 LIMPIAR CATÁLOGOS CARGADOS
  // ════════════════════════════════════════════════════════════════════
  catalogos = [];
  catCol = {};
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 ELIMINAR DE localStorage COMPLETAMENTE
  // ════════════════════════════════════════════════════════════════════
  localStorage.removeItem(STORE_KEY);
  
  // ════════════════════════════════════════════════════════════════════
  // 🔴 ELIMINAR DE SUPABASE
  // ════════════════════════════════════════════════════════════════════
  if(supabaseClient && supabaseClient.from){
    supabaseClient
      .from('rivieri_state')
      .delete()
      .eq('id', STORE_KEY)
      .then(({ error }) => {
        if(error) console.warn('⚠️ Error limpiando Supabase:', error.message);
      })
      .catch(e => console.warn('⚠️ Error Supabase:', e));
  }
  
  // ════════════════════════════════════════════════════════════════════
  // ✅ RECARGAR UI LIMPIA
  // ════════════════════════════════════════════════════════════════════
  renderDashboard();
  renderVivienda();
  renderUrbanizacion();
  renderEgresos();
  
  toast('✅ ¡SISTEMA COMPLETAMENTE LIMPIO! Listo para nuevos datos.');
}

// Auto-guardar en cada cambio importante
// ── OPTIMIZACIÓN: DEBOUNCE AUTOSAVE ──────────────────────────────────
let autoSaveTimer = null;
function debounceAutoSave(){
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => autoSave(), 500);
}
// ─────────────────────────────────────────────────────────────────────

function autoSave(){
  saveState();
  const ind = document.getElementById('save-indicator');
  if(ind){ ind.style.opacity='1'; setTimeout(()=>ind.style.opacity='0', 1800); }
}


// ── EXPORTACIONES XLSX (SheetJS) ─────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
// EXPORTACIONES XLSX — usando MicroXLSX (sin CDN externo)
// Estructura idéntica a los archivos generados con Python/openpyxl
// ══════════════════════════════════════════════════════════════════════════════

function downloadXLSX(wb, filename){
  try {
    const bytes = XLSX.write(wb);
    if(!bytes || !bytes.length){ alert('Error: archivo vacío.'); return; }
    const TIPO = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const blob = new Blob([bytes], {type: TIPO});

    // Intentar descarga automática primero
    let descargaAutomatica = false;
    try {
      if(navigator.msSaveBlob){ navigator.msSaveBlob(blob, filename); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(()=>{ document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
      descargaAutomatica = true;
    } catch(e){ descargaAutomatica = false; }

    // Si la descarga automática puede estar bloqueada, mostrar modal con enlace
    _mostrarModalDescarga(blob, filename, descargaAutomatica);

  } catch(err){
    console.error('[downloadXLSX]', err);
    alert('Error al generar el archivo: ' + err.message);
  }
}

function _mostrarModalDescarga(blob, filename, intentoAuto){
  // Crear o reutilizar modal de descarga
  let mo = document.getElementById('mo-descarga');
  if(!mo){
    mo = document.createElement('div');
    mo.id = 'mo-descarga';
    mo.className = 'mo';
    mo.innerHTML = `<div class="mo-box" style="max-width:420px">
      <div class="mo-title">📥 Descargar archivo</div>
      <div style="padding:16px 20px">
        <div id="mo-dl-msg" style="font-size:12px;color:var(--text2);margin-bottom:16px"></div>
        <a id="mo-dl-link" href="#" download=""
           style="display:block;text-align:center;padding:12px 24px;
                  background:var(--accent);color:#fff;border-radius:8px;
                  font-weight:700;font-size:14px;text-decoration:none;
                  font-family:var(--display);letter-spacing:.5px">
          ⬇ Hacer clic aquí para descargar
        </a>
        <div style="font-size:10px;color:var(--text3);margin-top:10px;text-align:center"
             id="mo-dl-name"></div>
      </div>
      <div class="mo-actions">
        <button class="btn btn-ghost btn-sm" onclick="closeMo('mo-descarga')">Cerrar</button>
      </div>
    </div>`;
    mo.addEventListener('click', e=>{ if(e.target===mo) mo.classList.remove('open'); });
    document.body.appendChild(mo);
  }
  const url = URL.createObjectURL(blob);
  const link = document.getElementById('mo-dl-link');
  const msg  = document.getElementById('mo-dl-msg');
  const name = document.getElementById('mo-dl-name');
  link.href = url;
  link.download = filename;
  link.onclick = ()=>{ setTimeout(()=>{ URL.revokeObjectURL(url); mo.classList.remove('open'); }, 1000); };
  name.textContent = filename;
  msg.textContent = intentoAuto
    ? 'El archivo se está descargando. Si no aparece, haz clic en el botón:'
    : 'Haz clic en el botón para descargar el archivo:';
  mo.classList.add('open');
}

// ── 1. CARÁTULA DE CONTRATO ──────────────────────────────────────────────────

// ── 2. SOLICITUD DE ANTICIPO ─────────────────────────────────────────────────

// ── 3. CARÁTULA DE ESTIMACIÓN ────────────────────────────────────────────────


// ── 4. DESGLOSE DE ESTIMACIÓN ────────────────────────────────────────────────


// ── 5. EXPORTAR AMBOS (carátula + desglose) ─────────────────────────────────




// ══ CAPTURA DE AVANCE POR PAQUETE ═══════════════════════════════════════════

function renderPqCards(){
  const est=getEst(activeEstId); if(!est) return;
  const wrap=document.getElementById('det-pq-cards');
  if(!wrap) return; // tarjetas eliminadas — función desactivada
  const catLote=getCatalogoPara(est.lote, est.proto);
  const pqs=est.paquetes&&est.paquetes.length?est.paquetes:
    [...new Set(catLote.map(c=>c.paquete))];
  const isClosed=est.estado==='cerrada';
  let html='';
  PAQUETE_ORDER.forEach(([pq,nm])=>{
    if(!pqs.includes(pq)) return;
    const items=catLote.filter(c=>c.paquete===pq);
    if(!items.length) return;
    const contTotal=items.reduce((a,c)=>a+c.cantidad*c.precio,0);
    if(!contTotal) return;
    const acumAnt=items.reduce((a,c)=>a+estGetAcumAnt(est.id,c._id)*c.precio,0);
    const periodoActual=items.reduce((a,c)=>a+estGetEjec(est,c._id)*c.precio,0);
    const acumTotal=acumAnt+periodoActual;
    const pctAcum=contTotal>0?acumTotal/contTotal*100:0;
    const pctAnt=contTotal>0?acumAnt/contTotal*100:0;
    // Avance físico ponderado del paquete (desde conceptos)
    const progLoteC=programas[est.lote];
    const avFisPond=items.reduce((a,c)=>{
      const cantEjec=progLoteC?.conceptos?.[c._id]?.cantidadEjecutada||0;
      const afPct=(cantEjec/c.cantidad)*100;
      return a+afPct*(c.cantidad*c.precio);
    },0)/(contTotal||1);
    const avFis=avFisPond; // para compatibilidad con el display
    const maxPct=avFis>0?avFis:100;
    const clr=COLORS[pq]||'#888';
    const pctClr=pctAcum>=95?'var(--accent2)':pctAcum>=50?'var(--accent)':'var(--accent3)';
    const hasMove=periodoActual>0;
    html+=`
    <div class="pq-card${hasMove?' pq-card-active':''}" style="border-color:${hasMove?clr:'var(--border)'}">
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
        <span style="font-family:var(--mono);font-size:11px;font-weight:700;color:${clr}">${pq}</span>
        <span style="font-size:9px;color:var(--text3);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nm}</span>
        ${avFis!=null?`<span style="font-size:8px;color:var(--accent3);font-family:var(--mono)">Fís.${avFis}%</span>`:''}
      </div>
      <!-- Barra de avance: anterior (gris) + período (color) -->
      <div style="height:5px;background:var(--bg3);border-radius:3px;margin-bottom:5px;position:relative">
        <div style="position:absolute;height:5px;border-radius:3px;width:${Math.min(100,pctAnt).toFixed(1)}%;background:var(--bg2);border:1px solid var(--border)"></div>
        <div style="position:absolute;height:5px;border-radius:3px;left:${pctAnt.toFixed(1)}%;width:${Math.min(100-pctAnt,pctAcum-pctAnt).toFixed(1)}%;background:${clr};opacity:.8"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--text3);font-family:var(--mono);margin-bottom:8px">
        <span>Ant: ${pctAnt.toFixed(1)}%</span>
        <span style="color:${pctClr};font-weight:600">${pctAcum.toFixed(1)}%</span>
        <span>${fmtP(contTotal)}</span>
      </div>
      <!-- Input: monto directo del período -->
      <div style="display:flex;align-items:center;gap:5px">
        <span style="font-size:8px;color:var(--text3);white-space:nowrap">Este período $</span>
        <input type="number" min="0" step="0.01"
          class="fi" style="flex:1;padding:4px 7px;font-size:10px;font-family:var(--mono);text-align:right;${hasMove?'border-color:'+clr+';color:'+clr:''}"
          value="${periodoActual>0?periodoActual.toFixed(2):''}"
          placeholder="0.00"
          ${isClosed?'disabled':''}
          onchange="setPqMonto('${est.id}','${pq}',this.value)"
          oninput="setPqMonto('${est.id}','${pq}',this.value)"
        />
      </div>
      ${periodoActual>0?`<div style="font-size:8px;color:var(--text3);text-align:right;margin-top:3px;font-family:var(--mono)">+${((pctAcum-pctAnt)).toFixed(1)}% en este período</div>`:''}
    </div>`;
  });
  if(!html){
    wrap.innerHTML=`<div style="grid-column:1/-1;padding:20px;text-align:center;color:var(--text3);font-size:10px">
      <div style="font-size:20px;margin-bottom:6px">📋</div>
      <div style="font-weight:600;color:var(--text2);margin-bottom:4px">Sin catálogo asignado a este lote</div>
      <div>Ve a <strong>Catálogo</strong> y carga el CSV del presupuesto de ${est.lote}</div>
    </div>`;
  }
  const count=pqs.filter(pq=>catLote.some(c=>c.paquete===pq&&catLote.filter(x=>x.paquete===pq).reduce((a,c)=>a+c.cantidad*c.precio,0)>0)).length;
  const kEl=document.getElementById('det-pq-count');
  if(kEl) kEl.textContent=count+' paquetes';
}

// Distribuir proporcional del monto ingresado entre los conceptos del paquete
function setPqMonto(estId, pq, rawVal){
  const est=getEst(estId); if(!est||est.estado==='cerrada') return;
  const montoTarget=Math.max(0,parseFloat(rawVal)||0);
  const catLote=getCatalogoPara(est.lote,est.proto);
  const items=catLote.filter(c=>c.paquete===pq);
  if(!items.length) return;

  // Calcular el monto contratado disponible del paquete
  const contTotal=items.reduce((a,c)=>a+c.cantidad*c.precio,0);
  const acumAntTotal=items.reduce((a,c)=>a+estGetAcumAnt(estId,c._id)*c.precio,0);

  // Límite por cantidad ejecutada en programación de cada concepto
  // Para el tope del paquete usamos el ponderado de sus conceptos
  const progLoteX=programas[est.lote];
  const avFisPq=items.reduce((a,c)=>{
    const cantEjec=progLoteX?.conceptos?.[c._id]?.cantidadEjecutada||0;
    const afPct=(cantEjec/c.cantidad)*100;
    return a+afPct*(c.cantidad*c.precio);
  },0)/(contTotal||1);
  const maxFis=avFisPq>0 ? contTotal*(avFisPq/100)-acumAntTotal : contTotal-acumAntTotal;
  const maxMonto=Math.max(0,maxFis);
  const montoFinal=Math.min(montoTarget,maxMonto);

  // Distribuir proporcionalmente según el importe de cada concepto
  const totalPeso=items.reduce((a,c)=>a+c.cantidad*c.precio,0);
  items.forEach(c=>{
    const peso=totalPeso>0?(c.cantidad*c.precio)/totalPeso:1/items.length;
    const cantTarget=c.precio>0?(montoFinal*peso)/c.precio:0;
    // No exceder cantidad contratada menos acumulado anterior
    const aa=estGetAcumAnt(estId,c._id);
    const cantFinal=Math.min(cantTarget, Math.max(0,c.cantidad-aa));
    let it=est.items.find(x=>x.cid===c._id);
    if(it) it.cantEjec=cantFinal;
    else if(cantFinal>0) est.items.push({cid:c._id,cantEjec:cantFinal});
  });

  if(est.estado==='borrador'&&montoFinal>0) est.estado='progreso';

  // Actualizar UI
  const st=estStats(est);
  const pf=document.getElementById('det-pfill');
  if(pf){
    pf.style.width=st.avPct.toFixed(1)+'%';
    pf.style.background=pctColor(st.avPct);
    document.getElementById('det-ppct').textContent=fmtPct(st.avPct);
    document.getElementById('det-monto-cobrar').textContent=`Acum: ${fmtP(st.montoCobrar+(0))}`;
  }
  let tot=0;
  est.items.forEach(it=>{const cc=catLote.find(x=>x._id===it.cid);if(cc)tot+=it.cantEjec*cc.precio;});
  const totEl=document.getElementById('det-tf-total');
  if(totEl) totEl.textContent=fmtP(tot);

  renderPqCards();
  estRenderDet(); // actualizar tabla de conceptos
}

// Guardar estimación con confirmación visual
function guardarEstimacion(){
  const est=getEst(activeEstId); if(!est) return;
  if(est.estado==='cerrada'){toast('Esta estimación ya está cerrada');return;}
  const st=estStats(est);
  if(st.montoCobrar<=0){
    if(!confirm('La estimación tiene $0.00. ¿Guardar de todas formas?')) return;
  }
  // Cambiar estado a progreso si tenía movimientos
  if(est.estado==='borrador'&&est.items.some(it=>it.cantEjec>0)) est.estado='progreso';
  autoSave();
  renderEstimaciones();
  // Feedback visual en el botón
  const btn=event?.target;
  if(btn){
    const orig=btn.innerHTML; btn.innerHTML='✓ Guardado'; btn.style.background='var(--accent2)';
    setTimeout(()=>{btn.innerHTML=orig;btn.style.background='';},1800);
  }
  toast(`Estimación ${est.num} guardada — ${fmtP(st.montoCobrar)}`);
}

// ── Funciones auxiliares faltantes ───────────────────────────────────────────
function delLote(){
  // Eliminar lote del modal de edición (funcionalidad futura)
  toast('Función no disponible en esta versión'); closeMo('mo-lote');
}

function goEtapa(etapaId){
  // Navegar a la vista de detalle de etapa en presupuesto
  activeEtapaId = etapaId;
  goSubModule('vivienda','presupuesto');
}

function openLoteMo(etapaId){
  openNuevoLoteMo(); // usa el modal mo-lote completo
  if(etapaId){
    const sel=document.getElementById('nl-etapa');
    if(sel) sel.value=etapaId;
  }
}



// ══ FUNCIONES FALTANTES — botones del dashboard y vivienda ═══════════════════

// Dashboard: navegar al detalle de una etapa desde las tarjetas
function goEtapaGen(etapaId){
  const det   = document.getElementById('gen-etapa-det');
  const cards = document.querySelectorAll('.etapa-row-card');
  if(det)   det.style.display = 'block';
  cards.forEach(c => c.style.display = 'none');
  const crumb = document.getElementById('gen-det-crumb');
  if(crumb) crumb.textContent = 'Etapa ' + etapaId;
  const cont = document.getElementById('gen-det-content');
  if(!cont) return;
  if(etapaId === 'E0'){
    cont.innerHTML = `<div style="padding:12px 0"><button class="btn btn-primary btn-sm" onclick="goModule('urbanizacion')">Ir a Urbanización → Etapa 0</button></div>`;
  } else {
    cont.innerHTML = `<div style="padding:12px 0"><button class="btn btn-primary btn-sm" onclick="goEtapa('${etapaId}')">Ir a Vivienda → Presupuesto ${etapaId}</button></div>`;
  }
}

// Navegar directamente a Vivienda filtrando por etapa
function goEtapaViv(etapaId){
  presEtapaFiltro = etapaId;
  activeEtapaId   = etapaId;
  goSubModule('vivienda','presupuesto');
}

// Navegar directamente a Urbanización filtrando por etapa
function goEtapaUrb(etapaId){
  // Activar el módulo de urbanización
  goSubModule('urbanizacion','presupuesto');
  // Pequeño delay para que el DOM esté listo y entonces filtrar
  setTimeout(()=>{
    // Si hay tabs de etapa en urbanización, activa el correcto
    const tab = document.getElementById('uest-btn-'+etapaId);
    if(tab) tab.click();
  }, 80);
}

// Dashboard: volver a la vista general desde el detalle de etapa
function goGenMain(){
  const det   = document.getElementById('gen-etapa-det');
  const cards = document.querySelectorAll('.etapa-row-card');
  if(det)   det.style.display = 'none';
  cards.forEach(c => c.style.display = '');
}

// Vivienda presupuesto: abrir modal de nuevo lote (con soporte de edición)
function openNuevoLoteMo(clave){
  const isEdit = !!clave;
  const lote   = isEdit ? lotes.find(l => l.clave === clave) : null;
  document.getElementById('mo-lote-title').textContent = isEdit ? 'Editar lote' : 'Agregar lote';
  document.getElementById('nl-clave').value   = lote?.clave  || '';
  document.getElementById('nl-etapa').value   = lote?.etapa  || activeEtapaId || 'E2';
  document.getElementById('nl-proto').value   = lote?.proto  || 'POSITANO';
  document.getElementById('nl-fi').value      = lote?.fi     || '';
  document.getElementById('nl-ff').value      = lote?.ff     || '';
  const delBtn = document.getElementById('nl-del');
  if(delBtn) delBtn.style.display = isEdit ? 'inline-flex' : 'none';
  openMo('mo-lote');
}

// ════════════════════════════════════════════════════════════════
// 📊 ELIMINAR PRESUPUESTO DE UN LOTE (sin eliminar el lote)
// ════════════════════════════════════════════════════════════════
// Descargar presupuesto de un lote como CSV
function descargarPresupuestoLote(loteClave){
  const catL = catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(loteClave));
  if(!catL){ toast('Sin presupuesto asignado'); return; }
  const lote = lotes.find(l=>l.clave===loteClave);
  const rows = catL.data;
  const header = 'Paquete,ClavePaquete,ClaveConcepto,Concepto,Unidad,Cantidad,PrecioUnitario,Importe';
  const csvRows = rows.map(r=>
    `"${r.paqueteNombre||r.paquete||''}","${r.paquete||''}","${r.clave||''}","${(r.concepto||'').replace(/"/g,'""')}","${r.unidad||''}",${r.cantidad||0},${r.precio||0},${((r.cantidad||0)*(r.precio||0)).toFixed(2)}`
  );
  const totImp = rows.reduce((a,r)=>a+(r.cantidad||0)*(r.precio||0),0);
  csvRows.push(`"TOTAL","","","","","","",${totImp.toFixed(2)}`);
  const csv = header+'\n'+csvRows.join('\n');
  const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const a = document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`Presupuesto_${loteClave}_${lote?.proto||''}.csv`;
  a.click(); URL.revokeObjectURL(a.href);
  toast(`Presupuesto ${loteClave} descargado`);
}

function eliminarPresupuestoLote(loteClave){
  const lote = lotes.find(l => l.clave === loteClave);
  if(!lote) return;
  
  const cat = catalogos.find(c => c.lotesAsignados && c.lotesAsignados.includes(loteClave));
  if(!cat){
    alert('Este lote no tiene presupuesto asignado');
    return;
  }
  
  if(!confirm(`¿Eliminar el presupuesto del lote ${loteClave}?\n\nLote: ${lote.clave}\nPresupuesto: ${cat.nombre}\n\n⚠️ El lote se mantendrá en el sistema`)) return;
  
  // Remover este lote del catálogo
  cat.lotesAsignados = cat.lotesAsignados.filter(c => c !== loteClave);
  
  // Si el catálogo no tiene más lotes, eliminarlo
  if(!cat.lotesAsignados.length){
    catalogos = catalogos.filter(c => c.id !== cat.id);
  }
  
  autoSave();
  renderPresupuesto();
  toast(`✅ Presupuesto eliminado de ${loteClave}`);
}

// ════════════════════════════════════════════════════════════════
// 📊 EDITAR/CAMBIAR PRESUPUESTO DE UN LOTE
// ════════════════════════════════════════════════════════════════
function openEditPresupuestoMo(loteClave){
  const lote = lotes.find(l => l.clave === loteClave);
  if(!lote) return;
  
  const catActual = catalogos.find(c => c.lotesAsignados && c.lotesAsignados.includes(loteClave));
  if(!catActual){
    alert('Este lote no tiene presupuesto asignado');
    return;
  }
  
  // Obtener catálogos disponibles para este prototipo
  const catsDisponibles = catalogos.filter(c => 
    c.proto === lote.proto || (lote.proto === 'POSITANO' && (c.proto === 'POSITANO A' || c.proto === 'POSITANO B'))
  );
  
  const optsHtml = catsDisponibles.map(c => `
    <option value="${c.id}" ${c.id === catActual.id ? 'selected' : ''}>
      ${c.nombre} (${c.data.length} conceptos)
    </option>
  `).join('');
  
  let mo = document.getElementById('mo-edit-presupuesto');
  if(!mo){
    mo = document.createElement('div');
    mo.id = 'mo-edit-presupuesto';
    mo.className = 'mo';
    mo.addEventListener('click', e => { if(e.target === mo) mo.classList.remove('open'); });
    document.body.appendChild(mo);
  }
  
  mo.innerHTML = `
  <div class="mo-box" style="max-width:440px">
    <div class="mo-title">Cambiar presupuesto — ${loteClave}</div>
    <div style="padding:20px;display:flex;flex-direction:column;gap:14px">
      <div>
        <div style="font-size:10px;color:var(--text3);font-weight:600;margin-bottom:6px;text-transform:uppercase">Lote</div>
        <input class="fi" type="text" value="${loteClave}" disabled style="opacity:0.6"/>
      </div>
      <div>
        <div style="font-size:10px;color:var(--text3);font-weight:600;margin-bottom:6px;text-transform:uppercase">Prototipo</div>
        <input class="fi" type="text" value="${lote.proto}" disabled style="opacity:0.6"/>
      </div>
      <div>
        <div style="font-size:10px;color:var(--text3);font-weight:600;margin-bottom:6px;text-transform:uppercase">Presupuesto actual</div>
        <select class="fi" id="epr-catlogo" style="cursor:pointer">
          ${optsHtml}
        </select>
      </div>
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:12px;font-size:9px;color:var(--text3);line-height:1.5">
        💡 <strong>Presupuesto actual:</strong> ${catActual.nombre}<br>
        <strong>Conceptos:</strong> ${catActual.data.length}<br>
        <strong>Total:</strong> $${fmtP(catActual.data.reduce((a,r) => a + r.cantidad * r.precio, 0))}
      </div>
    </div>
    <div class="mo-actions">
      <button class="btn btn-ghost btn-sm" onclick="closeMo('mo-edit-presupuesto')">Cancelar</button>
      <button class="btn btn-primary btn-sm" onclick="confirmarCambioPresupuesto('${loteClave}')">✓ Cambiar</button>
    </div>
  </div>
  `;
  
  mo.classList.add('open');
}

function confirmarCambioPresupuesto(loteClave){
  const nuevoId = document.getElementById('epr-catlogo').value;
  const lote = lotes.find(l => l.clave === loteClave);
  const catActual = catalogos.find(c => c.lotesAsignados && c.lotesAsignados.includes(loteClave));
  const catNuevo = catalogos.find(c => c.id === nuevoId);
  
  if(!lote || !catActual || !catNuevo){
    alert('Error: No se encontraron los datos necesarios');
    return;
  }
  
  if(catActual.id === catNuevo.id){
    alert('Debes seleccionar un presupuesto diferente');
    return;
  }
  
  // Remover lote del catálogo actual
  catActual.lotesAsignados = catActual.lotesAsignados.filter(c => c !== loteClave);
  if(!catActual.lotesAsignados.length){
    catalogos = catalogos.filter(c => c.id !== catActual.id);
  }
  
  // Agregar lote al nuevo catálogo
  if(!catNuevo.lotesAsignados.includes(loteClave)){
    catNuevo.lotesAsignados.push(loteClave);
  }
  
  closeMo('mo-edit-presupuesto');
  autoSave();
  renderPresupuesto();
  toast(`✅ Presupuesto de ${loteClave} actualizado a "${catNuevo.nombre}"`);
}
function openEtapasMo(){
  let mo = document.getElementById('mo-etapas-cfg');
  if(!mo){
    mo = document.createElement('div'); mo.id = 'mo-etapas-cfg'; mo.className = 'mo';
    mo.addEventListener('click', e => { if(e.target === mo) mo.classList.remove('open'); });
    document.body.appendChild(mo);
  }
  const opts = etapasViv.map(e => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
      <span style="font-family:var(--mono);font-size:11px;font-weight:600;color:var(--text);min-width:30px">${e.id}</span>
      <input class="fi" style="flex:1" value="${e.nombre||''}" onchange="etapasViv.find(x=>x.id==='${e.id}').nombre=this.value;autoSave();" placeholder="Nombre"/>
      <select class="fi" style="width:120px" onchange="etapasViv.find(x=>x.id==='${e.id}').estado=this.value;autoSave();renderDashboard();">
        <option value="activa" ${e.estado==='activa'?'selected':''}>Activa</option>
        <option value="inactiva" ${e.estado==='inactiva'?'selected':''}>Inactiva</option>
        <option value="terminada" ${e.estado==='terminada'?'selected':''}>Terminada</option>
      </select>
    </div>`).join('');
  mo.innerHTML = `<div class="mo-box" style="max-width:440px">
    <div class="mo-title">Configurar etapas — Vivienda</div>
    <div style="padding:14px 20px">${opts}</div>
    <div class="mo-actions">
      <button class="btn btn-ghost btn-sm" onclick="closeMo('mo-etapas-cfg')">Cerrar</button>
    </div>
  </div>`;
  mo.classList.add('open');
}

// Backup: exportar todo el estado como JSON descargable
function exportarDatos(){
  try{
    const snap = {
      contratos, estimaciones, urbPresConceptos, urbContratos, urbEstimaciones,
      urbProgramas, programas, presupuestoCuentas, egresosCuentas,
      lotesCompletos: lotes, etapasViv, egresosItems,
      catalogosTodos: catalogos,
      idCounters: { nContratoId, neId, npId, ncId, urbNeId, urbNcId },
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rivieri_backup_' + new Date().toISOString().slice(0,10) + '.json';
    a.click();
    toast('Backup descargado ✓');
  } catch(e){ alert('Error al exportar: ' + e.message); }
}

// Restaurar: importar estado desde archivo JSON de backup
function importarDatos(){
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = e => {
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try{
        const snap = JSON.parse(ev.target.result);
        if(!snap.contratos && !snap.egresosItems && !snap.urbPresConceptos){
          alert('Archivo no válido: no parece un backup de RIVIERI.'); return;
        }
        if(!confirm('¿Restaurar backup del ' + (snap.exportedAt||'fecha desconocida').slice(0,10) + '?\nSe reemplazarán todos los datos actuales.')) return;
        _applySnap(snap);
        autoSave();
        renderAll();
        renderDashboard();
        toast('Datos restaurados ✓');
      } catch(err){ alert('Error al leer backup: ' + err.message); }
    };
    reader.readAsText(file, 'UTF-8');
  };
  input.click();
}

// Botón de prueba de descarga (debug)
function testDescarga(){
  toast('Sistema de descargas OK ✓');
}

// ═════════════════════════════════════════════════════════════════════════════
// ══ EXPORTACIONES SIMPLIFICADAS ══════════════════════════════════════════════






// ══════════════════════════════════════════════════════════════════════════════
// EXPORTACIONES CON FORMATO VISUAL — usando MicroXLSX v2
// Colores y estructura idénticos a los archivos de referencia Python/openpyxl
// ══════════════════════════════════════════════════════════════════════════════

// ── Helpers de fecha ──────────────────────────────────────────────────────────
const _MESES=['enero','febrero','marzo','abril','mayo','junio',
  'julio','agosto','septiembre','octubre','noviembre','diciembre'];

function _fF(s){ // YYYY-MM-DD → DD/MM/YYYY
  if(!s||s==='—') return '—';
  try{const[y,m,d]=s.slice(0,10).split('-');return d+'/'+m+'/'+y;}catch{return s;}
}
function _hoy(){
  const d=new Date();
  return `${d.getDate()} de ${_MESES[d.getMonth()]} de ${d.getFullYear()}`;
}
function _fP(n){ // número a $1,234.56
  if(n==null) return '—';
  return n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
}

// ── Paleta de estilos compartida ──────────────────────────────────────────────
function _makeStyles(wb){
  const S=wb._styles;
  const thin={style:'thin',color:'FFC8D4EE'};
  const B={left:thin,right:thin,top:thin,bottom:thin};

  return {
    // Encabezados oscuros
    hdrLogo:  S.style({sz:16,bold:true,color:'4F8FFF',bg:'1A2030',align:'center',valign:'center',wrap:true,border:B}),
    hdrTitle: S.style({sz:14,bold:true,color:'E8EDF5',bg:'1A2030',align:'center',valign:'center',border:B}),
    hdrTitleSm:S.style({sz:13,bold:true,color:'E8EDF5',bg:'1A2030',align:'center',valign:'center',border:B}),
    hdrTitleXl:S.style({sz:11,bold:true,color:'E8EDF5',bg:'1A2030',align:'center',valign:'center',border:B}),
    subHdrL:  S.style({sz:9,bold:true,color:'8A96B0',bg:'232D40',align:'center',valign:'center',border:B}),
    subHdrM:  S.style({sz:9,color:'C8D4EE',bg:'232D40',align:'left',valign:'center',border:B}),
    subHdrR:  S.style({sz:8,color:'8A96B0',bg:'232D40',align:'right',valign:'center',border:B,italic:true}),
    // Secciones
    sec:  S.style({sz:9,bold:true,color:'E8EDF5',bg:'1A2030',align:'left',valign:'center',border:B}),
    // Filas de datos (info)
    lbl:  S.style({sz:9,bold:true,color:'555555',bg:'EAF0FB',align:'right',valign:'center',border:B}),
    val:  S.style({sz:10,bold:true,color:'222222',bg:'EAF0FB',align:'left',valign:'center',border:B}),
    valB: S.style({sz:10,bold:true,color:'4F8FFF',bg:'EAF0FB',align:'left',valign:'center',border:B}),
    valG: S.style({sz:10,bold:true,color:'2DD4A0',bg:'EAF0FB',align:'left',valign:'center',border:B}),
    valA: S.style({sz:10,bold:true,color:'F59E2A',bg:'EAF0FB',align:'left',valign:'center',border:B}),
    // Totales fila oscura
    totLbl:  S.style({sz:10,bold:true,color:'E8EDF5',bg:'1A2030',align:'right',valign:'center',border:B}),
    totW:    S.style({sz:11,bold:true,color:'FFFFFF',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    totG:    S.style({sz:11,bold:true,color:'2DD4A0',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    totA:    S.style({sz:10,bold:true,color:'F59E2A',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    totB:    S.style({sz:10,bold:true,color:'4F8FFF',bg:'1A2030',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    totGpct: S.style({sz:10,bold:true,color:'2DD4A0',bg:'1A2030',align:'center',valign:'center',border:B}),
    totLblSm:S.style({sz:9,bold:true,color:'E8EDF5',bg:'232D40',align:'right',valign:'center',border:B}),
    subTotA: S.style({sz:9,bold:true,color:'F59E2A',bg:'232D40',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    subTotB: S.style({sz:9,bold:true,color:'4F8FFF',bg:'232D40',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    subTotG: S.style({sz:9,bold:true,color:'2DD4A0',bg:'232D40',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    subTotGpct:S.style({sz:9,bold:true,color:'2DD4A0',bg:'232D40',align:'center',valign:'center',border:B}),
    subTotW: S.style({sz:9,bold:true,color:'FFFFFF',bg:'232D40',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    subTotTxt:S.style({sz:8,bold:true,color:'E8EDF5',bg:'232D40',align:'left',valign:'center',border:B}),
    subHdrCol:S.style({sz:8,bold:true,color:'E8EDF5',bg:'232D40',align:'center',valign:'center',border:B}),
    // Paquetes
    pqClave:  S.style({sz:8,bold:true,color:'E8EDF5',bg:'232D40',align:'center',valign:'center',border:B}),
    pqNombre: S.style({sz:8,bold:true,color:'E8EDF5',bg:'232D40',align:'left',valign:'center',border:B}),
    // Conceptos
    cLt:  S.style({sz:7,color:'222222',bg:'F0F4FA',align:'left',valign:'center',border:B}),
    cRt:  S.style({sz:7,color:'555555',bg:'F0F4FA',align:'right',valign:'center',border:B}),
    cRtB: S.style({sz:7,bold:true,color:'4F8FFF',bg:'F0F4FA',align:'center',valign:'center',border:B}),
    cRtA: S.style({sz:7,bold:true,color:'F59E2A',bg:'F0F4FA',align:'right',valign:'center',border:B}),
    cRtG: S.style({sz:7,bold:true,color:'2DD4A0',bg:'F0F4FA',align:'right',valign:'center',border:B}),
    cRtBl:S.style({sz:7,color:'4F8FFF',bg:'F0F4FA',align:'right',valign:'center',border:B}),
    cRtGr:S.style({sz:7,color:'888888',bg:'F0F4FA',align:'right',valign:'center',border:B}),
    // Alternas
    cLt2: S.style({sz:7,color:'222222',bg:'FFFFFF',align:'left',valign:'center',border:B}),
    cRt2: S.style({sz:7,color:'555555',bg:'FFFFFF',align:'right',valign:'center',border:B}),
    cRtA2:S.style({sz:7,bold:true,color:'F59E2A',bg:'FFFFFF',align:'right',valign:'center',border:B}),
    cRtBl2:S.style({sz:7,color:'4F8FFF',bg:'FFFFFF',align:'right',valign:'center',border:B}),
    cRtGr2:S.style({sz:7,color:'888888',bg:'FFFFFF',align:'right',valign:'center',border:B}),
    // Importes
    mxn:  S.style({sz:9,color:'222222',bg:'EAF0FB',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    mxnG: S.style({sz:10,bold:true,color:'2DD4A0',bg:'EAF0FB',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    mxnA: S.style({sz:9,color:'F59E2A',bg:'EAF0FB',align:'right',valign:'center',border:B,numFmt:'"$"#,##0.00'}),
    // Encabezados de columna en desglose
    dHdrPs:  S.style({sz:8,bold:true,color:'C8D4EE',bg:'1E2438',align:'center',valign:'center',border:B}),
    dHdrAn:  S.style({sz:8,bold:true,color:'8A96B0',bg:'1E283A',align:'center',valign:'center',border:B}),
    dHdrPe:  S.style({sz:8,bold:true,color:'F59E2A',bg:'1E2D20',align:'center',valign:'center',border:B}),
    dHdrAc:  S.style({sz:8,bold:true,color:'4F8FFF',bg:'1A2840',align:'center',valign:'center',border:B}),
    dHdrDi:  S.style({sz:8,bold:true,color:'2DD4A0',bg:'1A3020',align:'center',valign:'center',border:B}),
    dHdrAv:  S.style({sz:8,bold:true,color:'2DD4A0',bg:'1A2840',align:'center',valign:'center',border:B}),
    // Vacío con fondo
    empty1A: S.style({bg:'1A2030',border:B}),
    empty2A: S.style({bg:'232D40',border:B}),
    emptyLt: S.style({bg:'F0F4FA',border:B}),
    emptyWh: S.style({bg:'FFFFFF',border:B}),
    // Firmas
    firma:   S.style({sz:9,bold:true,color:'222222',align:'center',valign:'center',
      border:{bottom:{style:'medium',color:'FF444444'}}}),
    firmaRol:S.style({sz:8,color:'888888',align:'center',valign:'center',italic:true}),
    // Extra
    valG11: S.style({sz:11,bold:true,color:'2DD4A0',bg:'EAF0FB',align:'left',valign:'center',border:B}),
  };
}

// ── Encabezado común ──────────────────────────────────────────────────────────
// Retorna la fila donde empieza el contenido (R=5)
function _encabezado(ws, ST, titulo, sz_titulo){
  MicroXLSX.setRowHeight(ws,0,4); MicroXLSX.setRowHeight(ws,1,46); MicroXLSX.setRowHeight(ws,2,18); MicroXLSX.setRowHeight(ws,3,4);
  MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo);
  MicroXLSX.setCell(ws,1,4,titulo,sz_titulo||ST.hdrTitleSm);
  MicroXLSX.setCell(ws,2,1,'PROYECTO: RIVIERI',ST.subHdrL);
  MicroXLSX.setCell(ws,2,4,'Cabo San Lucas, Baja California Sur',ST.subHdrM);
  MicroXLSX.setCell(ws,2,11,_hoy().toUpperCase(),ST.subHdrR);
}

// ── Fila de sección ────────────────────────────────────────────────────────────
function _secRow(ws, ST, r, lbl, c1, c2, h){
  MicroXLSX.setRowHeight(ws,r,h||17);
  for(let c=c1;c<=c2;c++) MicroXLSX.setCell(ws,r,c,c===c1?'  '+lbl:'',ST.sec);
  MicroXLSX.merge(ws,`${colLtr2(c1+1)}${r+1}:${colLtr2(c2+1)}${r+1}`);
}

function colLtr2(n){let s='';while(n>0){s=String.fromCharCode(65+(n-1)%26)+s;n=Math.floor((n-1)/26);}return s;}
function adr(r,c){return colLtr2(c+1)+(r+1);}

// Fila info 2 columnas
function _row2(ws,ST,r,l1,v1,sv1, l2,v2,sv2, h, cols){
  // cols: [lc1,lc2, vc1,vc2, lc3,lc4, vc3,vc4]
  MicroXLSX.setRowHeight(ws,r,h||15);
  const [a,b,c,d,e,f,g,h2]=cols;
  MicroXLSX.setCell(ws,r,a,l1,ST.lbl); for(let i=a+1;i<=b;i++)MicroXLSX.setCell(ws,r,i,'',ST.lbl);
  MicroXLSX.merge(ws,`${adr(r,a)}:${adr(r,b)}`);
  MicroXLSX.setCell(ws,r,c,v1,sv1); for(let i=c+1;i<=d;i++)MicroXLSX.setCell(ws,r,i,'',sv1);
  MicroXLSX.merge(ws,`${adr(r,c)}:${adr(r,d)}`);
  if(l2!=null){
    MicroXLSX.setCell(ws,r,e,l2,ST.lbl); for(let i=e+1;i<=f;i++)MicroXLSX.setCell(ws,r,i,'',ST.lbl);
    MicroXLSX.merge(ws,`${adr(r,e)}:${adr(r,f)}`);
    MicroXLSX.setCell(ws,r,g,v2,sv2); for(let i=g+1;i<=h2;i++)MicroXLSX.setCell(ws,r,i,'',sv2);
    MicroXLSX.merge(ws,`${adr(r,g)}:${adr(r,h2)}`);
  }
}

function _sp(ws,r,h){MicroXLSX.setRowHeight(ws,r,h||4);}

// ════════════════════════════════════════════════════════════════════════════
// 1. CARÁTULA DE CONTRATO
// ════════════════════════════════════════════════════════════════════════════
function exportarCaratulaContrato(contratoId){
  try{
    const ct=contratos.find(c=>c.id===contratoId);
    if(!ct){toast('Contrato no encontrado');return;}
    const catData=getCatalogoPara(ct.lote,ct.proto||'POSITANO');
    const paqM={},paqN={};
    ct.paquetes.forEach(pq=>{
      const it=catData.filter(c=>c.paquete===pq);
      paqM[pq]=it.reduce((a,c)=>a+c.cantidad*c.precio,0);
      paqN[pq]=it[0]?.paqueteNombre||PAQUETE_ORDER.find(([p])=>p===pq)?.[1]||pq;
    });
    const monto=ct.monto||0, ant=parseFloat(ct.anticipo)||0, fg=ct.fg||5;
    const pct_a=monto>0?ant/monto*100:0;

    const wb=MicroXLSX.createWorkbook();
    const ST=_makeStyles(wb);
    const ws=MicroXLSX.addSheet(wb,'Carátula Contrato');
    // Anchos: A borde | B-M contenido | N borde (cols 0-13)
    [1.4,7,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,1.4].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));

    // Encabezado (rows 0-3)
    MicroXLSX.setRowHeight(ws,0,5);MicroXLSX.setRowHeight(ws,1,46);MicroXLSX.setRowHeight(ws,2,20);MicroXLSX.setRowHeight(ws,3,5);
    MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo); MicroXLSX.merge(ws,'B2:D2');
    MicroXLSX.setCell(ws,1,4,'CARÁTULA DE CONTRATO DE OBRA',ST.hdrTitle); MicroXLSX.merge(ws,'E2:M2');
    MicroXLSX.setCell(ws,2,1,'PROYECTO: RIVIERI',ST.subHdrL); MicroXLSX.merge(ws,'B3:D3');
    MicroXLSX.setCell(ws,2,4,'Cabo San Lucas, Baja California Sur',ST.subHdrM); MicroXLSX.merge(ws,'E3:I3');
    MicroXLSX.setCell(ws,2,9,_hoy().toUpperCase(),ST.subHdrR); MicroXLSX.merge(ws,'J3:M3');

    let R=4; // 0-based

    function sec(lbl){MicroXLSX.setRowHeight(ws,R,17);MicroXLSX.setCell(ws,R,1,'  '+lbl,ST.sec);MicroXLSX.merge(ws,`B${R+1}:M${R+1}`);R++;}
    function sp(h){MicroXLSX.setRowHeight(ws,R,h||4);R++;}
    function row2x(l1,v1,sv1,l2,v2,sv2,h){
      MicroXLSX.setRowHeight(ws,R,h||15);
      MicroXLSX.setCell(ws,R,1,l1,ST.lbl);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
      MicroXLSX.setCell(ws,R,4,v1,sv1);MicroXLSX.merge(ws,`E${R+1}:G${R+1}`);
      if(l2!=null){MicroXLSX.setCell(ws,R,7,l2,ST.lbl);MicroXLSX.merge(ws,`H${R+1}:J${R+1}`);
        MicroXLSX.setCell(ws,R,10,v2,sv2);MicroXLSX.merge(ws,`K${R+1}:M${R+1}`);}
      R++;
    }

    sec('DATOS DEL CONTRATO');
    row2x('N° Contrato:',ct.num,ST.valB,'Fecha de firma:',_fF(ct.fi),ST.val);
    row2x('Lote:',ct.lote,ST.valB,'Etapa:',ct.etapa||'Etapa 2',ST.val);
    row2x('Inicio de obra:',_fF(ct.fi),ST.val,'Fin estimado:',_fF(ct.ff),ST.val);
    sp();

    sec('DATOS DEL CONTRATISTA');
    MicroXLSX.setRowHeight(ws,R,17);
    MicroXLSX.setCell(ws,R,1,'Contratista:',ST.lbl);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,ct.contratista.toUpperCase(),ST.valG11);MicroXLSX.merge(ws,`E${R+1}:M${R+1}`);R++;
    row2x('RFC:',ct.rfc||'—',ST.val,'Alcance:',ct.alcance==='lote'?'Lote completo (A+B)':'Por unidad',ST.val);
    sp();

    sec('PAQUETES DE TRABAJO CONTRATADOS');
    MicroXLSX.setRowHeight(ws,R,13);
    MicroXLSX.setCell(ws,R,1,'Clave',ST.subHdrCol);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,'Nombre del paquete',ST.subHdrCol);MicroXLSX.merge(ws,`E${R+1}:I${R+1}`);
    MicroXLSX.setCell(ws,R,9,'Importe',ST.subHdrCol);MicroXLSX.merge(ws,`J${R+1}:M${R+1}`);
    R++;
    ct.paquetes.forEach((pq,i)=>{
      const bg=i%2===0?'F0F4FA':'FFFFFF';
      const sC=wb._styles.style({sz:9,bold:true,color:'4F8FFF',bg,align:'center',valign:'center',border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}}});
      const sN=wb._styles.style({sz:9,color:'222222',bg,align:'left',valign:'center',border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}}});
      const sI=wb._styles.style({sz:9,color:'222222',bg,align:'right',valign:'center',border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}},numFmt:'"$"#,##0.00'});
      MicroXLSX.setRowHeight(ws,R,13);
      MicroXLSX.setCell(ws,R,1,pq,sC);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
      MicroXLSX.setCell(ws,R,4,paqN[pq]||pq,sN);MicroXLSX.merge(ws,`E${R+1}:I${R+1}`);
      MicroXLSX.setCell(ws,R,9,paqM[pq]||0,sI);MicroXLSX.merge(ws,`J${R+1}:M${R+1}`);
      R++;
    });
    MicroXLSX.setRowHeight(ws,R,16);
    MicroXLSX.setCell(ws,R,1,'TOTAL CONTRATADO',ST.totLbl);MicroXLSX.merge(ws,`B${R+1}:I${R+1}`);
    MicroXLSX.setCell(ws,R,9,monto,ST.totG);MicroXLSX.merge(ws,`J${R+1}:M${R+1}`);R++;sp();

    sec('CONDICIONES ECONÓMICAS');
    row2x('Monto contratado:',monto,ST.mxnG,'IVA:','Exento (vivienda)',ST.val);
    if(ant>0) row2x('Anticipo pactado:',`$${_fP(ant)}  (${pct_a.toFixed(0)}%)`,ST.valA,'Fondo de garantía:',`${fg}%`,ST.val);
    MicroXLSX.setRowHeight(ws,R,13);
    MicroXLSX.setCell(ws,R,1,'Amortización:',ST.lbl);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,`El anticipo (${pct_a.toFixed(0)}%) se amortizará proporcionalmente en cada estimación.`,
      wb._styles.style({sz:9,color:'555555',bg:'EAF0FB',align:'left',valign:'center',wrap:true,border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}}}));
    MicroXLSX.merge(ws,`E${R+1}:M${R+1}`);R++;sp(8);

    // Firmas
    MicroXLSX.setRowHeight(ws,R,32);MicroXLSX.setRowHeight(ws,R+1,15);MicroXLSX.setRowHeight(ws,R+2,13);
    const firmas=[['CONTRATISTA',ct.contratista],['POR VELAS INVEST','Arq. Dulce Juárez']];
    const fpos=[[1,5],[7,11]];
    firmas.forEach(([rol,nom],[c1,c2])=>{
      for(let c=c1;c<=c2;c++) MicroXLSX.setCell(ws,R,c,'',ST.firma);
      MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+1}:${colLtr2(c2+1)}${R+1}`);
      MicroXLSX.setCell(ws,R+1,c1,nom,ST.val);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+2}:${colLtr2(c2+1)}${R+2}`);
      MicroXLSX.setCell(ws,R+2,c1,rol,ST.firmaRol);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+3}:${colLtr2(c2+1)}${R+3}`);
    });

    const fn=`CONTRATO_${ct.num.replace(/[^A-Z0-9]/gi,'_')}.xlsx`;
    downloadXLSX(wb,fn); toast('📄 '+fn); autoSave();
  }catch(e){console.error(e);alert('Error carátula contrato:\n'+e.message);}
}

// ════════════════════════════════════════════════════════════════════════════
// 2. SOLICITUD DE ANTICIPO
// ════════════════════════════════════════════════════════════════════════════
function exportarSolicitudAnticipo(contratoId){
  try{
    const ct=contratos.find(c=>c.id===contratoId);
    if(!ct||!ct.anticipo){toast('Sin anticipo');return;}
    const monto=ct.monto||0, ant=parseFloat(ct.anticipo)||0, pct_a=monto>0?ant/monto*100:0;
    const wb=MicroXLSX.createWorkbook(); const ST=_makeStyles(wb);
    const ws=MicroXLSX.addSheet(wb,'Solicitud Anticipo');
    [1.4,7,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,1.4].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));
    MicroXLSX.setRowHeight(ws,0,5);MicroXLSX.setRowHeight(ws,1,46);MicroXLSX.setRowHeight(ws,2,20);MicroXLSX.setRowHeight(ws,3,5);
    MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo);MicroXLSX.merge(ws,'B2:D2');
    MicroXLSX.setCell(ws,1,4,'SOLICITUD DE ANTICIPO',ST.hdrTitle);MicroXLSX.merge(ws,'E2:M2');
    MicroXLSX.setCell(ws,2,1,'PROYECTO: RIVIERI',ST.subHdrL);MicroXLSX.merge(ws,'B3:D3');
    MicroXLSX.setCell(ws,2,4,'Cabo San Lucas, Baja California Sur',ST.subHdrM);MicroXLSX.merge(ws,'E3:I3');
    MicroXLSX.setCell(ws,2,9,_hoy().toUpperCase(),ST.subHdrR);MicroXLSX.merge(ws,'J3:M3');
    let R=4;
    const sec=l=>{MicroXLSX.setRowHeight(ws,R,17);MicroXLSX.setCell(ws,R,1,'  '+l,ST.sec);MicroXLSX.merge(ws,`B${R+1}:M${R+1}`);R++;};
    const sp=(h)=>{MicroXLSX.setRowHeight(ws,R,h||4);R++;};
    const r2=(l1,v1,sv1,l2,v2,sv2)=>{
      MicroXLSX.setRowHeight(ws,R,14);
      MicroXLSX.setCell(ws,R,1,l1,ST.lbl);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
      MicroXLSX.setCell(ws,R,4,v1,sv1||ST.valB);MicroXLSX.merge(ws,`E${R+1}:G${R+1}`);
      if(l2){MicroXLSX.setCell(ws,R,7,l2,ST.lbl);MicroXLSX.merge(ws,`H${R+1}:J${R+1}`);
        MicroXLSX.setCell(ws,R,10,v2,sv2||ST.val);MicroXLSX.merge(ws,`K${R+1}:M${R+1}`);}
      R++;};
    sec('REFERENCIA DEL CONTRATO');
    r2('N° Contrato:',ct.num,ST.valB,'Fecha:',_fF(ct.fi),ST.val);
    r2('Lote:',ct.lote,ST.valB,'Etapa:',ct.etapa||'Etapa 2',ST.val);
    r2('Contratista:',ct.contratista,ST.val,'RFC:',ct.rfc||'—',ST.val);
    sp();
    sec('SOLICITUD DE ANTICIPO');
    const rf=(lbl,val,sv,h)=>{MicroXLSX.setRowHeight(ws,R,h||14);
      MicroXLSX.setCell(ws,R,1,lbl,sv==='tot'?ST.totLbl:ST.lbl);MicroXLSX.merge(ws,`B${R+1}:I${R+1}`);
      MicroXLSX.setCell(ws,R,9,val,sv==='tot'?ST.totG:sv==='amb'?ST.totA:ST.mxn);MicroXLSX.merge(ws,`J${R+1}:M${R+1}`);R++;};
    rf('Monto total contratado:',monto);
    MicroXLSX.setRowHeight(ws,R,14);
    MicroXLSX.setCell(ws,R,1,'Porcentaje de anticipo:',ST.lbl);MicroXLSX.merge(ws,`B${R+1}:I${R+1}`);
    MicroXLSX.setCell(ws,R,9,`${pct_a.toFixed(0)}%`,ST.valA);MicroXLSX.merge(ws,`J${R+1}:M${R+1}`);R++;
    // IVA calculation
    const _subExp=(est.items||[]).reduce((a,it)=>a+(it.monto||0),0);
    const _ivaAmtExp=_subExp*_ivaExp;
    const _totExp=_subExp+_ivaAmtExp;
    rf('SUBTOTAL (sin IVA):',_subExp,'num',16);
    rf(`IVA ${(_ivaExp*100).toFixed(0)}% (${_ivaExp===0?'Exento':'aplica'}):`,_ivaAmtExp,'amb',16);
    rf('TOTAL (con IVA):',_totExp,'num',16);
    rf('ANTICIPO SOLICITADO (sin IVA):',ant,'amb',16);
    rf('IVA (Exento — vivienda):',0);
    rf('TOTAL A PAGAR:',ant,'tot',18);
    sp();
    sec('CONDICIONES DE AMORTIZACIÓN');
    [`El anticipo equivale al ${pct_a.toFixed(0)}% del monto total contratado ($${_fP(monto)}).`,
     `El anticipo se amortizará al ${pct_a.toFixed(0)}% sobre el importe de cada estimación.`,
     'La amortización total quedará saldada al término de la obra.',
     'El contratista deberá presentar fianza de anticipo por el 100% del monto solicitado.',
     'El anticipo no genera intereses y es exclusivo para gastos directos de la obra.',
    ].forEach((txt,i)=>{
      const bg=i%2===0?'F0F4FA':'FFFFFF';
      const sc=wb._styles.style({sz:9,color:'555555',bg,align:'left',valign:'center',wrap:true,border:{left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}}});
      MicroXLSX.setRowHeight(ws,R,14);MicroXLSX.setCell(ws,R,1,txt,sc);MicroXLSX.merge(ws,`B${R+1}:M${R+1}`);R++;
    });
    sp(8);
    MicroXLSX.setRowHeight(ws,R,32);MicroXLSX.setRowHeight(ws,R+1,15);MicroXLSX.setRowHeight(ws,R+2,13);
    [['CONTRATISTA SOLICITANTE',ct.contratista,[1,5]],['AUTORIZA — VELAS INVEST','Arq. Dulce Juárez',[7,11]]].forEach(([rol,nom,[c1,c2]])=>{
      for(let c=c1;c<=c2;c++)MicroXLSX.setCell(ws,R,c,'',ST.firma);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+1}:${colLtr2(c2+1)}${R+1}`);
      MicroXLSX.setCell(ws,R+1,c1,nom,ST.val);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+2}:${colLtr2(c2+1)}${R+2}`);
      MicroXLSX.setCell(ws,R+2,c1,rol,ST.firmaRol);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+3}:${colLtr2(c2+1)}${R+3}`);
    });
    const fn=`ANTICIPO_${ct.num.replace(/[^A-Z0-9]/gi,'_')}.xlsx`;
    downloadXLSX(wb,fn);toast('💰 '+fn);autoSave();
  }catch(e){console.error(e);alert('Error anticipo:\n'+e.message);}
}

// ════════════════════════════════════════════════════════════════════════════
// 3. CARÁTULA DE ESTIMACIÓN
// ════════════════════════════════════════════════════════════════════════════
function exportarCaratulaEst(estId){
  try{
    const est=getEst(estId); if(!est){toast('Est. no encontrada');return;}
    const ct=contratos.find(c=>c.id===est.contratoId);
    const cat=getCatalogoPara(est.lote,est.proto||'POSITANO');
    const pqN={};PAQUETE_ORDER.forEach(([k,v])=>pqN[k]=v);
    cat.forEach(c=>{if(c.paqueteNombre)pqN[c.paquete]=c.paqueteNombre;});
    const M=cat.reduce((a,c)=>a+c.cantidad*c.precio,0);
    const E=cat.reduce((a,c)=>a+estGetEjec(est,c._id)*c.precio,0);
    const A=estimaciones.filter(e=>e.lote===est.lote&&e.num<est.num)
      .reduce((s,e)=>s+e.items.reduce((ss,it)=>{const c=cat.find(x=>x._id===it.cid);return ss+(c?it.cantEjec*c.precio:0);},0),0);
    const na=A+E, pe=M-na, pct_av=M>0?na/M*100:0;
    const pa=ct&&M>0?(parseFloat(ct.anticipo)||0)/M:0.45;
    const fg=(ct?.fg||5)/100;
    const am=E*pa, fg2=E*fg, sub=E-am-fg2;
    const iva=est.iva==='16'?0.16:0, ivl=est.iva==='16'?'IVA 16%':'Exento de IVA (vivienda)';
    const tot=sub*(1+iva);

    const wb=MicroXLSX.createWorkbook(); const ST=_makeStyles(wb);
    const ws=MicroXLSX.addSheet(wb,'Carátula');
    // 17 cols: A borde | B-Q contenido
    [1.4,5.4,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));

    MicroXLSX.setRowHeight(ws,0,5);MicroXLSX.setRowHeight(ws,1,46);MicroXLSX.setRowHeight(ws,2,20);MicroXLSX.setRowHeight(ws,3,5);
    MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo);MicroXLSX.merge(ws,'B2:D2');
    MicroXLSX.setCell(ws,1,4,'CARÁTULA DE ESTIMACIÓN DE AVANCE',ST.hdrTitleSm);MicroXLSX.merge(ws,'E2:Q2');
    MicroXLSX.setCell(ws,2,1,'PROYECTO: RIVIERI',ST.subHdrL);MicroXLSX.merge(ws,'B3:D3');
    MicroXLSX.setCell(ws,2,4,'Cabo San Lucas, Baja California Sur',ST.subHdrM);MicroXLSX.merge(ws,'E3:L3');
    MicroXLSX.setCell(ws,2,12,_hoy().toUpperCase(),ST.subHdrR);MicroXLSX.merge(ws,'M3:Q3');

    let R=4;
    const sec=l=>{MicroXLSX.setRowHeight(ws,R,17);MicroXLSX.setCell(ws,R,1,'  '+l,ST.sec);MicroXLSX.merge(ws,`B${R+1}:Q${R+1}`);R++;};
    const sp=(h)=>{MicroXLSX.setRowHeight(ws,R,h||4);R++;};
    const r2e=(l1,v1,sv1,l2,v2,sv2,h)=>{
      MicroXLSX.setRowHeight(ws,R,h||15);
      MicroXLSX.setCell(ws,R,1,l1,ST.lbl);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
      MicroXLSX.setCell(ws,R,4,v1,sv1);MicroXLSX.merge(ws,`E${R+1}:I${R+1}`);
      if(l2){MicroXLSX.setCell(ws,R,9,l2,ST.lbl);MicroXLSX.merge(ws,`J${R+1}:L${R+1}`);
        MicroXLSX.setCell(ws,R,12,v2,sv2);MicroXLSX.merge(ws,`M${R+1}:Q${R+1}`);}
      R++;};

    sec('IDENTIFICACIÓN DE LA ESTIMACIÓN');
    r2e('N° Estimación:','Estimación '+String(est.num).padStart(2,'0'),ST.valB,'N° Contrato:',ct?.num||'—',ST.valB);
    r2e('Lote / Especialidad:','POSITANO  '+est.lote,ST.val,'Contratista:',ct?.contratista||est.contratista||'—',ST.val);
    r2e('Periodo de obra:',_fF(est.fi)+'  al  '+_fF(est.ff),ST.val,'Fecha de elaboración:',_fF(est.ff||est.fi),ST.val);
    r2e('IVA aplicable:',ivl,ST.valG,'Avance acumulado:',`${pct_av.toFixed(1)}%`,ST.valB);
    sp();

    sec('IMPORTES DEL CONTRATO');
    MicroXLSX.setRowHeight(ws,R,13);
    MicroXLSX.setCell(ws,R,1,'',ST.empty1A);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,'IMPORTE CONTRATADO',ST.subHdrCol);MicroXLSX.merge(ws,`E${R+1}:G${R+1}`);
    MicroXLSX.setCell(ws,R,7,'ESTA ESTIMACIÓN',ST.subHdrCol);MicroXLSX.merge(ws,`H${R+1}:I${R+1}`);
    MicroXLSX.setCell(ws,R,9,'ACUMULADO',ST.subHdrCol);MicroXLSX.merge(ws,`J${R+1}:K${R+1}`);
    MicroXLSX.setCell(ws,R,11,'POR ESTIMAR',ST.subHdrCol);MicroXLSX.merge(ws,`L${R+1}:Q${R+1}`);R++;
    MicroXLSX.setRowHeight(ws,R,18);
    MicroXLSX.setCell(ws,R,1,'POSITANO '+est.lote,ST.subTotTxt);MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,M,ST.totW);MicroXLSX.merge(ws,`E${R+1}:G${R+1}`);
    MicroXLSX.setCell(ws,R,7,E,ST.totA);MicroXLSX.merge(ws,`H${R+1}:I${R+1}`);
    MicroXLSX.setCell(ws,R,9,na,ST.totB);MicroXLSX.merge(ws,`J${R+1}:K${R+1}`);
    MicroXLSX.setCell(ws,R,11,pe,ST.totG);MicroXLSX.merge(ws,`L${R+1}:Q${R+1}`);R++;sp();

    sec('RESUMEN FINANCIERO DE ESTA ESTIMACIÓN');
    [[`Importe estimado (bruto):`,E,ST.mxn,false],
     [`  Amortización anticipo (${(pa*100).toFixed(0)}%):`, -am,ST.mxn,false],
     [`  Fondo de garantía (${(fg*100).toFixed(0)}%):`, -fg2,ST.mxn,false],
     ['Subtotal:',sub,ST.mxn,true],[ivl+':',E*iva,ST.mxn,false],
     ['TOTAL A PAGAR:',tot,ST.totG,true],
    ].forEach(([lbl,val,sv,key])=>{
      const sTot=lbl.startsWith('TOTAL');
      MicroXLSX.setRowHeight(ws,R,sTot?17:14);
      const slbl=sTot?ST.totLbl:key?ST.totLblSm:ST.lbl;
      MicroXLSX.setCell(ws,R,1,lbl,slbl);MicroXLSX.merge(ws,`B${R+1}:J${R+1}`);
      MicroXLSX.setCell(ws,R,10,val,sTot?ST.totG:sv);MicroXLSX.merge(ws,`K${R+1}:Q${R+1}`);R++;
    });
    sp();

    sec('PAQUETES ESTIMADOS EN ESTA ESTIMACIÓN');
    MicroXLSX.setRowHeight(ws,R,22);
    [['CLAVE','B','B'],['PAQUETE','C','F'],['IMP. ANTERIOR','G','H'],['IMP. ESTIMACIÓN','I','J'],['IMP. ACUMULADO','K','L'],['DISPONIBLE','M','N'],['% AVANCE','O','Q']].forEach(([lbl,c1,c2])=>{
      MicroXLSX.setCell(ws,R,c1.charCodeAt(0)-65,lbl,ST.subHdrCol);
      if(c1!==c2)MicroXLSX.merge(ws,`${c1}${R+1}:${c2}${R+1}`);
    });R++;
    let tAn=0,tPe=0,tPs=0,tAc=0;
    PAQUETE_ORDER.forEach(([pq])=>{
      const items=cat.filter(c=>c.paquete===pq);
      const pe2=items.reduce((a,c)=>a+estGetEjec(est,c._id)*c.precio,0); if(pe2<=0)return;
      const ps=items.reduce((a,c)=>a+c.cantidad*c.precio,0);
      const an=items.reduce((a,c)=>a+estGetAcumAnt(est.id,c._id)*c.precio,0);
      const ac=an+pe2,pct=ps>0?ac/ps*100:0;
      tAn+=an;tPe+=pe2;tPs+=ps;tAc+=ac;
      MicroXLSX.setRowHeight(ws,R,14);
      MicroXLSX.setCell(ws,R,1,pq,ST.pqClave);
      MicroXLSX.setCell(ws,R,2,pqN[pq]||pq,ST.pqNombre);MicroXLSX.merge(ws,`C${R+1}:F${R+1}`);
      MicroXLSX.setCell(ws,R,6,an||null,ST.subTotW);MicroXLSX.merge(ws,`G${R+1}:H${R+1}`);
      MicroXLSX.setCell(ws,R,8,pe2,ST.subTotA);MicroXLSX.merge(ws,`I${R+1}:J${R+1}`);
      MicroXLSX.setCell(ws,R,10,ac,ST.subTotB);MicroXLSX.merge(ws,`K${R+1}:L${R+1}`);
      MicroXLSX.setCell(ws,R,12,Math.max(0,ps-ac),ST.subTotG);MicroXLSX.merge(ws,`M${R+1}:N${R+1}`);
      MicroXLSX.setCell(ws,R,14,`${pct.toFixed(1)}%`,pct>=95?ST.subTotG:pct>=50?ST.totB:ST.subTotA);MicroXLSX.merge(ws,`O${R+1}:Q${R+1}`);
      R++;
    });
    const gp=M>0?tAc/M*100:0;
    MicroXLSX.setRowHeight(ws,R,17);
    MicroXLSX.setCell(ws,R,1,'TOTAL PAQUETES ESTIMADOS',ST.totLbl);MicroXLSX.merge(ws,`B${R+1}:F${R+1}`);
    MicroXLSX.setCell(ws,R,6,tAn,ST.totW);MicroXLSX.merge(ws,`G${R+1}:H${R+1}`);
    MicroXLSX.setCell(ws,R,8,tPe,ST.totA);MicroXLSX.merge(ws,`I${R+1}:J${R+1}`);
    MicroXLSX.setCell(ws,R,10,tAc,ST.totB);MicroXLSX.merge(ws,`K${R+1}:L${R+1}`);
    MicroXLSX.setCell(ws,R,12,Math.max(0,M-tAc),ST.totG);MicroXLSX.merge(ws,`M${R+1}:N${R+1}`);
    MicroXLSX.setCell(ws,R,14,`${gp.toFixed(1)}%`,ST.totGpct);MicroXLSX.merge(ws,`O${R+1}:Q${R+1}`);R++;sp(8);

    MicroXLSX.setRowHeight(ws,R,30);MicroXLSX.setRowHeight(ws,R+1,15);MicroXLSX.setRowHeight(ws,R+2,13);
    const fp=[['Elaboró',est.elaboro||'',[1,5]],['Valida',est.valida||'',[6,9]],['Revisa',est.revisa||'',[10,12]],['Autoriza',est.autoriza||'',[13,16]]];
    fp.forEach(([rol,nom,[c1,c2]])=>{
      for(let c=c1;c<=c2;c++)MicroXLSX.setCell(ws,R,c,'',ST.firma);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+1}:${colLtr2(c2+1)}${R+1}`);
      MicroXLSX.setCell(ws,R+1,c1,nom,ST.val);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+2}:${colLtr2(c2+1)}${R+2}`);
      MicroXLSX.setCell(ws,R+2,c1,rol.toUpperCase(),ST.firmaRol);MicroXLSX.merge(ws,`${colLtr2(c1+1)}${R+3}:${colLtr2(c2+1)}${R+3}`);
    });

    const fn=`CARATULA_EST_${String(est.num).padStart(2,'0')}_${est.lote.replace(/[^A-Z0-9]/gi,'_')}.xlsx`;
    downloadXLSX(wb,fn);toast('📄 '+fn);autoSave();
  }catch(e){console.error(e);alert('Error carátula est:\n'+e.message);}
}


function exportarDesgloseContrato(contratoId){
  try {
    const ct = contratos.find(c => c.id === contratoId);
    if(!ct) {toast('Contrato no encontrado'); return;}
    
    const estsDelContrato = estimaciones.filter(e => e.contratoId === contratoId);
    if(!estsDelContrato.length) {toast('Sin estimaciones para este contrato'); return;}
    
    const catData = getCatalogoPara(ct.lote, ct.proto || 'POSITANO');
    const wb = MicroXLSX.createWorkbook();
    const ST = _makeStyles(wb);
    const ws = MicroXLSX.addSheet(wb, 'Desglose');
    
    [1.4, 7, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1.4].forEach((w,i) => MicroXLSX.setColWidth(ws, i, w));
    
    // Encabezado
    MicroXLSX.setRowHeight(ws, 0, 5);
    MicroXLSX.setRowHeight(ws, 1, 40);
    MicroXLSX.setRowHeight(ws, 2, 18);
    MicroXLSX.setRowHeight(ws, 3, 5);
    
    MicroXLSX.setCell(ws, 1, 1, 'DESGLOSE DE ESTIMACIONES', ST.hdrTitle);
    MicroXLSX.merge(ws, 'B2:M2');
    MicroXLSX.setCell(ws, 2, 1, `Contrato: ${ct.num} | Contratista: ${ct.contratista} | Lote: ${ct.lote}`, ST.subHdrL);
    MicroXLSX.merge(ws, 'B3:M3');
    
    let R = 4;
    const rowStyle = (h) => MicroXLSX.setRowHeight(ws, R, h);
    const mergeRow = (start, end) => MicroXLSX.merge(ws, `${start}${R+1}:${end}${R+1}`);
    
    rowStyle(16);
    MicroXLSX.setCell(ws, R, 1, 'Est.', ST.sec);
    MicroXLSX.setCell(ws, R, 2, 'Paquete', ST.sec);
    MicroXLSX.setCell(ws, R, 3, 'Concepto', ST.sec);
    MicroXLSX.setCell(ws, R, 4, 'Cant.', ST.sec);
    MicroXLSX.setCell(ws, R, 5, 'P.U.', ST.sec);
    MicroXLSX.setCell(ws, R, 6, 'Ejecutado', ST.sec);
    MicroXLSX.setCell(ws, R, 7, 'Subtotal', ST.sec);
    MicroXLSX.setCell(ws, R, 8, 'Acum.Ant', ST.sec);
    MicroXLSX.setCell(ws, R, 9, 'Est.Ant', ST.sec);
    MicroXLSX.setCell(ws, R, 10, 'Total Est', ST.sec);
    R++;
    
    let totalGeneral = 0;
    
    estsDelContrato.forEach((est, estIdx) => {
      const estNum = estIdx + 1;
      const estLabel = `EST ${estNum}`;
      const catFilt = est.paquetes && est.paquetes.length 
        ? catData.filter(c => est.paquetes.includes(c.paquete))
        : catData;
      
      let totalEst = 0;
      let primeraFila = true;
      
      est.items.forEach(item => {
        const cat = catFilt.find(c => c._id === item.cid);
        if(!cat) return;
        
        const cantidad = cat.cantidad || 0;
        const pu = cat.precio || 0;
        const ejecutado = item.cantEjec || 0;
        const subtotal = ejecutado * pu;
        const acumAnt = estGetAcumAnt(est.id, cat._id) || 0;
        const estAnterior = acumAnt * pu;
        const totalEst_item = subtotal + estAnterior;
        
        totalEst += totalEst_item;
        totalGeneral += subtotal;
        
        rowStyle(14);
        if(primeraFila) {
          MicroXLSX.setCell(ws, R, 1, estLabel, ST.val);
          primeraFila = false;
        }
        MicroXLSX.setCell(ws, R, 2, cat.paquete || '—', ST.val);
        MicroXLSX.setCell(ws, R, 3, cat.concepto || cat.nombre || '—', ST.val);
        MicroXLSX.setCell(ws, R, 4, cantidad, ST.valR);
        MicroXLSX.setCell(ws, R, 5, pu, ST.mxnR);
        MicroXLSX.setCell(ws, R, 6, ejecutado, ST.valR);
        MicroXLSX.setCell(ws, R, 7, subtotal, ST.mxnR);
        MicroXLSX.setCell(ws, R, 8, acumAnt, ST.valR);
        MicroXLSX.setCell(ws, R, 9, estAnterior, ST.mxnR);
        MicroXLSX.setCell(ws, R, 10, totalEst_item, ST.mxnG);
        R++;
      });
      
      if(totalEst > 0) {
        rowStyle(15);
        MicroXLSX.setCell(ws, R, 1, estLabel + ' TOTAL', ST.totLbl);
        mergeRow('B', 'I');
        MicroXLSX.setCell(ws, R, 10, totalEst, ST.totG);
        R++;
      }
      
      rowStyle(4);
      R++;
    });
    
    // Total general
    rowStyle(16);
    MicroXLSX.setCell(ws, R, 1, 'TOTAL FACTURADO', ST.totLbl);
    mergeRow('B', 'I');
    MicroXLSX.setCell(ws, R, 10, totalGeneral, ST.totG);
    
    const fn = `DESGLOSE_${ct.num.replace(/[^A-Z0-9]/gi,'_')}.xlsx`;
    downloadXLSX(wb, fn);
    toast('📊 ' + fn);
    autoSave();
  } catch(e) {
    console.error(e);
    alert('Error desglose:\n' + e.message);
  }
}

function _egresoCuentaOptions(selected=''){
  const opts=CATALOGO_CUENTAS.map(c=>`${c.clave} · ${c.nombre}`);
  return ['<option value="">Selecciona cuenta</option>', ...[...new Set(opts)].map(v=>`<option value="${_urbEsc(v)}" ${v===selected?'selected':''}>${_urbEsc(v)}</option>`)].join('');
}
function _egresoLoteOptions(selected=''){
  const opts=lotes
    .slice()
    .sort((a,b)=>String(a.clave||'').localeCompare(String(b.clave||''), 'es', {numeric:true}))
    .map(l=>{
      const label=`${l.clave} · ${l.proto||'Sin prototipo'} · ${etapaNombre(l.etapa)||'Sin etapa'}`;
      return `<option value="${_urbEsc(l.clave)}" ${l.clave===selected?'selected':''}>${_urbEsc(label)}</option>`;
    });
  return ['<option value="">No asignado a lote</option>', ...opts].join('');
}
function _egresoStatusLabel(v){
  return v==='pagado'?'Pagado':v==='ordenado'?'Ordenado':'Pendiente';
}
function _egresoStatusBadge(v){
  const bg=v==='pagado'?'var(--accent2)':v==='ordenado'?'var(--accent)':'var(--accent3)';
  return `<span style="display:inline-flex;padding:2px 8px;border-radius:999px;font-size:9px;background:color-mix(in srgb, ${bg} 12%, transparent);color:${bg};font-weight:700">${_egresoStatusLabel(v)}</span>`;
}
function catSelProto(){ catRender(); }
function catExpand(){ catRender(); }
function catToggle(){ catRender(); }
function catBuildFilters(){
  const fp=document.getElementById('cat-fp');
  const fu=document.getElementById('cat-fu');
  if(fp){
    const cur=fp.value;
    const cuentas=[...new Set(egresosItems.map(r=>r.cuenta).filter(Boolean))].sort();
    fp.innerHTML='<option value="">Todas las cuentas</option>'+cuentas.map(c=>`<option value="${_urbEsc(c)}">${_urbEsc(c)}</option>`).join('');
    fp.value=cuentas.includes(cur)?cur:'';
  }
  if(fu){
    const cur=fu.value;
    const statuses=['pendiente','ordenado','pagado'];
    fu.innerHTML='<option value="">Todos los estatus</option>'+statuses.map(s=>`<option value="${s}">${_egresoStatusLabel(s)}</option>`).join('');
    fu.value=statuses.includes(cur)?cur:'';
  }
}
function catGetFiltered(){
  const q=(document.getElementById('cat-q')?.value||'').toLowerCase();
  const cuenta=document.getElementById('cat-fp')?.value||'';
  const status=document.getElementById('cat-fu')?.value||'';
  return egresosItems.filter(r=>{
    const hay=!q||[r.clave,r.concepto,r.proveedor,r.cuenta,r.lote].some(v=>String(v||'').toLowerCase().includes(q));
    return hay && (!cuenta||r.cuenta===cuenta) && (!status||r.status===status);
  }).map(r=>({...r, importe:(r.importe!=null?r.importe:(r.cantidad||0)*(r.precio||0))}));
}
function catRow(r){
  const st=r.status||'pendiente';
  let wfBtn='';
  if(st==='pendiente'){
    wfBtn=`<button style="font-size:9px;padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent);color:var(--accent);cursor:pointer;white-space:nowrap" onclick="event.stopPropagation();catMarkOrdenado('${r.id}')">Ordenar →</button>`;
  } else if(st==='ordenado'){
    wfBtn=`<button style="font-size:9px;padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent2) 35%,transparent);background:color-mix(in srgb,var(--accent2) 10%,transparent);color:var(--accent2);cursor:pointer;white-space:nowrap" onclick="event.stopPropagation();openPagoMo('${r.id}')">Registrar pago →</button>`;
  } else {
    const tip=r.fechaPago?`Pagado ${r.fechaPago}${r.refPago?' · '+r.refPago:''}${r.bancoPago?' · '+r.bancoPago:''}`:'';
    wfBtn=`<span style="font-size:9px;color:var(--accent2);font-family:var(--mono);font-weight:700" title="${tip}">✓ Liquidado</span>`;
  }
  return `<tr>
    <td class="td-clave">${_urbEsc(r.clave||'—')}</td>
    <td style="font-size:10px;color:var(--text)">${_urbEsc(r.concepto||'—')}</td>
    <td style="font-size:10px;color:var(--text2)">${_urbEsc(r.proveedor||'—')}</td>
    <td style="font-size:10px;color:var(--text2)">${_urbEsc(r.cuenta||'—')}</td>
    <td style="font-size:10px;color:var(--text2)">${_urbEsc(r.lote||'—')}</td>
    <td class="td-r td-mono">${fmtP(r.importe||0)}</td>
    <td>${_egresoStatusBadge(st)}</td>
    <td style="white-space:nowrap">${wfBtn}</td>
    <td><button class="btn btn-ghost btn-sm" style="font-size:10px" onclick="event.stopPropagation();exportOrdenCompra('${r.id}')" title="Descargar orden de compra">OC</button></td>
    <td><button class="edit-btn" onclick="catEditMo('${r.id}')" title="Editar egreso">✎</button></td>
    <td><button class="edit-btn" style="color:var(--accent3)${st==='pagado'?';opacity:.3;cursor:not-allowed':';opacity:.7'}" onclick="event.stopPropagation();${st==='pagado'?'return;':''}" ${st==='pagado'?'disabled':''} onmousedown="if(event.target.disabled)event.preventDefault();else catDelDirect('${r.id}')" title="${st==='pagado'?'⛔ No se pueden eliminar egresos pagados':'Eliminar este egreso (no se puede deshacer)'}">🗑️</button></td>
  </tr>`;
}
function catRender(){
  // Render módulo EGRESOS (nuevo)
  renderEgresos();
}
function catExport(){
  const rows=catGetFiltered();
  let csv='Clave,Concepto,Proveedor,Cuenta,Lote,Unidad,Cantidad,PrecioUnitario,Importe,Estatus\n';
  rows.forEach(r=>{ csv+=`"${r.clave||''}","${(r.concepto||'').replace(/"/g,'""')}","${(r.proveedor||'').replace(/"/g,'""')}","${(r.cuenta||'').replace(/"/g,'""')}","${(r.lote||'').replace(/"/g,'""')}","${r.unidad||''}",${r.cantidad||0},${r.precio||0},${(r.importe||0).toFixed(2)},"${r.status||'pendiente'}"\n`; });
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='egresos_rivieri.csv';
  a.click();
}
function openCatMo(){
  editingCatId=null;
  document.getElementById('mc-title').textContent='Nuevo egreso';
  document.getElementById('mc-del').style.display='none';
  document.getElementById('mc-clave').value=`EGR-${String(egresosItems.length+1).padStart(3,'0')}`;
  document.getElementById('mc-desc').value='';
  document.getElementById('mc-prov').value='';
  document.getElementById('mc-cuenta').innerHTML=_egresoCuentaOptions('');
  document.getElementById('mc-lote').innerHTML=_egresoLoteOptions('');
  document.getElementById('mc-unidad').value='PZA';
  document.getElementById('mc-cant').value='';
  document.getElementById('mc-precio').value='';
  document.getElementById('mc-status').value='pendiente';
  updMcImp();
  openMo('mo-concepto');
}
function catEditMo(id){
  const row=egresosItems.find(x=>x.id===id); if(!row) return;
  editingCatId=id;
  document.getElementById('mc-title').textContent='Editar egreso';
  document.getElementById('mc-del').style.display='inline-flex';
  document.getElementById('mc-clave').value=row.clave||'';
  document.getElementById('mc-desc').value=row.concepto||'';
  document.getElementById('mc-prov').value=row.proveedor||'';
  document.getElementById('mc-cuenta').innerHTML=_egresoCuentaOptions(row.cuenta||'');
  document.getElementById('mc-lote').innerHTML=_egresoLoteOptions(row.lote||'');
  document.getElementById('mc-unidad').value=row.unidad||'';
  document.getElementById('mc-cant').value=row.cantidad||0;
  document.getElementById('mc-precio').value=row.precio||0;
  document.getElementById('mc-status').value=row.status||'pendiente';
  updMcImp();
  openMo('mo-concepto');
}
function catSave(){
  const clave=document.getElementById('mc-clave').value.trim();
  const concepto=document.getElementById('mc-desc').value.trim();
  const proveedor=document.getElementById('mc-prov').value.trim();
  const cuenta=document.getElementById('mc-cuenta').value;
  const lote=document.getElementById('mc-lote').value||'';
  const unidad=document.getElementById('mc-unidad').value.trim();
  const cantidad=parseFloat(document.getElementById('mc-cant').value)||0;
  const precio=parseFloat(document.getElementById('mc-precio').value)||0;
  const status=document.getElementById('mc-status').value||'pendiente';
  if(!clave||!concepto||!proveedor||!cuenta){ alert('Completa clave, concepto, proveedor y cuenta.'); return; }
  const payload={id:editingCatId||('EGR'+(ncId++)), clave, concepto, proveedor, cuenta, lote, unidad, cantidad, precio, importe:cantidad*precio, status, fecha:new Date().toISOString().slice(0,10)};
  if(editingCatId){
    const i=egresosItems.findIndex(x=>x.id===editingCatId);
    if(i>=0) egresosItems[i]=payload;
  }else{
    egresosItems.push(payload);
  }
  closeMo('mo-concepto');
  autoSave();
  catRender();
  toast('Egreso guardado');
}
function catDel(){
  if(!editingCatId) return;
  const row=egresosItems.find(x=>x.id===editingCatId);
  if(!row) return;
  
  // VALIDACIÓN 1: No permitir eliminar egresos pagados
  if(row.status==='pagado'){
    toast('❌ No se pueden eliminar egresos pagados. Contacta administración si es necesario.');
    return;
  }
  
  // VALIDACIÓN 2: Construir mensaje personalizado
  let msg=`¿Eliminar egreso "${row.clave||'—'}"?`;
  if(row.status==='ordenado'){
    msg+=`\n\n⚠️ Este egreso está marcado como "Ordenado".\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  egresosItems=egresosItems.filter(x=>x.id!==editingCatId);
  editingCatId=null;
  closeMo('mo-concepto');
  autoSave();
  catRender();
  toast('✅ Egreso eliminado');
}

// ── FLUJO DE ESTATUS ──────────────────────────────────────────────────────
function catDelDirect(id){
  const row=egresosItems.find(x=>x.id===id);
  if(!row) return;
  
  // VALIDACIÓN 1: No permitir eliminar egresos pagados
  if(row.status==='pagado'){
    toast('❌ No se pueden eliminar egresos pagados. Contacta administración si es necesario.');
    return;
  }
  
  // VALIDACIÓN 2: Construir mensaje personalizado
  let msg=`¿Eliminar egreso "${row.clave||'—'} · ${row.concepto||'—'}"?`;
  if(row.status==='ordenado'){
    msg+=`\n\n⚠️ Está marcado como "Ordenado" (importe: ${fmtP(row.importe||0)}).\nEsta acción no se puede deshacer.`;
  }
  
  if(!confirm(msg)) return;
  
  // ELIMINACIÓN
  egresosItems=egresosItems.filter(x=>x.id!==id);
  autoSave();
  catRender();
  if(presLoteActivo) renderPresLoteDet(presLoteActivo);
  toast('✅ Egreso eliminado');
}
function catMarkOrdenado(id){
  const row=egresosItems.find(x=>x.id===id); if(!row) return;
  if(!confirm(`¿Marcar "${row.clave}" como Ordenado?\nIndica que la orden fue emitida al proveedor.`)) return;
  row.status='ordenado';
  row.fechaOrden=new Date().toISOString().slice(0,10);
  autoSave(); catRender(); toast('Marcado como Ordenado');
}
let _pagoId=null;
function openPagoMo(id){
  const row=egresosItems.find(x=>x.id===id); if(!row) return;
  _pagoId=id;
  document.getElementById('mp-clave').textContent=row.clave||'—';
  document.getElementById('mp-concepto').textContent=row.concepto||'—';
  document.getElementById('mp-proveedor').textContent=row.proveedor||'—';
  document.getElementById('mp-importe').textContent=fmtP(row.importe||0);
  document.getElementById('mp-fecha').value=new Date().toISOString().slice(0,10);
  document.getElementById('mp-ref').value=row.refPago||'';
  document.getElementById('mp-banco').value=row.bancoPago||'';
  document.getElementById('mp-notas').value=row.notasPago||'';
  openMo('mo-pago');
}
function confirmarPago(){
  if(!_pagoId) return;
  const fecha=document.getElementById('mp-fecha').value;
  const ref=document.getElementById('mp-ref').value.trim();
  const banco=document.getElementById('mp-banco').value.trim();
  const notas=document.getElementById('mp-notas').value.trim();
  if(!fecha){ alert('Selecciona la fecha de pago.'); return; }
  if(!ref){ alert('Ingresa la referencia o número de transferencia.'); return; }
  const row=egresosItems.find(x=>x.id===_pagoId); if(!row) return;
  row.status='pagado'; row.fechaPago=fecha; row.refPago=ref; row.bancoPago=banco; row.notasPago=notas;
  _pagoId=null;
  closeMo('mo-pago');
  autoSave(); catRender(); toast('Pago registrado ✓');
}
function openCatUpload(){
  pendingEgresosData=null;
  document.getElementById('cu-nombre').value='';
  document.getElementById('cu-label').textContent='Arrastra el CSV o haz clic';
  document.getElementById('cu-preview').style.display='none';
  document.getElementById('cu-confirm').disabled=true;
  document.getElementById('cu-confirm').style.opacity='.5';
  document.getElementById('cu-file').value='';
  openMo('mo-cat-upload');
}
function handleCuFile(file){
  if(!file) return;
  document.getElementById('cu-label').textContent='📄 '+file.name;
  const r=new FileReader();
  r.onload=e=>parseCuCSV(e.target.result);
  r.readAsText(file,'UTF-8');
}
function parseCuCSV(text){
  if(text.charCodeAt(0)===0xFEFF) text=text.slice(1);
  const lines=text.split(/\r?\n/).filter(l=>l.trim());
  if(!lines.length){ showCuErr('Archivo vacío'); return; }
  const headers=lines[0].split(',').map(h=>h.trim());
  const req=['Clave','Concepto','Proveedor','Cuenta','Unidad','Cantidad','PrecioUnitario'];
  const miss=req.filter(h=>!headers.includes(h));
  if(miss.length){ showCuErr('Faltan columnas: '+miss.join(', ')); return; }
  const idx={}; headers.forEach((h,i)=>idx[h]=i);
  const rows=[];
  for(let i=1;i<lines.length;i++){
    const cols=splitCSV(lines[i]); if(cols.length<headers.length) continue;
    const cantidad=parseFloat(cols[idx['Cantidad']])||0;
    const precio=parseFloat(cols[idx['PrecioUnitario']])||0;
    rows.push({
      id:'EGR'+(ncId++),
      clave:(cols[idx['Clave']]||'').trim(),
      concepto:(cols[idx['Concepto']]||'').trim(),
      proveedor:(cols[idx['Proveedor']]||'').trim(),
      cuenta:(cols[idx['Cuenta']]||'').trim(),
      lote:(idx['Lote']!==undefined?(cols[idx['Lote']]||'').trim():''),
      unidad:(cols[idx['Unidad']]||'').trim(),
      cantidad, precio,
      importe:cantidad*precio,
      status:((idx['Estatus']!==undefined?cols[idx['Estatus']]:'pendiente')||'pendiente').trim().toLowerCase(),
      fecha:new Date().toISOString().slice(0,10)
    });
  }
  if(!rows.length){ showCuErr('Sin filas válidas'); return; }
  pendingEgresosData=rows;
  const total=rows.reduce((a,r)=>a+(r.importe||0),0);
  const prev=document.getElementById('cu-preview');
  prev.style.display='block';
  prev.innerHTML=`✓ ${rows.length} egresos · <strong style="color:var(--accent2)">${fmtP(total)}</strong>`;
  document.getElementById('cu-confirm').disabled=false;
  document.getElementById('cu-confirm').style.opacity='1';
}
function showCuErr(msg){
  const p=document.getElementById('cu-preview');
  p.style.display='block';
  p.textContent='⚠ '+msg;
  document.getElementById('cu-confirm').disabled=true;
  document.getElementById('cu-confirm').style.opacity='.5';
}
function confirmCatUpload(){
  if(!pendingEgresosData?.length) return;
  egresosItems.push(...pendingEgresosData.map(r=>({...r,carga:document.getElementById('cu-nombre').value.trim()})));
  closeMo('mo-cat-upload');
  pendingEgresosData=null;
  autoSave();
  catRender();
  toast('Egresos cargados');
}
function exportOrdenCompra(id){
  const row = egresosItems.find(x=>x.id===id); 
  if(!row){ toast('Egreso no encontrado'); return; }
  try{
    const wb = MicroXLSX.createWorkbook();
    const ST = _makeStyles(wb);
    const ws = MicroXLSX.addSheet(wb,'OrdenCompra');
    // Definir anchos de columna estructurados
    [1.4, 12, 18, 12, 12, 12, 12, 12, 1.4].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));

    MicroXLSX.setRowHeight(ws,0,5);
    MicroXLSX.setRowHeight(ws,1,46);
    MicroXLSX.setRowHeight(ws,2,20);
    MicroXLSX.setRowHeight(ws,3,5);

    // Encabezados
    MicroXLSX.setCell(ws,1,1,'VELAS\nINVEST',ST.hdrLogo); MicroXLSX.merge(ws,'B2:C2');
    MicroXLSX.setCell(ws,1,3,'ORDEN DE COMPRA',ST.hdrTitle); MicroXLSX.merge(ws,'D2:H2');
    MicroXLSX.setCell(ws,2,1,'Proyecto: RIVIERI',ST.subHdrL); MicroXLSX.merge(ws,'B3:C3');
    MicroXLSX.setCell(ws,2,3,'Cabo San Lucas, B.C.S.',ST.subHdrM); MicroXLSX.merge(ws,'D3:E3');
    MicroXLSX.setCell(ws,2,5,row.fecha||new Date().toISOString().slice(0,10),ST.subHdrR); MicroXLSX.merge(ws,'F3:H3');

    let R = 4;
    const sec = l => {MicroXLSX.setRowHeight(ws,R,17);MicroXLSX.setCell(ws,R,1,'  '+l,ST.sec);MicroXLSX.merge(ws,`B${R+1}:H${R+1}`);R++;};
    const sp = (h) => {MicroXLSX.setRowHeight(ws,R,h||4);R++;};

    sec('DATOS DE LA ORDEN');
    MicroXLSX.setRowHeight(ws,R,15);
    MicroXLSX.setCell(ws,R,1,'Folio / Clave:',ST.lbl); MicroXLSX.setCell(ws,R,2,row.clave||row.id,ST.valB); MicroXLSX.merge(ws,`C${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,'Estatus:',ST.lbl); MicroXLSX.setCell(ws,R,5,(row.status||'pendiente').toUpperCase(),ST.val); MicroXLSX.merge(ws,`F${R+1}:H${R+1}`); R++;

    MicroXLSX.setRowHeight(ws,R,15);
    MicroXLSX.setCell(ws,R,1,'Proveedor:',ST.lbl); MicroXLSX.setCell(ws,R,2,row.proveedor,ST.valG11); MicroXLSX.merge(ws,`C${R+1}:H${R+1}`); R++;

    MicroXLSX.setRowHeight(ws,R,15);
    MicroXLSX.setCell(ws,R,1,'Cuenta asig.:',ST.lbl); MicroXLSX.setCell(ws,R,2,row.cuenta,ST.val); MicroXLSX.merge(ws,`C${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,'Lote destino:',ST.lbl); MicroXLSX.setCell(ws,R,5,row.lote||'NO ASIGNADO (Gasto Gral)',ST.val); MicroXLSX.merge(ws,`F${R+1}:H${R+1}`); R++;
    sp();

    sec('DETALLE DEL EGRESO');
    MicroXLSX.setRowHeight(ws,R,15);
    MicroXLSX.setCell(ws,R,1,'Concepto',ST.subHdrCol); MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,'Unidad',ST.subHdrCol);
    MicroXLSX.setCell(ws,R,5,'Cantidad',ST.subHdrCol);
    MicroXLSX.setCell(ws,R,6,'P. Unitario',ST.subHdrCol);
    MicroXLSX.setCell(ws,R,7,'Importe',ST.subHdrCol); R++;

    MicroXLSX.setRowHeight(ws,R,20);
    MicroXLSX.setCell(ws,R,1,row.concepto,ST.val); MicroXLSX.merge(ws,`B${R+1}:D${R+1}`);
    MicroXLSX.setCell(ws,R,4,row.unidad,ST.val);
    MicroXLSX.setCell(ws,R,5,row.cantidad||0,ST.val);
    MicroXLSX.setCell(ws,R,6,row.precio||0,ST.mxn);
    MicroXLSX.setCell(ws,R,7,row.importe||0,ST.mxnG); R++;
    sp();

    MicroXLSX.setRowHeight(ws,R,17);
    MicroXLSX.setCell(ws,R,1,'TOTAL ORDEN DE COMPRA',ST.totLbl); MicroXLSX.merge(ws,`B${R+1}:F${R+1}`);
    MicroXLSX.setCell(ws,R,6,row.importe||0,ST.totG); MicroXLSX.merge(ws,`G${R+1}:H${R+1}`); R++;
    
    sp(16);
    MicroXLSX.setRowHeight(ws,R,32);MicroXLSX.setRowHeight(ws,R+1,15);MicroXLSX.setRowHeight(ws,R+2,13);
    // Firmas
    MicroXLSX.setCell(ws,R,4,'',ST.firma); MicroXLSX.merge(ws,`E${R+1}:F${R+1}`);
    MicroXLSX.setCell(ws,R+1,4,'Autorización de Gasto',ST.val); MicroXLSX.merge(ws,`E${R+2}:F${R+2}`);
    MicroXLSX.setCell(ws,R+2,4,'VELAS INVEST',ST.firmaRol); MicroXLSX.merge(ws,`E${R+3}:F${R+3}`);

    downloadXLSX(wb,`OC_${(row.clave||row.id).replace(/[^A-Z0-9_-]/gi,'_')}.xlsx`);
  }catch(e){
    console.error(e);
    alert('Error al exportar orden de compra: '+e.message);
  }
}

// ── CARGA DE CATÁLOGO DE PRESUPUESTO POR CSV ─────────────────────────────────
let puPendingData = null;
let puLoadedData = null;    // CSV cargado en vivienda - para descargar
let urbLoadedData = null;   // CSV cargado en urbanización - para descargar

// ════════════════════════════════════════════════════════════════════════════════
// PLANTAS Y DESGLOSE POR MODELO
// ════════════════════════════════════════════════════════════════════════════════

// Modelos que se dividen en plantas A y B
const MODELOS_CON_DIVISION = ['POSITANO'];

// Función para mostrar/ocultar selector de planta
function updatePlantaSelector(){
  const loteValue = document.getElementById('ct-lote').value;
  const lote = lotes.find(l => l.clave === loteValue);
  const plantaDiv = document.getElementById('ct-planta-div');
  const plantaSelect = document.getElementById('ct-planta');
  
  if(!lote || !plantaDiv || !plantaSelect) return;
  
  const modelo = lote.proto;
  const tieneDiv = MODELOS_CON_DIVISION.includes(modelo);
  
  // Mostrar/ocultar selector
  plantaDiv.style.display = tieneDiv ? 'block' : 'none';
  
  // Resetear a "completa"
  plantaSelect.value = 'completa';
}

// Calcular gasto por planta de un lote
function deleteContratoWithValidation(contratoId, num, lote){
  const ests = estimaciones.filter(e => e.contratoId === contratoId);
  
  if(ests.length > 0){
    alert(`⚠️ No se puede eliminar el contrato "${num} — ${lote}".\n\nTiene ${ests.length} estimación(es) asociada(s).\n\nPrimero elimina las estimaciones y luego podrás eliminar el contrato.`);
    return;
  }
  
  if(confirm(`¿Eliminar contrato "${num} — ${lote}"?\n\nEsta acción no se puede deshacer.`)){
    contratos = contratos.filter(c => c.id !== contratoId);
    autoSave();
    renderEstimaciones();
    toast('✅ Contrato eliminado');
  }
}

// Calcular gasto por planta de un lote
function loteEjecPorPlanta(clave, proto){
  const es = estimaciones.filter(e => {
    const c = contratos.find(ct => ct.id === e.contratoId);
    return c && c.lote === clave;
  });
  
  const cts = contratos.filter(c => c.lote === clave);
  
  const result = {
    total: 0,
    completa: 0,
    a: 0,
    b: 0,
    solario: 0
  };
  
  // Sumar por estimaciones
  es.forEach(e => {
    const cant = (e.desglose || []).reduce((s, d) => s + (d.ejecutado || 0), 0);
    const monto = (e.desglose || []).reduce((s, d) => s + (d.ejecutado || 0) * (d.precio || 0), 0);
    const planta = e.planta || 'completa';
    
    if(planta === 'completa'){
      result.completa += monto;
      if(MODELOS_CON_DIVISION.includes(proto)){
        result.a += monto * 0.55;
        result.b += monto * 0.45;
      }
    } else if(planta === 'a'){
      result.a += monto;
    } else if(planta === 'b'){
      result.b += monto;
    } else if(planta === 'solario'){
      result.solario += monto;
      result.b += monto; // Solario va a B
    }
    result.total += monto;
  });
  
  // Agregar contratos pendientes (si aplica)
  // Por ahora solo contar estimaciones
  
  return result;
}

function openPresUpload(){
  puPendingData = null;
  document.getElementById('pu-nombre').value = '';
  document.getElementById('pu-proto').value = 'POSITANO';
  document.getElementById('pu-label').textContent = 'Arrastra el CSV o haz clic';
  document.getElementById('pu-preview').style.display = 'none';
  document.getElementById('pu-confirm').disabled = true;
  document.getElementById('pu-confirm').style.opacity = '.5';
  document.getElementById('pu-file').value = '';
  buildPresLotes();
  openMo('mo-pres-upload');
}

function buildPresLotes(){
  const wrap = document.getElementById('pu-lotes-inner');
  if(!lotes.length){
    wrap.innerHTML = '<div style="font-size:10px;color:var(--text3);padding:4px">Sin lotes cargados. Agrega lotes primero.</div>';
    updatePresCount(); return;
  }
  const proto = document.getElementById('pu-proto').value;
  const filtered = lotes.filter(l => l.proto === proto || (proto === 'POSITANO' && (l.proto === 'POSITANO A' || l.proto === 'POSITANO B')));
  wrap.innerHTML = filtered.map(l => `
    <label class="lote-check-item" id="puli-${l.clave}">
      <input type="checkbox" value="${l.clave}"
        onchange="updatePresCount();document.getElementById('puli-${l.clave}').classList.toggle('checked',this.checked)"/>
      ${l.clave}
    </label>`).join('');
  if(!filtered.length) wrap.innerHTML = '<div style="font-size:10px;color:var(--text3);padding:4px">Sin lotes con prototipo ' + proto + '</div>';
  updatePresCount();
}

function updatePresCount(){
  const count = document.querySelectorAll('#pu-lotes-inner input:checked').length;
  document.getElementById('pu-sel-count').textContent = count + ' lote' + (count !== 1 ? 's' : '') + ' seleccionado' + (count !== 1 ? 's' : '');
}

function presSelectAll(){
  document.querySelectorAll('#pu-lotes-inner input').forEach(i => {
    i.checked = true;
    document.getElementById('puli-' + i.value)?.classList.add('checked');
  });
  updatePresCount();
}

function presSelectNone(){
  document.querySelectorAll('#pu-lotes-inner input').forEach(i => {
    i.checked = false;
    document.getElementById('puli-' + i.value)?.classList.remove('checked');
  });
  updatePresCount();
}

const puZone = document.getElementById('pu-zone');
if(puZone){
  puZone.addEventListener('dragover', e => { e.preventDefault(); puZone.classList.add('over'); });
  puZone.addEventListener('dragleave', () => puZone.classList.remove('over'));
  puZone.addEventListener('drop', e => { e.preventDefault(); puZone.classList.remove('over'); if(e.dataTransfer.files[0]) handlePresFile(e.dataTransfer.files[0]); });
}

function handlePresFile(file){
  if(!file) return;
  document.getElementById('pu-label').textContent = '📄 ' + file.name;
  const r = new FileReader();
  r.onload = e => parsePresCSV(e.target.result);
  r.readAsText(file, 'UTF-8');
}

function parsePresCSV(text){
  if(text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  if(!lines.length){ showPresErr('Archivo vacío'); return; }
  const headers = lines[0].split(',').map(h => h.trim());
  const req = ['ClavePaquete','Paquete','ClaveConcepto','Concepto','Cantidad','Unidad','PrecioUnitario'];
  const miss = req.filter(h => !headers.includes(h));
  if(miss.length){ showPresErr('Faltan columnas: ' + miss.join(', ')); return; }
  const idx = {}; headers.forEach((h,i) => idx[h] = i);
  const rows = [];
  const errores = [];
  
  for(let i = 1; i < lines.length; i++){
    try {
      const cols = splitCSV(lines[i]); 
      if(cols.length < 7) continue;
      
      const pq = cols[idx['ClavePaquete']].trim();
      let concepto = cols[idx['Concepto']].trim();
      
      // Quitar prefijo de paquete del nombre si existe
      for(const pfx of [pq + ' ', 'LIml ']) if(concepto.startsWith(pfx)){ concepto = concepto.slice(pfx.length); break; }
      
      const cantidad = parseFloat(cols[idx['Cantidad']]) || 0;
      const precio   = parseFloat(cols[idx['PrecioUnitario']]) || 0;
      
      if(!pq || !concepto){
        errores.push(`Fila ${i}: Paquete o Concepto vacío`);
        continue;
      }
      
      rows.push({
        id: i,
        clave: cols[idx['ClaveConcepto']].trim(),
        paquete: pq,
        paqueteNombre: cols[idx['Paquete']].trim(),
        concepto, 
        unidad: cols[idx['Unidad']].trim(),
        cantidad, 
        precio
      });
    } catch(e) {
      errores.push(`Fila ${i}: ${e.message}`);
    }
  }
  
  if(!rows.length){ showPresErr('Sin filas válidas' + (errores.length ? ' (' + errores.length + ' errores)' : '')); return; }
  
  // ════════════════════════════════════════════════════════════════
  // 🔍 VERIFICAR QUE TODOS LOS PAQUETES SE CARGARON
  // ════════════════════════════════════════════════════════════════
  const paquetesUnicos = [...new Set(rows.map(r => r.paquete))];
  const conceptosPorPaquete = {};
  const totalPorPaquete = {};
  
  rows.forEach(r => {
    if(!conceptosPorPaquete[r.paquete]) conceptosPorPaquete[r.paquete] = [];
    conceptosPorPaquete[r.paquete].push(r.concepto);
    
    if(!totalPorPaquete[r.paquete]) totalPorPaquete[r.paquete] = 0;
    totalPorPaquete[r.paquete] += r.cantidad * r.precio;
  });
  
  puPendingData = rows;
  paqueteOrdenCSV = []; // Guardar orden EXACTO del CSV
  const paquetesVistos = new Set();
  
  rows.forEach(r => {
    if(!paquetesVistos.has(r.paquete)){
      paqueteOrdenCSV.push(r.paquete);
      paquetesVistos.add(r.paquete);
    }
  });
  
  const total = rows.reduce((a,r) => a + r.cantidad * r.precio, 0);
  
  // Mostrar preview con detalles de paquetes (EN ORDEN DEL CSV)
  const pqList = paqueteOrdenCSV.map(pq => 
    `${pq} (${conceptosPorPaquete[pq].length}c)`
  ).join(' · ');
  
  const prev  = document.getElementById('pu-preview');
  prev.style.display = 'block';
  prev.innerHTML = `
    ✓ <strong>${rows.length} conceptos</strong> · <strong>${paquetesUnicos.length} paquetes</strong> · <strong style="color:var(--accent2)">${fmtP(total)}</strong>
    <div style="font-size:9px;color:var(--text3);margin-top:6px;line-height:1.4">
      ${pqList}
    </div>
  `;
  document.getElementById('pu-confirm').disabled = false;
  document.getElementById('pu-confirm').style.opacity = '1';
  
  if(errores.length > 0){
    console.warn(`⚠️ Errores durante parsing (${errores.length}):`, errores);
  }
}

function showPresErr(msg){
  const p = document.getElementById('pu-preview');
  p.style.display = 'block'; p.textContent = '⚠ ' + msg;
  document.getElementById('pu-confirm').disabled = true;
  document.getElementById('pu-confirm').style.opacity = '.5';
}

function confirmPresUpload(){
  if(!puPendingData) return;
  const nombre = document.getElementById('pu-nombre').value.trim();
  const proto  = document.getElementById('pu-proto').value;
  const lotesAsignados = [...document.querySelectorAll('#pu-lotes-inner input:checked')].map(i => i.value);
  if(!nombre){ alert('Ingresa un nombre para el catálogo.'); return; }
  if(!lotesAsignados.length){ alert('Selecciona al menos un lote.'); return; }
  const id = 'CAT' + (npId++);
  const data = puPendingData.map((r,i) => ({_id: ncId++, _pid: id, ...r}));
  catalogos.push({id, nombre, proto, lotesAsignados, data});
  puLoadedData = puPendingData; // Guardar para descargar
  PAQUETE_ORDER.forEach(([p]) => { catCol[id + '_' + p] = false; });
  closeMo('mo-pres-upload');
  renderAll();
  autoSave();
  toast(`Catálogo "${nombre}" cargado — ${lotesAsignados.length} lotes · ${data.length} conceptos`);
}

// Descargar CSV de presupuesto cargado (Urbanización)
function downloadPresupuestoUrb(){
  if(!urbLoadedData || !urbLoadedData.length){
    alert('No hay presupuesto cargado para descargar');
    return;
  }
  const headers = ['Clave','Subcuenta','Concepto','Presupuesto','Etapa','Partida','Subpartida','CuentaClave','Cuenta','IVA','Nota'];
  const rows = urbLoadedData.map(r => [
    r.clave||'', r.subcuenta||'', r.concepto||'',
    r.presupuesto||'', r.etapa||'', r.partida||'', r.subpartida||'',
    r.cuentaClave||'', r.cuentaNom||'', r.iva||'0.16', r.nota||''
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'presupuesto_urbanizacion_' + new Date().toISOString().slice(0,10) + '.csv';
  link.click();
}

function downloadPresupuestoViv(){
  if(!puLoadedData || !puLoadedData.length){
    alert('No hay presupuesto cargado para descargar');
    return;
  }
  const headers = ['ClavePaquete','Paquete','ClaveConcepto','Concepto','Cantidad','Unidad','PrecioUnitario'];
  const rows = puLoadedData.map(r => [
    r.paquete, r.paqueteNombre, r.clave, r.concepto,
    r.cantidad, r.unidad, r.precio
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'presupuesto_vivienda_' + new Date().toISOString().slice(0,10) + '.csv';
  link.click();
}


// ── REPORTE DE LOTES ──────────────────────────────────────────────────────────

function goPresReporte(){
  // Mostrar subview reporte, ocultar las otras
  ['pres-lista','pres-lote-det'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.classList.remove('active');
  });
  const el=document.getElementById('pres-reporte'); if(el) el.classList.add('active');
  renderReporte();
}

function _rptLotePres(clave){
  const cat=catalogos.find(c=>c.lotesAsignados&&c.lotesAsignados.includes(clave));
  return cat ? cat.data.reduce((s,r)=>s+(r.cantidad||0)*(r.precio||0),0) : 0;
}

function _rptLoteEgresos(clave){
  // Suma OC autorizadas/pagadas que tengan items asignados al lote
  let pagado=0, autorizado=0, borrador=0;
  const porCuenta={};

  ordenesCompra.forEach(oc=>{
    const activo = oc.estatus==='pagada'||oc.estatus==='autorizada';
    const esBorrador = oc.estatus==='borrador'||oc.estatus==='revisada';

    if(oc.items && oc.items.length){
      oc.items.filter(it=>it.lote===clave).forEach(it=>{
        const imp = it.importe||0;
        if(oc.estatus==='pagada')   pagado    += imp;
        else if(activo)             autorizado+= imp;
        else if(esBorrador)         borrador  += imp;
        const k = it.cuentaClave||it.cuentaNom||'Sin cuenta';
        if(!porCuenta[k]) porCuenta[k]={pagado:0,autorizado:0,borrador:0};
        if(oc.estatus==='pagada')   porCuenta[k].pagado    +=imp;
        else if(activo)             porCuenta[k].autorizado+=imp;
        else                        porCuenta[k].borrador  +=imp;
      });
    } else {
      // legacy OC sin items
      if(oc.lote!==clave) return;
      const imp = oc.importe||0;
      if(oc.estatus==='pagada'||oc.estatus==='pagado')        pagado    +=imp;
      else if(oc.estatus==='autorizada'||oc.estatus==='ordenado') autorizado+=imp;
      else                                                    borrador  +=imp;
      const k = oc.subcuenta||oc.cuenta||'Sin cuenta';
      if(!porCuenta[k]) porCuenta[k]={pagado:0,autorizado:0,borrador:0};
      if(oc.estatus==='pagada'||oc.estatus==='pagado') porCuenta[k].pagado+=imp;
      else if(oc.estatus==='autorizada'||oc.estatus==='ordenado') porCuenta[k].autorizado+=imp;
      else porCuenta[k].borrador+=imp;
    }
  });
  const total=pagado+autorizado;
  return {pagado, ordenado:autorizado, pendiente:borrador, porCuenta, total};
}

function _rptLoteEstimaciones(clave){
  return estimaciones
    .filter(e=>e.lote===clave||e.lote===clave+'A'||e.lote===clave+'B')
    .reduce((a,e)=>a+e.items.reduce((b,it)=>{
      const c=getCatalogo().find(x=>x._id===it.cid);
      return b+(c?it.cantEjec*c.precio:0);
    },0),0);
}

let _rptExpanded = {};

function renderReporte(){
  const etapaF = document.getElementById('rpt-etapa')?.value||'';
  const protoF = document.getElementById('rpt-proto')?.value||'';

  let filtered = lotes.filter(l=>{
    if(etapaF && l.etapa!==etapaF) return false;
    if(protoF && l.proto!==protoF) return false;
    return true;
  });

  let totPres=0, totPag=0, totOrd=0, totEjec=0;
  filtered.forEach(l=>{
    totPres += _rptLotePres(l.clave);
    const eg = _rptLoteEgresos(l.clave);
    totPag  += eg.pagado;
    totOrd  += eg.ordenado;
    totEjec += eg.total;
  });

  // KPIs
  const _s=id=>document.getElementById(id);
  if(_s('rpt-k-lotes')) _s('rpt-k-lotes').textContent = filtered.length;
  if(_s('rpt-k-pres'))  _s('rpt-k-pres').textContent  = fmtP(totPres);
  if(_s('rpt-k-pag'))   _s('rpt-k-pag').textContent   = fmtP(totPag);
  if(_s('rpt-k-pag-s')) _s('rpt-k-pag-s').textContent = filtered.filter(l=>_rptLoteEgresos(l.clave).pagado>0).length+' lotes con pago';
  if(_s('rpt-k-sal'))   _s('rpt-k-sal').textContent   = fmtP(Math.max(0,totPres-totEjec));

  const tbody = document.getElementById('rpt-tbody');
  if(!tbody) return;

  if(!filtered.length){
    tbody.innerHTML=`<tr><td colspan="10" style="padding:24px;text-align:center;color:var(--text3);font-size:10px">Sin lotes en esta selección</td></tr>`;
    return;
  }

  let html='';
  filtered.forEach((l,idx)=>{
    const pres  = _rptLotePres(l.clave);
    const eg    = _rptLoteEgresos(l.clave);
    const ejec  = eg.total;
    const saldo = pres-ejec;
    const avPct = pres>0 ? Math.min(100,ejec/pres*100) : 0;
    const etapaObj = etapasViv.find(e=>e.id===l.etapa);
    const expanded = !!_rptExpanded[l.clave];
    const hasCuentas = Object.keys(eg.porCuenta).length>0;
    const rowBg = idx%2===0?'var(--card)':'var(--bg2)';

    html+=`<tr style="background:${rowBg};border-bottom:1px solid var(--border)">
      <td style="padding:8px 10px;font-family:var(--mono);font-size:11px;font-weight:600;color:var(--text)">${l.clave}</td>
      <td style="padding:8px 10px;font-size:10px;color:var(--text2)">${etapaObj?.nombre||l.etapa}</td>
      <td style="padding:8px 10px">
        <span class="sbadge ${l.proto==='POSITANO'||l.proto==='POSITANO A'||l.proto==='POSITANO B'?'sbadge-p':l.proto==='RAVELLO'?'sbadge-w':'sbadge-b'}" style="font-size:9px">${l.proto}</span>
      </td>
      <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${pres>0?'var(--text)':'var(--text3)'}">${pres>0?fmtP(pres):'—'}</td>
      <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${eg.ordenado>0?'var(--accent3)':'var(--text3)'}">${eg.ordenado>0?fmtP(eg.ordenado):'—'}</td>
      <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${eg.pagado>0?'var(--accent2)':'var(--text3)'}">${eg.pagado>0?fmtP(eg.pagado):'—'}</td>
      <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:10px;font-weight:600;color:${ejec>0?'var(--text)':'var(--text3)'}">${ejec>0?fmtP(ejec):'—'}</td>
      <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:10px;color:${saldo>0?'var(--accent)':'var(--accent2)'}">${pres>0?fmtP(saldo):'—'}</td>
      <td style="padding:8px 10px;min-width:110px">${pres>0?progBar(avPct,90):'<span style="color:var(--text3);font-size:9px">Sin catálogo</span>'}</td>
      <td style="padding:8px 6px;text-align:center">
        ${hasCuentas?`<button onclick="_rptToggle('${l.clave}')" style="background:none;border:none;cursor:pointer;font-size:11px;color:var(--text3);padding:2px 5px;border-radius:4px;transition:background .1s" title="Ver cuentas">${expanded?'▼':'▶'}</button>`:''}
      </td>
    </tr>`;

    // Desglose por cuenta (expandible)
    if(expanded && hasCuentas){
      html+=`<tr style="background:var(--bg3);border-bottom:1px solid var(--border)">
        <td colspan="10" style="padding:0">
          <div style="padding:8px 28px 10px">
            <div style="font-size:9px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);margin-bottom:6px;font-family:var(--display)">Egresos por cuenta — ${l.clave}</div>
            <table style="width:100%;border-collapse:collapse;font-size:10px">
              <thead><tr style="border-bottom:1px solid var(--border)">
                <th style="padding:4px 8px;text-align:left;font-size:9px;color:var(--text3);font-weight:600">Cuenta</th>
                <th style="padding:4px 8px;text-align:right;font-size:9px;color:var(--accent3);font-weight:600">Ordenado</th>
                <th style="padding:4px 8px;text-align:right;font-size:9px;color:var(--accent2);font-weight:600">Pagado</th>
                <th style="padding:4px 8px;text-align:right;font-size:9px;color:var(--text2);font-weight:600">Total</th>
              </tr></thead>
              <tbody>
                ${Object.entries(eg.porCuenta).sort((a,b)=>(b[1].pagado+b[1].ordenado)-(a[1].pagado+a[1].ordenado)).map(([cuenta,v])=>`
                <tr style="border-bottom:1px solid var(--border)">
                  <td style="padding:5px 8px;color:var(--text)">${cuenta}</td>
                  <td style="padding:5px 8px;text-align:right;font-family:var(--mono);color:${v.ordenado>0?'var(--accent3)':'var(--text3)'}">${v.ordenado>0?fmtP(v.ordenado):'—'}</td>
                  <td style="padding:5px 8px;text-align:right;font-family:var(--mono);color:${v.pagado>0?'var(--accent2)':'var(--text3)'}">${v.pagado>0?fmtP(v.pagado):'—'}</td>
                  <td style="padding:5px 8px;text-align:right;font-family:var(--mono);font-weight:600;color:var(--text)">${fmtP(v.pagado+v.ordenado+v.pendiente)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </td>
      </tr>`;
    }
  });

  // Fila de totales
  html+=`<tr style="background:var(--bg2);border-top:2px solid var(--border)">
    <td colspan="3" style="padding:8px 10px;font-size:9px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--text3);font-family:var(--display)">TOTAL (${filtered.length} lotes)</td>
    <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--text)">${fmtP(totPres)}</td>
    <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--accent3)">${totOrd>0?fmtP(totOrd):'—'}</td>
    <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--accent2)">${totPag>0?fmtP(totPag):'—'}</td>
    <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--text)">${fmtP(totEjec)}</td>
    <td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--accent)">${fmtP(Math.max(0,totPres-totEjec))}</td>
    <td style="padding:8px 10px">${totPres>0?progBar(totPres>0?Math.min(100,totEjec/totPres*100):0,90):'—'}</td>
    <td></td>
  </tr>`;

  tbody.innerHTML = html;
}

function _rptToggle(clave){
  _rptExpanded[clave] = !_rptExpanded[clave];
  renderReporte();
}

function exportReporteXLSX(){
  try{
    const etapaF = document.getElementById('rpt-etapa')?.value||'';
    const protoF = document.getElementById('rpt-proto')?.value||'';
    const filtered = lotes.filter(l=>{
      if(etapaF && l.etapa!==etapaF) return false;
      if(protoF && l.proto!==protoF) return false;
      return true;
    });

    const wb = MicroXLSX.createWorkbook();
    const ST = _makeStyles(wb);
    const ws = MicroXLSX.addSheet(wb,'Reporte Lotes');
    [1.2,10,10,12,14,14,14,14,14,12].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));
    MicroXLSX.setRowHeight(ws,0,5);

    // Header
    MicroXLSX.setRowHeight(ws,1,20);
    const hStyle=mk({bold:true,sz:9,color:'FFFFFF',fill:'1a1a2e',align:'center',valign:'center',border:true});
    ['','Lote','Etapa','Prototipo','Presupuesto','Ordenado','Pagado','Total ejercido','Saldo','% Avance'].forEach((h,c)=>{
      MicroXLSX.setCell(ws,1,c,h,hStyle);
    });

    let r=2, totPres=0, totPag=0, totOrd=0, totEjec=0;
    filtered.forEach((l,idx)=>{
      const pres = _rptLotePres(l.clave);
      const eg   = _rptLoteEgresos(l.clave);
      const ejec = eg.total;
      const saldo= pres-ejec;
      const avPct= pres>0?Math.min(100,ejec/pres*100):0;
      const etapaObj=etapasViv.find(e=>e.id===l.etapa);
      totPres+=pres; totPag+=eg.pagado; totOrd+=eg.ordenado; totEjec+=ejec;

      const bg=idx%2===0?'FFFFFF':'F8F8FC';
      const s=mk({sz:9,fill:bg,border:true,valign:'center'});
      const sM=mk({sz:9,fill:bg,border:true,valign:'center',mono:true});
      MicroXLSX.setRowHeight(ws,r,16);
      MicroXLSX.setCell(ws,r,0,'',s);
      MicroXLSX.setCell(ws,r,1,l.clave,mk({sz:9,fill:bg,border:true,bold:true,valign:'center'}));
      MicroXLSX.setCell(ws,r,2,etapaObj?.nombre||l.etapa,s);
      MicroXLSX.setCell(ws,r,3,l.proto,s);
      MicroXLSX.setCell(ws,r,4,pres,mk({sz:9,fill:bg,border:true,valign:'center',mono:true,align:'right',numFmt:'$#,##0.00'}));
      MicroXLSX.setCell(ws,r,5,eg.ordenado,mk({sz:9,fill:bg,border:true,valign:'center',mono:true,align:'right',numFmt:'$#,##0.00'}));
      MicroXLSX.setCell(ws,r,6,eg.pagado,mk({sz:9,fill:bg,border:true,valign:'center',mono:true,align:'right',numFmt:'$#,##0.00'}));
      MicroXLSX.setCell(ws,r,7,ejec,mk({sz:9,fill:bg,border:true,valign:'center',mono:true,align:'right',numFmt:'$#,##0.00'}));
      MicroXLSX.setCell(ws,r,8,saldo,mk({sz:9,fill:bg,border:true,valign:'center',mono:true,align:'right',numFmt:'$#,##0.00'}));
      MicroXLSX.setCell(ws,r,9,(avPct/100),mk({sz:9,fill:bg,border:true,valign:'center',align:'center',numFmt:'0.0%'}));
      r++;

      // Cuentas del lote
      Object.entries(eg.porCuenta).forEach(([cuenta,v])=>{
        MicroXLSX.setRowHeight(ws,r,14);
        const sc=mk({sz:8,fill:'F0F0F8',border:true,valign:'center',color:'666666'});
        MicroXLSX.setCell(ws,r,0,'',sc);
        MicroXLSX.setCell(ws,r,1,'  └ '+cuenta,mk({sz:8,fill:'F0F0F8',border:true,valign:'center',color:'444466'}));
        MicroXLSX.setCell(ws,r,2,'',sc);
        MicroXLSX.setCell(ws,r,3,'',sc);
        MicroXLSX.setCell(ws,r,4,'',sc);
        MicroXLSX.setCell(ws,r,5,v.ordenado,mk({sz:8,fill:'F0F0F8',border:true,align:'right',numFmt:'$#,##0.00',color:'666666'}));
        MicroXLSX.setCell(ws,r,6,v.pagado,mk({sz:8,fill:'F0F0F8',border:true,align:'right',numFmt:'$#,##0.00',color:'666666'}));
        MicroXLSX.setCell(ws,r,7,v.pagado+v.ordenado+v.pendiente,mk({sz:8,fill:'F0F0F8',border:true,align:'right',numFmt:'$#,##0.00',color:'666666'}));
        MicroXLSX.setCell(ws,r,8,'',sc);
        MicroXLSX.setCell(ws,r,9,'',sc);
        r++;
      });
    });

    // Fila total
    const sT=mk({bold:true,sz:9,fill:'E8E8F4',border:true,valign:'center'});
    MicroXLSX.setRowHeight(ws,r,18);
    MicroXLSX.setCell(ws,r,0,'',sT);
    MicroXLSX.setCell(ws,r,1,'TOTAL',sT);
    MicroXLSX.setCell(ws,r,2,filtered.length+' lotes',sT);
    MicroXLSX.setCell(ws,r,3,'',sT);
    MicroXLSX.setCell(ws,r,4,totPres,mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'right',numFmt:'$#,##0.00'}));
    MicroXLSX.setCell(ws,r,5,totOrd,mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'right',numFmt:'$#,##0.00'}));
    MicroXLSX.setCell(ws,r,6,totPag,mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'right',numFmt:'$#,##0.00'}));
    MicroXLSX.setCell(ws,r,7,totEjec,mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'right',numFmt:'$#,##0.00'}));
    MicroXLSX.setCell(ws,r,8,Math.max(0,totPres-totEjec),mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'right',numFmt:'$#,##0.00'}));
    MicroXLSX.setCell(ws,r,9,totPres>0?totEjec/totPres:0,mk({bold:true,sz:9,fill:'E8E8F4',border:true,align:'center',numFmt:'0.0%'}));

    const fecha=new Date().toISOString().slice(0,10);
    downloadXLSX(wb,`RIVIERI_Reporte_Lotes_${fecha}.xlsx`);
    toast('Excel generado ✓');
  }catch(e){
    console.error(e); toast('Error al generar Excel');
  }
}


// ── CARGA CSV PRESUPUESTO URBANIZACIÓN ────────────────────────────────────────

let upuPendingData = null;

function descargarPlantillaUrbPres(){
  const header = 'Etapa,Partida,Subpartida,Clave,Subcuenta,Concepto,Presupuesto,IVA,CuentaClave,Cuenta,Nota';
  const ejemplos = [
    'E0,Hard Cost,INFRAESTRUCTURA COMUN,3.3.7,PTAR,Planta de Tratamiento de Aguas Residuales,3500000,16%,3.3.7,PTAR,Contrato RONIVAL',
    'E2,Hard Cost,URBANIZACION,3.3.3,TERRACERIAS,Terracerías y movimiento de tierra Etapa 2,4200000,16%,3.3.3,TERRACERIAS,',
    'E2,Hard Cost,URBANIZACION,3.3.5,PAVIMENTO,Pavimentación de vialidades Etapa 2,6800000,16%,3.3.5,PAVIMENTO,',
    'E2,Hard Cost,INFRAESTRUCTURA,3.3.6,RED SANITARIA,Red de drenaje sanitario Etapa 2,2100000,16%,3.3.6,RED SANITARIA,',
    'E2,Hard Cost,INFRAESTRUCTURA,3.3.8,RED HIDRAULICA,Red hidráulica de agua potable Etapa 2,1900000,16%,3.3.8,RED HIDRAULICA,',
    'E2,Hard Cost,INFRAESTRUCTURA,3.3.11,RED ELECTRICA,Red eléctrica y alumbrado Etapa 2,2800000,16%,3.3.11,RED ELECTRICA,',
  ];
  const csv = header + '\n' + ejemplos.join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href=url; a.download='Plantilla_Urb_Presupuesto.csv'; a.click();
  URL.revokeObjectURL(url);
  toast('Plantilla descargada');
}

function openUrbPresUpload(){
  upuPendingData = null;
  document.getElementById('upu-label').textContent = 'Arrastra el CSV o haz clic';
  document.getElementById('upu-preview').style.display = 'none';
  document.getElementById('upu-confirm').disabled = true;
  document.getElementById('upu-confirm').style.opacity = '.5';
  document.getElementById('upu-file').value = '';
  openMo('mo-urb-pres-upload');
}

const upuZone = document.getElementById('upu-zone');
if(upuZone){
  upuZone.addEventListener('dragover', e=>{e.preventDefault(); upuZone.classList.add('over');});
  upuZone.addEventListener('dragleave', ()=>upuZone.classList.remove('over'));
  upuZone.addEventListener('drop', e=>{e.preventDefault(); upuZone.classList.remove('over'); if(e.dataTransfer.files[0]) handleUrbPresFile(e.dataTransfer.files[0]);});
}

function handleUrbPresFile(file){
  if(!file) return;
  document.getElementById('upu-label').textContent = '📄 ' + file.name;
  const r = new FileReader();
  r.onload = e => parseUrbPresCSV(e.target.result);
  r.readAsText(file, 'UTF-8');
}

function parseUrbPresCSV(text){
  if(text.charCodeAt(0)===0xFEFF) text=text.slice(1);
  const lines = text.split(/\r?\n/).filter(l=>l.trim());
  if(!lines.length){ _showUpuErr('Archivo vacío'); return; }

  const headers = splitCSV(lines[0]).map(h=>h.trim());
  // Columnas requeridas
  const req = ['Clave','Subcuenta','Concepto','Presupuesto'];
  const miss = req.filter(h=>!headers.includes(h));
  if(miss.length){ _showUpuErr('Faltan columnas: ' + miss.join(', ')); return; }

  const idx = {}; headers.forEach((h,i)=>idx[h]=i);
  const rows = [];

  for(let i=1; i<lines.length; i++){
    const cols = splitCSV(lines[i]);
    if(cols.length < req.length) continue;
    const clave    = (cols[idx['Clave']]||'').trim();
    const subcuenta= (cols[idx['Subcuenta']]||'').trim();
    const concepto = (cols[idx['Concepto']]||'').trim();
    const presupuesto = parseFloat((cols[idx['Presupuesto']]||'0').replace(/[,$]/g,''))||0;
    if(!concepto && !subcuenta) continue; // skip blank rows

    const etapa     = idx['Etapa']!==undefined ? (cols[idx['Etapa']]||'').trim() : '';
    const partida   = idx['Partida']!==undefined ? (cols[idx['Partida']]||'').trim() : '';
    const subpartida= idx['Subpartida']!==undefined ? (cols[idx['Subpartida']]||'').trim() : '';
    const cuentaClave=idx['CuentaClave']!==undefined ? (cols[idx['CuentaClave']]||'').trim() : '';
    const cuentaNom = idx['Cuenta']!==undefined ? (cols[idx['Cuenta']]||'').trim() : '';
    const nota      = idx['Nota']!==undefined ? (cols[idx['Nota']]||'').trim() : '';

    const iva = idx['IVA']!==undefined ? parseFloat((cols[idx['IVA']]||'').replace('%','').trim())/100 : 0.16;
    const ivaSafe = isNaN(iva) ? 0.16 : iva;
    rows.push({clave, subcuenta, concepto, presupuesto, etapa, partida, subpartida, cuentaClave, cuentaNom, nota, iva:ivaSafe});
  }

  if(!rows.length){ _showUpuErr('Sin filas válidas'); return; }

  upuPendingData = rows;

  // Preview stats
  const totalPres = rows.reduce((s,r)=>s+r.presupuesto, 0);
  const etapas    = [...new Set(rows.map(r=>r.etapa).filter(Boolean))];
  const partidas  = [...new Set(rows.map(r=>r.partida).filter(Boolean))];
  const subparts  = [...new Set(rows.map(r=>r.subpartida).filter(Boolean))];
  const conCuenta = rows.filter(r=>r.cuentaClave).length;

  const prev = document.getElementById('upu-preview');
  prev.style.display = 'block';
  prev.innerHTML = `
    ✓ <strong>${rows.length} conceptos</strong> · <strong style="color:var(--accent2)">${fmtP(totalPres)}</strong><br>
    ${etapas.length?`Etapas: ${etapas.join(', ')}<br>`:''}
    ${partidas.length?`Partidas: ${partidas.join(' · ')}<br>`:''}
    ${subparts.length?`Subpartidas: ${subparts.length} grupos<br>`:''}
    ${conCuenta?`Con cuenta asignada: ${conCuenta} conceptos`:''} 
  `;
  document.getElementById('upu-confirm').disabled = false;
  document.getElementById('upu-confirm').style.opacity = '1';
}

function _showUpuErr(msg){
  const p = document.getElementById('upu-preview');
  p.style.display = 'block';
  p.textContent = '⚠ ' + msg;
  document.getElementById('upu-confirm').disabled = true;
  document.getElementById('upu-confirm').style.opacity = '.5';
}

function confirmUrbPresUpload(){
  if(!upuPendingData?.length) return;
  const modo         = document.getElementById('upu-modo').value;
  const etapaDefault = document.getElementById('upu-etapa-default').value;

  if(modo === 'reemplazar'){
    // Solo borra los que no tienen contratos ni estimaciones
    const protegidos = new Set();
    urbContratos.forEach(c=>{ if(c.conceptoId) protegidos.add(c.conceptoId); });
    urbEstimaciones.forEach(e=>{ (e.items||[]).forEach(it=>{ if(it.conceptoId) protegidos.add(it.conceptoId); }); });
    urbPresConceptos = urbPresConceptos.filter(c=>protegidos.has(c.id));
  }

  let agregados=0, actualizados=0, omitidos=0;

  upuPendingData.forEach(r=>{
    const etapa = r.etapa || etapaDefault;
    // Detectar duplicado por clave (si existe) o por concepto+subcuenta+etapa
    const existe = r.clave
      ? urbPresConceptos.find(c=>_urbNorm(c.clave)===_urbNorm(r.clave))
      : urbPresConceptos.find(c=>_urbNorm(c.concepto)===_urbNorm(r.concepto)&&_urbNorm(c.subcuenta)===_urbNorm(r.subcuenta)&&c.etapa===etapa);

    const payload = {
      tipo: 'concepto',        // siempre concepto en CSV (agrupadores se crean manualmente)
      agrupadorId: '',         // sin agrupador por defecto — usuario puede reasignar
      clave: r.clave,
      concepto: r.concepto,
      subcuenta: r.subcuenta,
      etapa,
      presupuesto: r.presupuesto,
      nota: r.nota,
      partida: r.partida || 'Hard Cost',
      subpartida: r.subpartida,
      cuentaClave: r.cuentaClave,
      cuentaNom: r.cuentaNom,
      iva: r.iva!=null ? r.iva : 0.16
    };

    if(existe){
      // Actualizar (conservar id)
      Object.assign(existe, payload);
      actualizados++;
    } else {
      urbPresConceptos.push({id:'UPC'+(urbNcId++), ...payload});
      agregados++;
    }
  });

  urbLoadedData = upuPendingData; // Guardar para descargar
  closeMo('mo-urb-pres-upload');
  upuPendingData = null;
  _renderUrbPresupuesto();
  renderDashboard();
  autoSave();
  toast(`Urbanización: ${agregados} nuevos · ${actualizados} actualizados`);
}


// ══════════════════════════════════════════════════════════════════════════════
// MÓDULO EGRESOS — Concentrado histórico de estimaciones y OC autorizadas/pagadas
// ══════════════════════════════════════════════════════════════════════════════

let _egrTab = 'todos'; // 'todos' | 'est' | 'oc'

function switchEgrTab(tab){
  _egrTab = tab;
  ['todos','est','oc'].forEach(t=>{
    const b = document.getElementById('egr-tab-'+t);
    if(b) b.classList.toggle('active', t===tab);
  });
  renderModuloEgresos();
}

function renderModuloEgresos(){
  // ── Construir filas desde estimaciones ───────────────────────────────────
  const estRows = [];

  // ── Estimaciones de vivienda ─────────────────────────────────────────────
  estimaciones.forEach(est=>{
    if(est.estado!=='autorizada' && est.estado!=='pagada') return;
    const ct = contratos.find(c=>c.id===est.contratoId);
    const monto = estStats(est).montoCobrar;
    estRows.push({
      origen: 'est',
      subtipo: 'Vivienda',
      ref: `EST ${String(est.num).padStart(2,'0')} · ${est.lote}`,
      fecha: est.ff || est.fi || '',
      contratista: ct?.contratista || est.contratista || '—',
      descripcion: `${est.proto||est.lote}${ct?' — '+ct.num:''}`,
      loteEtapa: est.lote,
      importe: monto,
      estatus: est.estado,
      id: est.id,
      sortFecha: est.ff || est.fi || '0'
    });
  });

  // ── Estimaciones de urbanización ─────────────────────────────────────────
  urbEstimaciones.forEach(est=>{
    if(est.estado!=='autorizada' && est.estado!=='pagada') return;
    const ct = urbContratos.find(c=>c.id===est.contratoId);
    const monto = (est.items||[]).reduce((a,it)=>a+(it.monto||0),0);
    estRows.push({
      origen: 'est',
      subtipo: 'Urbanización',
      ref: `URB-EST ${String(est.num).padStart(2,'0')}`,
      fecha: est.ff || est.fi || '',
      contratista: ct?.contratista || est.contratista || '—',
      descripcion: `${est.etapa||''} · ${ct?.subpartidaKey||'—'}${ct?' — '+ct.num:''}`,
      loteEtapa: est.etapa || '—',
      importe: monto,
      estatus: est.estado,
      id: est.id,
      sortFecha: est.ff || est.fi || '0'
    });
  });

  // ── Construir filas desde OC ──────────────────────────────────────────────
  const ocRows = [];
  ordenesCompra.forEach(oc=>{
    if(oc.estatus!=='autorizada' && oc.estatus!=='pagada') return;
    const monto = oc.items?.length
      ? oc.items.reduce((a,it)=>a+(it.importe||0),0)
      : (oc.importe||0);
    const lotes_str = oc.items?.length
      ? [...new Set(oc.items.filter(it=>it.lote).map(it=>it.lote))].join(', ') || 'General'
      : (oc.lote || 'General');
    ocRows.push({
      origen: 'oc',
      ref: oc.numOC,
      fecha: oc.fecha || '',
      contratista: oc.proveedor || '—',
      descripcion: oc.descripcion || (oc.items?.map(it=>it.concepto).filter(Boolean).join(', ').slice(0,60) || '—'),
      loteEtapa: lotes_str,
      importe: monto,
      estatus: oc.estatus,
      id: oc.id,
      sortFecha: oc.fecha || '0'
    });
  });

  // ── Filtrar por tab y status ──────────────────────────────────────────────
  const statusF = document.getElementById('egr-status-filter')?.value || '';
  let allRows = [];
  if(_egrTab==='todos')  allRows = [...estRows, ...ocRows];
  else if(_egrTab==='est') allRows = estRows;
  else if(_egrTab==='oc')  allRows = ocRows;

  if(statusF) allRows = allRows.filter(r=>r.estatus===statusF);

  // Ordenar por fecha desc
  allRows.sort((a,b)=>b.sortFecha.localeCompare(a.sortFecha));

  // ── KPIs ──────────────────────────────────────────────────────────────────
  const estAut = estRows.filter(r=>r.estatus==='autorizada');
  const estPag = estRows.filter(r=>r.estatus==='pagada');
  const ocAut  = ocRows.filter(r=>r.estatus==='autorizada');
  const ocPag  = ocRows.filter(r=>r.estatus==='pagada');
  const sumEstAut = estAut.reduce((a,r)=>a+r.importe,0);
  const sumEstPag = estPag.reduce((a,r)=>a+r.importe,0);
  const sumOcAut  = ocAut.reduce((a,r)=>a+r.importe,0);
  const sumOcPag  = ocPag.reduce((a,r)=>a+r.importe,0);
  const totAut = sumEstAut + sumOcAut;
  const totPag = sumEstPag + sumOcPag;
  const totAll = totAut + totPag;

  _setEl('egr-kpi-est-aut',   fmtP(sumEstAut));
  _setEl('egr-kpi-est-aut-s', estAut.length+' estimaciones');
  _setEl('egr-kpi-est-pag',   fmtP(sumEstPag));
  _setEl('egr-kpi-est-pag-s', estPag.length+' estimaciones');
  _setEl('egr-kpi-oc-aut',    fmtP(sumOcAut));
  _setEl('egr-kpi-oc-aut-s',  ocAut.length+' órdenes');
  _setEl('egr-kpi-oc-pag',    fmtP(sumOcPag));
  _setEl('egr-kpi-oc-pag-s',  ocPag.length+' órdenes');
  _setEl('egr-kpi-total',     fmtP(totAll));
  _setEl('egr-count-lbl',     allRows.length+' registros');

  // Totales del footer según filas mostradas
  const filtAut  = allRows.filter(r=>r.estatus==='autorizada').reduce((a,r)=>a+r.importe,0);
  const filtPag  = allRows.filter(r=>r.estatus==='pagada').reduce((a,r)=>a+r.importe,0);
  _setEl('egr-tot-aut',   fmtP(filtAut));
  _setEl('egr-tot-pag',   fmtP(filtPag));
  _setEl('egr-tot-total', fmtP(filtAut+filtPag));

  // ── Tabla ─────────────────────────────────────────────────────────────────
  const tbody = document.getElementById('egr-hist-tbody');
  if(!tbody) return;

  const ST_AUT = 'background:rgba(249,167,30,.12);color:var(--accent3)';
  const ST_PAG = 'background:rgba(38,228,168,.12);color:var(--accent2)';
  const TIP_EST = 'background:rgba(79,143,255,.1);color:var(--accent)';
  const TIP_OC  = 'background:rgba(213,70,239,.1);color:#d546ef';

  if(!allRows.length){
    tbody.innerHTML=`<tr><td colspan="9" style="text-align:center;color:var(--text3);padding:32px;font-size:11px">
      Sin registros autorizados o pagados en el filtro seleccionado</td></tr>`;
    return;
  }

  tbody.innerHTML = allRows.map((r,i)=>{
    const stStyle = r.estatus==='pagada' ? ST_PAG : ST_AUT;
    const stLbl   = r.estatus==='pagada' ? 'Pagada' : 'Autorizada';
    const bg      = i%2===0 ? 'var(--card)' : 'var(--bg2)';

    // Tipo badge
    let tipLbl, tipStyle;
    if(r.origen==='oc'){
      tipLbl='OC'; tipStyle=TIP_OC;
    } else if(r.subtipo==='Urbanización'){
      tipLbl='Urb'; tipStyle='background:rgba(249,167,30,.12);color:var(--accent3)';
    } else {
      tipLbl='Viv'; tipStyle=TIP_EST;
    }

    return `<tr style="background:${bg};border-bottom:1px solid rgba(255,255,255,.03)">
      <td style="padding:6px 8px;text-align:center">
        <span style="font-size:8px;font-weight:700;padding:2px 5px;border-radius:3px;${tipStyle}">${tipLbl}</span>
      </td>
      <td style="padding:7px 10px">
        <div style="font-size:9px;font-weight:700;${tipStyle.replace('background:','').split(';')[0]?'':'color:var(--text3)'}">
          <span style="padding:1px 6px;border-radius:3px;${tipStyle}">${r.subtipo||'OC'}</span>
        </div>
      </td>
      <td style="padding:7px 10px;font-family:var(--mono);font-size:10px;font-weight:700;color:var(--accent)">${_s(r.ref)}</td>
      <td style="padding:7px 10px;font-size:9px;font-family:var(--mono);color:var(--text3)">${r.fecha||'—'}</td>
      <td style="padding:7px 10px;font-size:10px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${_s(r.contratista)}</td>
      <td style="padding:7px 10px;font-size:10px;color:var(--text2);max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${_s(r.descripcion)}</td>
      <td style="padding:7px 10px;font-size:9px;font-family:var(--mono);color:var(--text3)">${_s(r.loteEtapa)}</td>
      <td style="padding:7px 10px;text-align:right;font-family:var(--mono);font-size:11px;font-weight:600;color:${r.estatus==='pagada'?'var(--accent2)':'var(--accent3)'}">${fmtP(r.importe)}</td>
      <td style="padding:7px 10px">
        <span style="font-size:9px;font-weight:700;padding:2px 8px;border-radius:4px;${stStyle}">${stLbl}</span>
      </td>
    </tr>`;
  }).join('');
}

function exportarEgresosXLSX(){
  try {
    const wb = MicroXLSX.createWorkbook();
    const ws = MicroXLSX.addSheet(wb, 'Egresos');
    const mk = (o={}) => wb._styles.style(o);
    const B = {left:{style:'thin',color:'FFC8D4EE'},right:{style:'thin',color:'FFC8D4EE'},top:{style:'thin',color:'FFC8D4EE'},bottom:{style:'thin',color:'FFC8D4EE'}};
    [3,10,12,12,20,30,12,14,12].forEach((w,i)=>MicroXLSX.setColWidth(ws,i,w));

    let R=0;
    // Título
    MicroXLSX.setRowHeight(ws,R,30);
    MicroXLSX.setCell(ws,R,0,'VELAS INVEST — RIVIERI', mk({bold:true,sz:12,bg:'0D1117',color:'4F8FFF',align:'left',valign:'center',border:B}));
    MicroXLSX.merge(ws,`A${R+1}:I${R+1}`); R++;
    MicroXLSX.setRowHeight(ws,R,20);
    MicroXLSX.setCell(ws,R,0,'EGRESOS — Concentrado de Estimaciones y Órdenes de Compra', mk({bold:true,sz:10,bg:'0D1117',color:'C8D4EE',align:'left',valign:'center',border:B}));
    MicroXLSX.merge(ws,`A${R+1}:I${R+1}`); R++;
    MicroXLSX.setRowHeight(ws,R,5); R++;

    // Header
    MicroXLSX.setRowHeight(ws,R,18);
    const hdrs=['Tipo','Referencia','Fecha','Proveedor/Contratista','Descripción','Lote/Etapa','Importe','IVA','Total c/IVA','Estatus'];
    hdrs.forEach((h,i)=>MicroXLSX.setCell(ws,R,i,h,mk({bold:true,sz:9,bg:'1A2030',color:'C8D4EE',border:B,valign:'center'})));
    R++;

    // Filas
    [...estimaciones,...urbEstimaciones].forEach(est=>{
      if(est.estado!=='autorizada'&&est.estado!=='pagada') return;
      let monto=0;
      if(est.items?.length && !est.etapa){
        const cat=getCatalogoPara(est.lote,est.proto);
        monto=est.items.reduce((a,it)=>{const c=cat.find(x=>x._id===it.cid);return a+(c?it.cantEjec*c.precio:0);},0);
      } else {
        monto=(est.items||[]).reduce((a,it)=>a+(it.monto||0),0);
      }
      const ivaAmt = (est.iva==='16'||est.iva===0.16)?monto*0.16:0;
      const bg=est.estado==='pagada'?'F0FDF4':'FFFBEB';
      const s=mk({sz:8,bg,border:B,valign:'center'});
      MicroXLSX.setRowHeight(ws,R,14);
      MicroXLSX.setCell(ws,R,0,'Estimación',s);
      MicroXLSX.setCell(ws,R,1,est.etapa?`URB ${String(est.num).padStart(2,'0')}`:`EST ${String(est.num).padStart(2,'0')} · ${est.lote}`,mk({sz:8,bold:true,color:'4F8FFF',bg,border:B,valign:'center'}));
      MicroXLSX.setCell(ws,R,2,est.ff||est.fi||'',s);
      const ct=contratos.find(c=>c.id===est.contratoId);
      MicroXLSX.setCell(ws,R,3,ct?.contratista||est.contratista||'—',s);
      MicroXLSX.setCell(ws,R,4,est.etapa?`Est. Urbanización ${est.etapa}`:`Est. ${est.num} — ${est.proto||est.lote}`,s);
      MicroXLSX.setCell(ws,R,5,est.etapa||est.lote||'—',s);
      MicroXLSX.setCell(ws,R,6,monto,mk({sz:8,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,7,ivaAmt,mk({sz:8,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,8,monto+ivaAmt,mk({sz:8,bold:true,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,9,est.estado==='pagada'?'Pagada':'Autorizada',mk({sz:8,bold:true,color:est.estado==='pagada'?'16A34A':'D97706',bg,border:B,valign:'center',align:'center'}));
      R++;
    });

    ordenesCompra.forEach(oc=>{
      if(oc.estatus!=='autorizada'&&oc.estatus!=='pagada') return;
      const sub=oc.items?.length?oc.items.reduce((a,it)=>a+(it.importe||0),0):(oc.importe||0);
      const ivaAmt=oc.ivaAmt||0;
      const lts=oc.items?.length?[...new Set(oc.items.filter(it=>it.lote).map(it=>it.lote))].join(', ')||'General':(oc.lote||'General');
      const bg=oc.estatus==='pagada'?'F0FDF4':'FFFBEB';
      const s=mk({sz:8,bg,border:B,valign:'center'});
      MicroXLSX.setRowHeight(ws,R,14);
      MicroXLSX.setCell(ws,R,0,'OC',s);
      MicroXLSX.setCell(ws,R,1,oc.numOC||'',mk({sz:8,bold:true,color:'9333EA',bg,border:B,valign:'center'}));
      MicroXLSX.setCell(ws,R,2,oc.fecha||'',s);
      MicroXLSX.setCell(ws,R,3,oc.proveedor||'—',s);
      MicroXLSX.setCell(ws,R,4,(oc.descripcion||(oc.items?.map(it=>it.concepto).filter(Boolean).slice(0,2).join(', '))||'—').slice(0,60),s);
      MicroXLSX.setCell(ws,R,5,lts,s);
      MicroXLSX.setCell(ws,R,6,sub,mk({sz:8,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,7,ivaAmt,mk({sz:8,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,8,oc.total||sub+ivaAmt,mk({sz:8,bold:true,bg,border:B,align:'right',numFmt:'"$"#,##0.00'}));
      MicroXLSX.setCell(ws,R,9,oc.estatus==='pagada'?'Pagada':'Autorizada',mk({sz:8,bold:true,color:oc.estatus==='pagada'?'16A34A':'D97706',bg,border:B,valign:'center',align:'center'}));
      R++;
    });

    downloadXLSX(wb,`RIVIERI_Egresos_${new Date().toISOString().slice(0,10)}.xlsx`);
    toast('Excel generado ✓');
  } catch(e){ console.error(e); toast('Error al generar Excel'); }
}
