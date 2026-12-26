/**
 * SMART OPR GENERATOR — SEKOLAH KEBANGSAAN KELAPA SAWIT NO. 5
 * Backend 2026-12-26: Google Sheets + Google Drive, JSONP read/verify
 * Deploy: Web App, Execute as Me, access Anyone (if permitted by organisation).
 */
const OPR_SHEET_ID = '1m5BKG3I86TjLAc-J3nnFstbd4s-KTr6Ms-nDy_jvAMI';
const OPR_DRIVE_FOLDER_ID = '1p15muaM4GAsNUhLlOXW8HuYRGRFEBql-';
const OPR_TAB_NAME = 'Laporan OPR';
const OPR_HEADERS = [
  'ID Laporan', 'Tarikh Cipta', 'Nama Program', 'Unit', 'Tarikh Mula',
  'Tarikh Akhir', 'Tempat', 'Sasaran Peserta', 'Objektif', 'Kekuatan',
  'Kelemahan', 'Penambahbaikan', 'Nama Guru', 'Jawatan Guru',
  'Gambar 1 (URL)', 'Gambar 2 (URL)', 'Gambar 3 (URL)'
];

function doGet(e) {
  const p = (e && e.parameter) || {};
  let result;
  try {
    if (p.action === 'health' || !p.action) {
      const sheet = getOPRSheet_();
      const folder = DriveApp.getFolderById(OPR_DRIVE_FOLDER_ID);
      result = {status:'success', message:'Google Sheet dan Google Drive boleh diakses.',
        sheetName:sheet.getName(), folderName:folder.getName(), count:Math.max(0,sheet.getLastRow()-1)};
    } else if (p.action === 'read') {
      result = {status:'success', data:readAllReports_()};
    } else if (p.action === 'verify') {
      if (!p.id) throw new Error('Parameter id diperlukan.');
      const report = readAllReports_().find(r => String(r.id) === String(p.id)) || null;
      result = {status:'success', exists:!!report, report:report};
    } else {
      result = {status:'error',message:'Aksi GET tidak dikenali.'};
    }
  } catch (err) {
    result = {status:'error',message:describeError_(err)};
  }
  return respond_(result, p.callback);
}

function doPost(e) {
  let lock;
  try {
    if (!e || !e.postData || !e.postData.contents) throw new Error('Data POST kosong.');
    const body = JSON.parse(e.postData.contents);
    const action = String(body.action || '');
    if (body.sheetId && body.sheetId !== OPR_SHEET_ID) throw new Error('Sheet ID tidak sepadan dengan konfigurasi.');
    if (body.folderId && body.folderId !== OPR_DRIVE_FOLDER_ID) throw new Error('Folder Drive ID tidak sepadan dengan konfigurasi.');
    if (!['create','update','delete'].includes(action)) throw new Error('Aksi POST tidak sah.');

    lock = LockService.getScriptLock();
    lock.waitLock(25000);
    const sheet = getOPRSheet_();

    if (action === 'delete') {
      const id = String(body.id || '').trim();
      if (!id) throw new Error('ID laporan diperlukan untuk pemadaman.');
      const row = findReportRow_(sheet,id);
      if (row) sheet.deleteRow(row);
      SpreadsheetApp.flush();
      return respond_({status:'success',id:id,deleted:!!row});
    }

    const r = body.report;
    if (!r || typeof r !== 'object') throw new Error('Objek laporan diperlukan.');
    const id = String(r.id || '').trim();
    if (!id) throw new Error('ID laporan kosong.');
    if (!String(r.namaProgram || '').trim()) throw new Error('Nama program diperlukan.');

    const existingRow = findReportRow_(sheet,id);
    if (action === 'create' && existingRow) {
      throw new Error('ID laporan sudah wujud. Cuba simpan semula sebagai laporan baharu.');
    }
    const oldImages = existingRow ? sheet.getRange(existingRow,15,1,3).getValues()[0] : ['', '', ''];
    const images = [];
    let uploadCount = 0;
    const folder = DriveApp.getFolderById(OPR_DRIVE_FOLDER_ID);
    const inputImages = Array.isArray(r.images) ? r.images : [];
    for (let i=0; i<3; i++) {
      const src = String(inputImages[i] || '');
      if (/^data:image\//i.test(src)) {
        images.push(uploadImage_(src,folder,id+'_gambar_'+(i+1)));
        uploadCount++;
      } else if (/^https?:\/\//i.test(src)) {
        images.push(src);
      } else {
        images.push(''); // foto yang dipadam kekal dipadam
      }
    }

    const values = [id,txt_(r.timestamp) || Utilities.formatDate(new Date(),Session.getScriptTimeZone(),'dd/MM/yyyy'),
      txt_(r.namaProgram),txt_(r.unit),txt_(r.tarikhMula),txt_(r.tarikhAkhir),
      txt_(r.tempat),txt_(r.sasaran),txt_(r.objektif),txt_(r.kekuatan),
      txt_(r.kelemahan),txt_(r.penambahbaikan),txt_(r.namaGuru),txt_(r.jawatanGuru),
      images[0],images[1],images[2]];
    if (existingRow) {
      sheet.getRange(existingRow,1,1,17).setValues([values]);
    } else {
      sheet.appendRow(values);
    }
    SpreadsheetApp.flush();
    return respond_({status:'success',id:id,uploadedImages:uploadCount,
      message:existingRow?'Laporan dikemas kini.':'Laporan disimpan.'});
  } catch (err) {
    console.error(err);
    return respond_({status:'error',message:describeError_(err)});
  } finally {
    if (lock) {try {lock.releaseLock();}catch(ignore) {}}
  }
}

