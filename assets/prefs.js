/* PCB TechDesk · preferencias de tema (claro/oscuro) e idioma (español/inglés).
   Se carga como script clásico en <head> para aplicar el tema antes de pintar la página.
   Las páginas con <html data-i18n> se traducen; las demás solo reciben el tema. */
(function(){
  'use strict';
  const KEY='pcb_techdesk_prefs_v1';
  const root=document.documentElement;
  const I18N_PAGE=root.hasAttribute('data-i18n');

  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null}}
  function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch{}}
  const systemDark=()=>window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;

  const stored=load();
  const prefs={theme:stored?.theme||(systemDark()?'dark':'light'),lang:stored?.lang||'es'};

  /* ---------- Tema ---------- */
  function applyTheme(){
    root.setAttribute('data-theme',prefs.theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',prefs.theme==='dark'?'#0b1220':'#071b31');
    applyChartTheme();
  }
  function applyChartTheme(){
    const C=window.Chart;if(!C)return;
    const dark=prefs.theme==='dark';
    C.defaults.color=dark?'#93a3b8':'#666';
    C.defaults.borderColor=dark?'#22314a':'rgba(0,0,0,0.1)';
    Object.values(C.instances||{}).forEach(ch=>{try{ch.update()}catch{}});
  }
  applyTheme();
  if(I18N_PAGE&&prefs.lang==='en') root.classList.add('i18n-loading');

  /* ---------- Diccionario ES → EN ---------- */
  const EN={
    // Generales
    'PCB TechDesk · Solicitud rápida de servicio':'PCB TechDesk · Quick service request',
    'Acceso · PCB TechDesk':'Sign in · PCB TechDesk',
    'MODO DEMOSTRACIÓN · Los datos se guardan localmente hasta conectar Supabase.':'DEMO MODE · Data is stored locally until Supabase is connected.',
    'MODO DEMOSTRACIÓN · usa cualquier correo/contraseña. El rol seleccionado determina el panel.':'DEMO MODE · use any email/password. The selected role determines the panel.',
    'COMPUTEC · Servicio Técnico':'COMPUTEC · Technical Service',
    'COMPUTEC · Servicio Técnico Escolar':'COMPUTEC · School Technical Service',
    'Consultar boleta':'Check ticket',
    'Personal técnico':'Technical staff',
    'PCB TechDesk · solicitud rápida':'PCB TechDesk · quick request',
    '¿Necesitas ayuda técnica?':'Need technical help?',
    'Selecciona lo que ocurre y envía la boleta. Diseñado para que maestros y personal escolar puedan completarla desde el celular en menos de un minuto.':'Choose what is happening and send the ticket. Designed so teachers and school staff can fill it out from their phone in under a minute.',
    'Ventajas':'Benefits',
    '⚡ Menos de 1 minuto':'⚡ Under 1 minute',
    '📱 Optimizado para celular':'📱 Mobile friendly',
    '🔎 Seguimiento automático':'🔎 Automatic tracking',
    'Fácil y rápido':'Quick and easy',
    'Solo necesitamos lo esencial.':'We only need the essentials.',
    'La información técnica detallada la completa el técnico durante el servicio. Tú solo indicas quién eres, dónde estás y qué está fallando.':'The technician fills in the detailed technical information during the service. You just tell us who you are, where you are and what is failing.',
    'Identifícate':'Identify yourself',
    'Nombre, área y ubicación.':'Name, area and location.',
    'Selecciona el problema':'Choose the problem',
    'Casi todo se completa con menús.':'Almost everything is filled in with menus.',
    'Envía y guarda tu número':'Send it and keep your number',
    'Podrás consultar el estado luego.':'You can check the status later.',
    '¿Ya tienes una boleta?':'Already have a ticket?',
    'Consulta su estado, técnico asignado y solución.':'Check its status, assigned technician and solution.',
    'Consultar estado':'Check status',
    'Nueva boleta de servicio':'New service ticket',
    'Los campos con * son obligatorios. Los datos de equipo son opcionales.':'Fields marked * are required. Equipment details are optional.',
    // Sección 1
    '¿Quién necesita el servicio?':'Who needs the service?',
    'Personal que solicita el servicio *':'Staff member requesting service *',
    'Selecciona tu nombre':'Select your name',
    '＋ Otro personal escolar / Mi nombre no aparece':'＋ Other school staff / My name is not listed',
    'Primero abre la lista y selecciona tu nombre. Si no aparece, escoge la última opción para escribirlo.':'Open the list and select your name. If it is not there, choose the last option to type it.',
    'Otro personal escolar':'Other school staff',
    '← Volver a la lista':'← Back to the list',
    'Nombre y apellido *':'First and last name *',
    'Escribe tu nombre completo':'Type your full name',
    'Tipo de personal *':'Staff type *',
    'Selecciona una opción':'Select an option',
    'Asistente administrativo/a':'Administrative assistant',
    'Secretaría / Oficina':'Secretary / Office',
    'Asistente de Educación Especial':'Special Education assistant',
    'Datos completados automáticamente':'Details filled in automatically',
    'Correo':'Email',
    'Asignatura / función':'Subject / role',
    'Horario capacitación':'Training schedule',
    'Grado / grupo':'Grade / group',
    'Departamento / área *':'Department / area *',
    'Selecciona tu área':'Select your area',
    'Al seleccionar tu nombre, el área se completa automáticamente.':'When you select your name, the area is filled in automatically.',
    'Escribe el departamento *':'Type the department *',
    'Nombre del departamento':'Department name',
    // Departamentos / funciones
    'Administración / Personal escolar':'Administration / School staff',
    'Administración':'Administration',
    'Aplicaciones Tecnológicas':'Technology Applications',
    'Artes Culinarias':'Culinary Arts',
    'Biblioteca / Centro de Recursos':'Library / Resource Center',
    'COMPUTEC / Tecnología':'COMPUTEC / Technology',
    'Consejería':'Counseling',
    'Cosmetología':'Cosmetology',
    'Educación Especial':'Special Education',
    'Educación Física':'Physical Education',
    'Educación Ocupacional':'Vocational Education',
    'Elaboración de Productos Agrícolas':'Agricultural Products Processing',
    'Enfermería':'Nursing',
    'Español':'Spanish',
    'Historia / Estudios Sociales':'History / Social Studies',
    'Historia':'History',
    'Inglés':'English',
    'Matemáticas':'Mathematics',
    'Ciencias':'Science',
    'Psicología':'Psychology',
    'Salud':'Health',
    'Trabajo Social':'Social Work',
    'Comedor Escolar':'School Cafeteria',
    'Mantenimiento / Custodia':'Maintenance / Custodial',
    'Seguridad':'Security',
    'Otro':'Other',
    'Consejera':'Counselor',
    'Psicólogo':'Psychologist',
    'Trabajadora Social':'Social Worker',
    'Bibliotecaria':'Librarian',
    'Enfermera':'Nurse',
    // Ubicación
    'Ubicación *':'Location *',
    'Selecciona dónde estás':'Select where you are',
    'Salón de clases':'Classroom',
    'Oficina administrativa':'Administrative office',
    'Laboratorio de COMPUTEC':'COMPUTEC lab',
    'Taller ocupacional':'Vocational workshop',
    'Laboratorio de Ciencias':'Science lab',
    'Salón de Educación Especial':'Special Education classroom',
    'Gimnasio / Educación Física':'Gym / Physical Education',
    'Otra ubicación':'Other location',
    'Salón / ubicación *':'Room / location *',
    'Ej. Salón 203, oficina principal':'e.g. Room 203, main office',
    'Núm. de salón / detalle':'Room no. / detail',
    '(opcional)':'(optional)',
    'Ej. 203, oficina de enfermería':'e.g. 203, nurse’s office',
    // Sección 2
    '¿Qué está fallando?':'What is failing?',
    'Tipo de problema *':'Problem type *',
    'Computadora o laptop':'Computer or laptop',
    'Internet o Wi-Fi':'Internet or Wi-Fi',
    'Impresora o escáner':'Printer or scanner',
    'Proyector, pantalla o Mimio':'Projector, display or Mimio',
    'Cuenta, contraseña o programa':'Account, password or program',
    'Teclado, mouse, cable, USB o accesorio':'Keyboard, mouse, cable, USB or accessory',
    'Impresora 3D, plotter o laminadora':'3D printer, plotter or laminator',
    'Otro problema técnico':'Other technical problem',
    '¿Qué ocurre? *':'What is happening? *',
    'Primero selecciona el tipo':'Select the type first',
    'Selecciona lo que ocurre':'Select what is happening',
    '¿A quién afecta? *':'Who is affected? *',
    'Solo a mí / un equipo':'Only me / one device',
    'Afecta una clase o salón':'A class or classroom',
    'Afecta varias personas / departamento':'Several people / a department',
    'Afecta gran parte de la escuela':'Much of the school',
    'Urgencia *':'Urgency *',
    'Normal · necesito atención pronto':'Normal · I need attention soon',
    'Baja · puede esperar':'Low · it can wait',
    'Alta · dificulta mi trabajo o clase':'High · it hinders my work or class',
    'Crítica · clase o servicio detenido':'Critical · class or service stopped',
    'Detalle adicional':'Additional detail',
    '(opcional; solo si hace falta)':'(optional; only if needed)',
    "Ej. aparece el mensaje 'No Signal', comenzó esta mañana…":"e.g. the message 'No Signal' appears, it started this morning…",
    'Datos del equipo — opcional':'Equipment details — optional',
    'Equipo':'Equipment',
    'No sé / no aplica':'Not sure / not applicable',
    'Impresora':'Printer','Escáner':'Scanner','Proyector':'Projector','Pantalla / Mimio':'Display / Mimio','Impresora 3D':'3D printer',
    'Marca / modelo':'Brand / model',
    'Ej. Lenovo E16':'e.g. Lenovo E16',
    'Número de inventario':'Inventory number',
    'Si está visible':'If visible',
    'Número de serie':'Serial number',
    'Opcional':'Optional',
    'Evidencia fotográfica':'Photo evidence',
    '📷 Toca aquí para añadir una foto':'📷 Tap here to add a photo',
    'Opcional · hasta 5 imágenes · 8 MB por archivo':'Optional · up to 5 images · 8 MB per file',
    'Enviar boleta de servicio':'Send service ticket',
    'Enviando boleta…':'Sending ticket…',
    '✅ Boleta creada:':'✅ Ticket created:',
    'Guarda este código para consultar el estado de la boleta.':'Save this code to check the ticket status.',
    'Código de boleta':'Ticket code',
    'Copiar código':'Copy code',
    'Copiado':'Copied',
    'Boleta creada y notificación enviada':'Ticket created and notification sent',
    'La boleta se guardó, pero no se pudo enviar la notificación por email.':'The ticket was saved, but the email notification could not be sent.',
    'No se pudo crear la boleta.':'The ticket could not be created.',
    'Faltan datos requeridos o la descripción es muy corta.':'Required data is missing or the description is too short.',
    'Escribe tu nombre y apellido.':'Type your first and last name.',
    'Selecciona tu nombre o escoge Otro personal escolar.':'Select your name or choose Other school staff.',
    'Selecciona lo que ocurre.':'Select what is happening.',
    // Problemas (ISSUE_MAP)
    'No enciende':'Won’t turn on','Está lenta o se congela':'Slow or freezing','No inicia Windows / sistema':'Windows / system won’t start',
    'No puedo iniciar sesión':'I can’t sign in','Pantalla o imagen con problema':'Display or image problem',
    'Teclado, mouse o USB no funciona':'Keyboard, mouse or USB not working','Se apaga o reinicia':'Shuts down or restarts',
    'No tengo internet':'No internet','Wi-Fi no conecta':'Wi-Fi won’t connect','Internet lento o intermitente':'Slow or intermittent internet',
    'Cable de red no funciona':'Network cable not working','No puedo acceder a una página o recurso':'Can’t access a page or resource',
    'No imprime':'Won’t print','Atasco de papel':'Paper jam','No aparece en la computadora':'Doesn’t show up on the computer',
    'Imprime con mala calidad':'Poor print quality','Problema de tóner o tinta':'Toner or ink problem','Escáner no funciona':'Scanner not working',
    'No proyecta / sin señal':'Not projecting / no signal','No conecta por Wi-Fi':'Won’t connect over Wi-Fi',
    'Imagen cortada o fuera de tamaño':'Image cut off or wrong size','Pantalla no enciende':'Display won’t turn on',
    'Audio no funciona':'Audio not working','Mimio no conecta':'Mimio won’t connect',
    'No puedo entrar a mi cuenta':'Can’t get into my account','Olvidé / problema de contraseña':'Forgot password / password problem',
    'Programa no abre':'Program won’t open','Error al instalar o actualizar':'Error installing or updating','Problema de licencia':'License problem',
    'Microsoft Store / aplicación no funciona':'Microsoft Store / app not working',
    'Teclado no funciona':'Keyboard not working','Mouse no funciona':'Mouse not working','USB no reconoce':'USB not recognized',
    'Cable HDMI / video no funciona':'HDMI / video cable not working','Cargador / adaptador no funciona':'Charger / adapter not working',
    'Impresora 3D no imprime':'3D printer won’t print','Filamento / extrusión':'Filament / extrusion',
    'Modelo se despega de la base':'Model detaches from the bed','Error de archivo / slicer':'File / slicer error',
    'Plotter no corta / imprime':'Plotter won’t cut / print','Laminadora no funciona':'Laminator not working',
    'Necesito diagnóstico':'I need a diagnosis','Equipo no identificado':'Unidentified equipment',
    // Categorías guardadas
    'Computadora / Laptop':'Computer / Laptop','Internet / Red':'Internet / Network','Impresora / Escáner':'Printer / Scanner',
    'Proyector / Pantalla':'Projector / Display','Cuenta / Software':'Account / Software','Periférico / Cable':'Peripheral / Cable',
    'Impresión 3D / Plotter':'3D Printing / Plotter','Servicio técnico':'Technical service',
    // Seguimiento
    'Seguimiento':'Tracking',
    'Consulta una boleta':'Look up a ticket',
    'Escribe o pega el código de la boleta.':'Type or paste the ticket code.',
    'Ej. PCB-2026-00024':'e.g. PCB-2026-00024',
    'Buscar':'Search',
    'Buscando boleta…':'Looking up ticket…',
    'No encontramos esa boleta. Verifica el código.':'We couldn’t find that ticket. Check the code.',
    'Error al buscar la boleta.':'Error looking up the ticket.',
    'Técnico asignado':'Assigned technician','Aún no asignado':'Not assigned yet',
    'Ubicación':'Location','No indicada':'Not specified','Última actualización':'Last update','Solución / cierre':'Solution / closure',
    'Evalúa el servicio':'Rate the service','Calificación':'Rating','Comentario':'Comment','Sugerencia':'Suggestion',
    '★★★★★ Excelente':'★★★★★ Excellent','★★★★ Muy bueno':'★★★★ Very good','★★★ Bueno':'★★★ Good','★★ Regular':'★★ Fair','★ Necesita mejorar':'★ Needs improvement',
    'Enviar evaluación':'Send rating','Gracias por evaluar el servicio':'Thank you for rating the service',
    'La boleta no existe o aún no puede evaluarse.':'The ticket does not exist or cannot be rated yet.',
    'Calificación inválida.':'Invalid rating.','Boleta no encontrada.':'Ticket not found.',
    // Estados y prioridades
    'Nueva':'New','Evaluación':'Triage','Asignada':'Assigned','En proceso':'In progress','Esperando usuario':'Waiting on user',
    'Esperando pieza':'Waiting for parts','Resuelta':'Resolved','Cerrada':'Closed','Cancelada':'Cancelled',
    'Crítica':'Critical','Alta':'High','Media':'Medium','Baja':'Low',
    // Acceso
    'Centro de servicio técnico':'Technical service center',
    'Acceso seguro':'Secure sign-in',
    'Selecciona el tipo de cuenta e inicia sesión con el usuario y la contraseña correspondientes.':'Choose the account type and sign in with the matching user and password.',
    'Administrador':'Administrator','Técnico':'Technician','Contraseña':'Password',
    'usuario@escuela.pr':'user@school.pr',
    'Entrar como técnico':'Sign in as technician','Entrar como administrador':'Sign in as administrator',
    'Verificando…':'Verifying…','No se pudo iniciar sesión.':'Could not sign in.',
    '← Volver a crear una boleta':'← Back to create a ticket'
  };
  const PATTERNS=[
    [/^Creada (.+)$/,'Created $1'],
    [/^(.+): excede 8MB$/,'$1: exceeds 8MB']
  ];
  const norm=s=>s.replace(/‑/g,'-').replace(/\s+/g,' ').trim();
  const DICT={};for(const k in EN) DICT[norm(k)]=EN[k];

  function translate(str){
    if(prefs.lang!=='en'||!str) return str;
    const key=norm(str);if(!key) return str;
    let out=DICT[key];
    if(out===undefined){for(const [re,rep] of PATTERNS){if(re.test(key)){out=key.replace(re,rep);break}}}
    if(out===undefined) return str;
    const lead=str.match(/^\s*/)[0], trail=str.match(/\s*$/)[0];
    return lead+out+trail;
  }

  /* ---------- Traducción del DOM ---------- */
  const textRec=new WeakMap();   // nodo de texto → {orig, shown}
  const attrRec=new WeakMap();   // elemento → {attr: {orig, shown}}
  const ATTRS=['placeholder','aria-label','title'];
  const SKIP='script,style,noscript,[data-no-i18n]';

  function doText(node){
    const parent=node.parentElement;
    if(!parent||parent.closest(SKIP)) return;
    const cur=node.nodeValue;
    let rec=textRec.get(node);
    if(!rec||cur!==rec.shown) rec={orig:cur};
    // Las opciones sin value usan su texto como valor: se fija el original para que los datos sigan en español.
    if(parent.tagName==='OPTION'&&!parent.hasAttribute('value')) parent.setAttribute('value',rec.orig.trim());
    const out=translate(rec.orig);
    rec.shown=out;textRec.set(node,rec);
    if(cur!==out) node.nodeValue=out;
  }
  function doAttrs(el){
    if(el.closest(SKIP)) return;
    let recs=attrRec.get(el);
    for(const a of ATTRS){
      if(!el.hasAttribute(a)) continue;
      recs=recs||{};
      const cur=el.getAttribute(a);
      let rec=recs[a];
      if(!rec||cur!==rec.shown) rec={orig:cur};
      const out=translate(rec.orig);
      rec.shown=out;recs[a]=rec;
      if(cur!==out) el.setAttribute(a,out);
    }
    if(recs) attrRec.set(el,recs);
  }
  function walk(rootNode){
    if(rootNode.nodeType===3){doText(rootNode);return}
    if(rootNode.nodeType!==1) return;
    doAttrs(rootNode);
    const tw=document.createTreeWalker(rootNode,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
    let n;while((n=tw.nextNode())){n.nodeType===3?doText(n):doAttrs(n)}
  }
  let titleOrig=null;
  function applyLang(){
    if(!I18N_PAGE) return;
    root.lang=prefs.lang;
    if(titleOrig===null) titleOrig=document.title;
    document.title=translate(titleOrig);
    if(document.body) walk(document.body);
    root.classList.remove('i18n-loading');
  }
  function observe(){
    if(!I18N_PAGE) return;
    new MutationObserver(muts=>{
      for(const m of muts){
        if(m.type==='childList') m.addedNodes.forEach(walk);
        else if(m.type==='characterData') doText(m.target);
        else if(m.type==='attributes') doAttrs(m.target);
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  }

  /* ---------- Controles en el encabezado ---------- */
  const UI={
    es:{toDark:'Cambiar a tema oscuro',toLight:'Cambiar a tema claro',toLang:'Switch to English',title:'Personaliza tu experiencia',
        sub:'Escoge cómo quieres ver PCB TechDesk. Puedes cambiarlo luego con los botones de arriba.',theme:'Tema',light:'Claro',dark:'Oscuro',lang:'Idioma',go:'Continuar'},
    en:{toDark:'Switch to dark theme',toLight:'Switch to light theme',toLang:'Cambiar a español',title:'Customize your experience',
        sub:'Choose how you want to see PCB TechDesk. You can change it later with the buttons at the top.',theme:'Theme',light:'Light',dark:'Dark',lang:'Language',go:'Continue'}
  };
  const ui=()=>UI[I18N_PAGE?prefs.lang:'es'];
  let controls=null;
  function renderControls(){
    if(!controls) return;
    const t=ui();
    const themeBtn=controls.querySelector('[data-pref="theme"]');
    themeBtn.textContent=prefs.theme==='dark'?'☀️':'🌙';
    themeBtn.setAttribute('aria-label',prefs.theme==='dark'?t.toLight:t.toDark);
    themeBtn.title=themeBtn.getAttribute('aria-label');
    const langBtn=controls.querySelector('[data-pref="lang"]');
    if(langBtn){langBtn.textContent=prefs.lang==='en'?'ES':'EN';langBtn.setAttribute('aria-label',t.toLang);langBtn.title=t.toLang}
  }
  function mountControls(){
    controls=document.createElement('div');
    controls.className='prefs-controls';
    controls.setAttribute('data-no-i18n','');
    controls.innerHTML='<button type="button" class="icon-btn prefs-btn" data-pref="theme"></button>'+(I18N_PAGE?'<button type="button" class="icon-btn prefs-btn prefs-lang" data-pref="lang"></button>':'');
    controls.addEventListener('click',e=>{
      const b=e.target.closest('[data-pref]');if(!b) return;
      if(b.dataset.pref==='theme') set({theme:prefs.theme==='dark'?'light':'dark'});
      else set({lang:prefs.lang==='en'?'es':'en'});
    });
    const host=document.querySelector('.top-actions,.header-actions,.app-header');
    if(host) host.prepend(controls); else {controls.classList.add('prefs-floating');document.body.appendChild(controls)}
    renderControls();
  }

  /* ---------- Popup de bienvenida ---------- */
  function showWelcome(){
    const overlay=document.createElement('div');
    overlay.className='prefs-overlay';
    overlay.setAttribute('data-no-i18n','');
    overlay.innerHTML='<div class="prefs-card" role="dialog" aria-modal="true" aria-labelledby="prefsTitle"></div>';
    const card=overlay.firstChild;
    const opt=(group,value,icon,label)=>`<button type="button" class="prefs-option${prefs[group]===value?' active':''}" data-group="${group}" data-value="${value}" aria-pressed="${prefs[group]===value}"><span class="prefs-option-icon">${icon}</span>${label}</button>`;
    function render(){
      const t=UI[prefs.lang];
      card.innerHTML=`<div class="brand-mark">PCB</div><h2 id="prefsTitle">${t.title}</h2><p>${t.sub}</p>`+
        `<div class="prefs-group"><span>${t.lang}</span><div class="prefs-options">${opt('lang','es','🇵🇷','Español')}${opt('lang','en','🇺🇸','English')}</div></div>`+
        `<div class="prefs-group"><span>${t.theme}</span><div class="prefs-options">${opt('theme','light','☀️',t.light)}${opt('theme','dark','🌙',t.dark)}</div></div>`+
        `<button type="button" class="btn btn-primary prefs-go">${t.go}</button>`;
    }
    function close(){save(prefs);overlay.remove();document.removeEventListener('keydown',onKey)}
    function onKey(e){if(e.key==='Escape') close()}
    card.addEventListener('click',e=>{
      const b=e.target.closest('.prefs-option');
      if(b){set({[b.dataset.group]:b.dataset.value},false);render();card.querySelector(`[data-value="${b.dataset.value}"]`)?.focus();return}
      if(e.target.closest('.prefs-go')) close();
    });
    document.addEventListener('keydown',onKey);
    render();
    document.body.appendChild(overlay);
    card.querySelector('.prefs-option.active')?.focus();
  }

  function set(change,persist=true){
    const langChanged=change.lang&&change.lang!==prefs.lang;
    Object.assign(prefs,change);
    if(persist) save(prefs);
    applyTheme();
    if(langChanged) applyLang();
    renderControls();
  }

  window.PCBPrefs={get:()=>({...prefs}),set,t:translate,applyChartTheme};

  function init(){
    applyLang();
    observe();
    mountControls();
    if(I18N_PAGE&&!stored) showWelcome();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
