// ══════════════════════════════════════════════════════════════════════════════
// MicroXLSX v2 — generador XLSX con estilos, merges y row/col dimensions
// Sin dependencias externas. Genera ZIP+XML válido para Excel/LibreOffice.
// ══════════════════════════════════════════════════════════════════════════════
const MicroXLSX = (function(){

  // ── CRC32 ──────────────────────────────────────────────────────────────────
  const _crcT=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let j=0;j<8;j++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c;}return t;})();
  function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=_crcT[(c^b[i])&0xFF]^(c>>>8);return(c^0xFFFFFFFF)>>>0;}

  // ── ZIP (stored) ───────────────────────────────────────────────────────────
  const _enc=new TextEncoder();
  function s2b(s){return _enc.encode(s);}
  function concat(arrs){const n=arrs.reduce((a,b)=>a+b.length,0),o=new Uint8Array(n);let p=0;for(const a of arrs){o.set(a,p);p+=a.length;}return o;}
  function colLtr(n){let s='';while(n>0){s=String.fromCharCode(65+(n-1)%26)+s;n=Math.floor((n-1)/26);}return s;}
  function addr(r,c){return colLtr(c+1)+(r+1);}
  function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  function zipEntry(name,data){
    const nb=s2b(name), db=typeof data==='string'?s2b(data):data;
    const crc=crc32(db), sz=db.length;
    const lh=new Uint8Array(30+nb.length), dv=new DataView(lh.buffer);
    dv.setUint32(0,0x04034b50,true);dv.setUint16(4,20,true);dv.setUint16(6,0,true);
    dv.setUint16(8,0,true);dv.setUint16(10,0,true);dv.setUint16(12,0,true);
    dv.setUint32(14,crc,true);dv.setUint32(18,sz,true);dv.setUint32(22,sz,true);
    dv.setUint16(26,nb.length,true);dv.setUint16(28,0,true);lh.set(nb,30);
    return {lh,db,crc,sz,nb};
  }
  function buildZip(files){
    const es=[];let off=0;
    for(const [n,d] of files){const e=zipEntry(n,d);es.push({...e,off});off+=e.lh.length+e.db.length;}
    const cd=[];
    for(const e of es){const c=new Uint8Array(46+e.nb.length),dv=new DataView(c.buffer);
      dv.setUint32(0,0x02014b50,true);dv.setUint16(4,20,true);dv.setUint16(6,20,true);
      dv.setUint16(8,0,true);dv.setUint16(10,0,true);dv.setUint16(12,0,true);dv.setUint16(14,0,true);
      dv.setUint32(16,e.crc,true);dv.setUint32(20,e.sz,true);dv.setUint32(24,e.sz,true);
      dv.setUint16(28,e.nb.length,true);dv.setUint32(40,0,true);dv.setUint32(42,e.off,true);
      c.set(e.nb,46);cd.push(c);}
    const cdb=concat(cd), eocd=new Uint8Array(22), ev=new DataView(eocd.buffer);
    ev.setUint32(0,0x06054b50,true);ev.setUint16(8,es.length,true);ev.setUint16(10,es.length,true);
    ev.setUint32(12,cdb.length,true);ev.setUint32(16,off,true);
    return concat([...es.map(e=>[e.lh,e.db]).flat(),cdb,eocd]);
  }

  // ── Registro de estilos ────────────────────────────────────────────────────
  function StyleRegistry(){
    this.numFmts=[];  // {id, fmt}
    this.fonts=[];    // {sz,bold,italic,color,name}
    this.fills=[];    // {type,fg}   — fills[0]='none', fills[1]='gray125' (req. por spec)
    this.borders=[];  // {left,right,top,bottom}  cada uno {style,color}
    this.xfs=[];      // {fontId,fillId,borderId,numFmtId,alignment:{h,v,wrap}}
    // Inicializar con los 2 fills obligatorios
    this.fills.push({type:'none'},{type:'pattern',pat:'gray125'});
    // font 0 (default)
    this.fonts.push({sz:10,bold:false,italic:false,color:'FF000000',name:'Arial'});
    // fill 0 = none (ya en fills[0]), border 0 = ninguno
    this.borders.push({});
    // xf 0 = default
    this.xfs.push({fontId:0,fillId:0,borderId:0,numFmtId:0});
  }
  StyleRegistry.prototype.addFont=function(f){
    const key=JSON.stringify(f);
    for(let i=0;i<this.fonts.length;i++)if(JSON.stringify(this.fonts[i])===key)return i;
    return this.fonts.push(f)-1;
  };
  StyleRegistry.prototype.addFill=function(f){
    const key=JSON.stringify(f);
    for(let i=0;i<this.fills.length;i++)if(JSON.stringify(this.fills[i])===key)return i;
    return this.fills.push(f)-1;
  };
  StyleRegistry.prototype.addBorder=function(b){
    const key=JSON.stringify(b);
    for(let i=0;i<this.borders.length;i++)if(JSON.stringify(this.borders[i])===key)return i;
    return this.borders.push(b)-1;
  };
  StyleRegistry.prototype.addNumFmt=function(fmt){
    const existing=this.numFmts.find(f=>f.fmt===fmt);
    if(existing)return existing.id;
    const id=164+this.numFmts.length; // user-defined start at 164
    this.numFmts.push({id,fmt}); return id;
  };
  StyleRegistry.prototype.addXf=function(opts){
    const key=JSON.stringify(opts);
    for(let i=0;i<this.xfs.length;i++)if(JSON.stringify(this.xfs[i])===key)return i;
    return this.xfs.push(opts)-1;
  };
  // opts = {sz,bold,italic,color,bg,border,align,valign,wrap,numFmt}
  StyleRegistry.prototype.style=function(opts={}){
    const fontId=this.addFont({
      sz:opts.sz||10, bold:!!opts.bold, italic:!!opts.italic,
      color:opts.color?'FF'+opts.color:'FF222222', name:'Arial'
    });
    const fillId=opts.bg?this.addFill({type:'pattern',pat:'solid',fg:'FF'+opts.bg}):0;
    const thin={style:'thin',color:'FFC8D4EE'};
    const bdr=opts.border||{left:thin,right:thin,top:thin,bottom:thin};
    const borderId=this.addBorder(bdr);
    const numFmtId=opts.numFmt?this.addNumFmt(opts.numFmt):0;
    return this.addXf({fontId,fillId,borderId,numFmtId,
      alignment:{h:opts.align||'left',v:opts.valign||'center',wrap:!!opts.wrap}});
  };

  StyleRegistry.prototype.toXml=function(){
    const nf=this.numFmts.map(f=>`<numFmt numFmtId="${f.id}" formatCode="${esc(f.fmt)}"/>`).join('');
    const fonts=this.fonts.map(f=>`<font><sz val="${f.sz}"/><name val="${esc(f.name)}"/>`+
      `<color rgb="${f.color}"/>`+(f.bold?'<b/>':'')+(f.italic?'<i/>':'')+'</font>').join('');
    const fills=this.fills.map(f=>{
      if(f.type==='none')return '<fill><patternFill patternType="none"/></fill>';
      if(f.pat==='gray125')return '<fill><patternFill patternType="gray125"/></fill>';
      return `<fill><patternFill patternType="${f.pat}"><fgColor rgb="${f.fg}"/></patternFill></fill>`;
    }).join('');
    const mkSide=s=>s?`<${s.side||'left'} style="${s.style}"><color rgb="${s.color||'FFC8D4EE'}"/></${s.side||'left'}>`:
      `<left/>`;
    const borders=this.borders.map(b=>{
      const L=b.left?`<left style="${b.left.style}"><color rgb="${b.left.color||'FFC8D4EE'}"/></left>`:'<left/>';
      const R=b.right?`<right style="${b.right.style}"><color rgb="${b.right.color||'FFC8D4EE'}"/></right>`:'<right/>';
      const T=b.top?`<top style="${b.top.style}"><color rgb="${b.top.color||'FFC8D4EE'}"/></top>`:'<top/>';
      const Bo=b.bottom?`<bottom style="${b.bottom.style}"><color rgb="${b.bottom.color||'FFC8D4EE'}"/></bottom>`:'<bottom/>';
      return `<border>${L}${R}${T}${Bo}<diagonal/></border>`;
    }).join('');
    const xfs=this.xfs.map(x=>{
      const al=x.alignment?`<alignment horizontal="${x.alignment.h}" vertical="${x.alignment.v}"${x.alignment.wrap?' wrapText="1"':''}/>`:''
      return `<xf numFmtId="${x.numFmtId}" fontId="${x.fontId}" fillId="${x.fillId}" borderId="${x.borderId}" xfId="0"${x.fillId>0?' applyFill="1"':''}${x.fontId>0?' applyFont="1"':''}${x.alignment?' applyAlignment="1"':''}>` +al+`</xf>`;
    }).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`+
      (nf?`<numFmts count="${this.numFmts.length}">${nf}</numFmts>`:'')+
      `<fonts count="${this.fonts.length}">${fonts}</fonts>`+
      `<fills count="${this.fills.length}">${fills}</fills>`+
      `<borders count="${this.borders.length}">${borders}</borders>`+
      `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>`+
      `<cellXfs count="${this.xfs.length}">${xfs}</cellXfs></styleSheet>`;
  };

  // ── Hoja XML ───────────────────────────────────────────────────────────────
  function sheetXml(ws, sst){
    const rows=ws._data||[];
    const merges=(ws._merges||[]).map(m=>`<mergeCell ref="${m}"/>`).join('');
    const colsXml=(ws._cols||[]).map((w,i)=>w?`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`:null).filter(Boolean).join('');
    const rowsXml=rows.map((row,r)=>{
      if(!row)return '';
      const h=(ws._rowH||[])[r];
      const rAttr=h?` ht="${h}" customHeight="1"`:'';
      const cells=row.map((cell,c)=>{
        if(cell==null||cell==='')return '';
        const a=addr(r,c);
        const s=cell.s!=null?` s="${cell.s}"`:'';
        const v=cell.v;
        if(typeof v==='number')return `<c r="${a}" t="n"${s}><v>${v}</v></c>`;
        if(typeof v==='boolean')return `<c r="${a}" t="b"${s}><v>${v?1:0}</v></c>`;
        const str=String(v);
        let idx=sst.indexOf(str);
        if(idx<0){idx=sst.length;sst.push(str);}
        return `<c r="${a}" t="s"${s}><v>${idx}</v></c>`;
      }).join('');
      return `<row r="${r+1}"${rAttr}>${cells}</row>`;
    }).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`+
      (colsXml?`<cols>${colsXml}</cols>`:'')+
      `<sheetData>${rowsXml}</sheetData>`+
      (merges?`<mergeCells count="${(ws._merges||[]).length}">${merges}</mergeCells>`:'')+
      `</worksheet>`;
  }

  // ── API pública ────────────────────────────────────────────────────────────
  function createWorkbook(){return {SheetNames:[],Sheets:{},_styles:new StyleRegistry()};}

  function addSheet(wb,name){
    const ws={_data:[],_merges:[],_cols:[],_rowH:[]};
    wb.SheetNames.push(name); wb.Sheets[name]=ws; return ws;
  }

  // setCell(ws, row0, col0, value, styleIdx)
  function setCell(ws,r,c,v,s){
    if(!ws._data[r])ws._data[r]=[];
    ws._data[r][c]={v,s:s||0};
  }

  // merge(ws, 'A1:C2')
  function merge(ws,ref){ws._merges.push(ref);}

  // setColWidth(ws, col0, width)
  function setColWidth(ws,c,w){ws._cols[c]=w;}

  // setRowHeight(ws, row0, height)
  function setRowHeight(ws,r,h){ws._rowH[r]=h;}

  function write(wb){
    const sst=[];
    const sheets=wb.SheetNames.map((name,i)=>({name,xml:sheetXml(wb.Sheets[name],sst)}));
    const sstXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${sst.length}" uniqueCount="${sst.length}">`+
      sst.map(s=>`<si><t xml:space="preserve">${esc(s)}</t></si>`).join('')+'</sst>';
    const wbXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">`+
      `<sheets>${sheets.map((s,i)=>`<sheet name="${esc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
    const wbRels=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`+
      sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')+
      `<Relationship Id="rIdSST" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>`+
      `<Relationship Id="rIdSty" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
    const ct=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">`+
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>`+
      `<Default Extension="xml" ContentType="application/xml"/>`+
      `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>`+
      `<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>`+
      `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`+
      sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')+
      `</Types>`;
    const dotRels=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`+
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`+
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
    const files=[
      ['_rels/.rels',dotRels],['[Content_Types].xml',ct],
      ['xl/workbook.xml',wbXml],['xl/_rels/workbook.xml.rels',wbRels],
      ['xl/sharedStrings.xml',sstXml],['xl/styles.xml',wb._styles.toXml()],
      ...sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,s.xml]),
    ];
    return buildZip(files);
  }

  return {createWorkbook, addSheet, setCell, merge, setColWidth, setRowHeight, write};
})();

// Instalar siempre como XLSX global
window.XLSX = {
  utils: {
    book_new: ()=>MicroXLSX.createWorkbook(),
    // Compatibilidad con código legado que usa aoa_to_sheet
    aoa_to_sheet: (aoa)=>{
      const ws={_data:[],_merges:[],_cols:[],_rowH:[]};
      aoa.forEach((row,r)=>{if(row)row.forEach((v,c)=>{if(v!=null&&v!==''){{if(!ws._data[r])ws._data[r]=[];ws._data[r][c]={v,s:0};}}});});
      return ws;
    },
    book_append_sheet: (wb,ws,name)=>{wb.SheetNames.push(name);wb.Sheets[name]=ws;},
  },
  write: (wb)=>MicroXLSX.write(wb),
  // API extendida
  addSheet: MicroXLSX.addSheet,
  setCell: MicroXLSX.setCell,
  merge: MicroXLSX.merge,
  setColWidth: MicroXLSX.setColWidth,
  setRowHeight: MicroXLSX.setRowHeight,
};
console.log('MicroXLSX v2 listo (estilos + merges + dimensiones)');