/** Jalankan sekali secara manual dalam editor Apps Script. */
function UJI_SAMBUNGAN() {
  const sheet = getOPRSheet_();
  const folder = DriveApp.getFolderById(OPR_DRIVE_FOLDER_ID);
  console.log('BERJAYA — Sheet: '+sheet.getName()+' | Folder: '+folder.getName());
  return {sheet:sheet.getName(),folder:folder.getName()};
}

/** Ujian tulis sebenar: bina dan padam satu rekod ujian dalam Sheet. */
function UJI_TULIS_SHEET() {
  const sheet = getOPRSheet_();
  const id = 'UJI-'+Date.now();
  sheet.appendRow([id,new Date(),'UJIAN SAMBUNGAN SK KELAPA SAWIT NO. 5']);
  SpreadsheetApp.flush();
  const row = findReportRow_(sheet,id);
  if (!row) throw new Error('Rekod ujian tidak dapat ditemui selepas ditulis.');
  sheet.deleteRow(row);
  console.log('BERJAYA — ujian tulis dan padam rekod Sheet.');
}

/** Ujian tulis sebenar: cipta dan padam satu fail teks kecil dalam folder Drive. */
function UJI_TULIS_DRIVE() {
  const folder = DriveApp.getFolderById(OPR_DRIVE_FOLDER_ID);
  const file = folder.createFile('UJI_OPR_'+Date.now()+'.txt','Ujian akses menulis folder OPR.');
  const id = file.getId();
  file.setTrashed(true);
  console.log('BERJAYA — ujian cipta dan padam fail Drive: '+id);
}

function getOPRSheet_() {
  const ss = SpreadsheetApp.openById(OPR_SHEET_ID);
  let sheet = ss.getSheetByName(OPR_TAB_NAME);
  if (!sheet) {
    // Hormati data sedia ada daripada versi terdahulu.
    const tabs = ss.getSheets();
    sheet = tabs.find(s=>String(s.getRange(1,1).getValue()).trim()==='ID Laporan') || null;
    if (!sheet) sheet = ss.insertSheet(OPR_TAB_NAME);
  }
  if (sheet.getLastRow()===0 || !String(sheet.getRange(1,1).getValue()).trim()) {
    sheet.getRange(1,1,1,17).setValues([OPR_HEADERS]);
    sheet.getRange(1,1,1,17).setBackground('#dbeafe').setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (String(sheet.getRange(1,1).getValue()).trim()!=='ID Laporan') {
    throw new Error('Tab '+sheet.getName()+' tidak mempunyai header OPR yang betul. Jangan timpa data sedia ada.');
  }
  return sheet;
}

function findReportRow_(sheet,id) {
  const last=sheet.getLastRow();
  if(last<2) return 0;
  const finder=sheet.getRange(2,1,last-1,1).createTextFinder(id).matchEntireCell(true).findNext();
  return finder ? finder.getRow() : 0;
}

function readAllReports_() {
  const sheet=getOPRSheet_();
  const last=sheet.getLastRow();
  if(last<2) return [];
  const data=sheet.getRange(2,1,last-1,17).getValues();
  return data.filter(row=>row[0]||row[2]).map(row=>({
    id:txt_(row[0]), timestamp:sheetText_(row[1]),namaProgram:txt_(row[2]),
    unit:txt_(row[3]),tarikhMula:sheetDate_(row[4]),tarikhAkhir:sheetDate_(row[5]),
    tempat:txt_(row[6]),sasaran:txt_(row[7]),objektif:txt_(row[8]),
    kekuatan:txt_(row[9]),kelemahan:txt_(row[10]),penambahbaikan:txt_(row[11]),
    namaGuru:txt_(row[12]),jawatanGuru:txt_(row[13]),
    images:[txt_(row[14]),txt_(row[15]),txt_(row[16])]
  }));
}

function uploadImage_(dataUrl,folder,stem) {
  const m=/^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl);
  if(!m) throw new Error('Format gambar tidak sah. Gunakan JPG, PNG, WEBP atau GIF.');
  if(m[2].length>14*1024*1024) throw new Error('Gambar terlalu besar. Kurangkan saiz sebelum simpan.');
  const ext={ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'}[m[1].toLowerCase()];
  const bytes=Utilities.base64Decode(m[2]);
  const blob=Utilities.newBlob(bytes,m[1],stem+'_'+Date.now()+'.'+ext);
  const file=folder.createFile(blob);
  // Berkongsi imej kepada sesiapa yang ada pautan hanya jika polisi organisasi membenarkan.
  try {file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);} catch(e) {console.warn('Kebenaran perkongsian imej tidak dapat dibuka: '+e);}
  return file.getUrl();
}
function txt_(v){return v==null?'':String(v);}
function sheetText_(v){return v instanceof Date ? Utilities.formatDate(v,Session.getScriptTimeZone(),'dd/MM/yyyy') : txt_(v);}
function sheetDate_(v){
  if(v instanceof Date)return Utilities.formatDate(v,Session.getScriptTimeZone(),'yyyy-MM-dd');
  const s=txt_(v).trim();
  if(/^\d{2}\/\d{2}\/\d{4}$/.test(s)){const a=s.split('/');return a[2]+'-'+a[1]+'-'+a[0];}
  return s;
}
function describeError_(e){return e && e.message ? e.message : String(e);}
function respond_(obj,callback){
  const json=JSON.stringify(obj);
  if(callback) {
    if(!/^[A-Za-z_$][\w$]{0,90}$/.test(callback)) return ContentService.createTextOutput('/* callback tidak sah */').setMimeType(ContentService.MimeType.JAVASCRIPT);
    return ContentService.createTextOutput(callback+'('+json+');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
