import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Scissors, Minimize2, FileText, FileImage, Image, Table, Presentation, RotateCw, Lock, Unlock, Crop, Trash2, ScanLine, Code, ScanText, FileDown, FileOutput } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const details = {
  'merge-pdf': [Layers, 'blue', 'Combine multiple PDFs in your preferred order.'],
  'split-pdf': [Scissors, 'orange', 'Separate pages or extract a page range.'],
  'compress-pdf': [Minimize2, 'green', 'Reduce file size for sharing and uploads.'],
  'pdf-to-word': [FileText, 'blue', 'Turn PDF pages into a Word document.'],
  'word-to-pdf': [FileOutput, 'red', 'Save a DOC or DOCX file as a PDF.'],
  'jpg-to-pdf': [Image, 'purple', 'Combine photos into a single PDF.'],
  'pdf-to-excel': [Table, 'green', 'Extract tables into an Excel spreadsheet.'],
  'pdf-to-text': [ScanText, 'orange', 'Read text from PDFs and scans with OCR.'],
  'excel-to-pdf': [Table, 'green'],
  'powerpoint-to-pdf': [Presentation, 'orange'],
  'pdf-to-powerpoint': [Presentation, 'orange'],
  'rotate-pdf': [RotateCw, 'blue'],
  'protect-pdf': [Lock, 'purple'],
  'unlock-pdf': [Unlock, 'green'],
  'crop-pdf': [Crop, 'orange'],
  'remove-pages-pdf': [Trash2, 'red'],
  'scan-to-pdf': [ScanLine, 'blue'],
  'html-to-pdf': [Code, 'purple'],
  'base64-to-pdf': [Code, 'blue'],
  'compress-to-kb': [FileDown, 'green'],
  'png-to-pdf': [FileImage, 'purple'],
};

const captions = {
  'merge-pdf': {ur:'متعدد فائلیں اپنی ترتیب سے جوڑیں۔', ar:'ادمج ملفات متعددة بالترتيب الذي تختاره.', es:'Combina varios PDF en el orden que elijas.'},
  'split-pdf': {ur:'مخصوص صفحات الگ کریں۔', ar:'افصل صفحات محددة من الملف.', es:'Separa páginas o extrae un intervalo.'},
  'compress-pdf': {ur:'شیئر کرنے کے لیے فائل کا سائز کم کریں۔', ar:'قلّل حجم الملف لتسهيل مشاركته.', es:'Reduce el tamaño del archivo para compartirlo.'},
  'pdf-to-word': {ur:'پی ڈی ایف سے ورڈ دستاویز بنائیں۔', ar:'حوّل صفحات PDF إلى مستند Word.', es:'Convierte páginas PDF en un documento Word.'},
  'word-to-pdf': {ur:'ورڈ دستاویز کو پی ڈی ایف میں محفوظ کریں۔', ar:'احفظ مستند Word بصيغة PDF.', es:'Guarda un documento de Word como PDF.'},
  'jpg-to-pdf': {ur:'تصاویر کو ایک پی ڈی ایف میں یکجا کریں۔', ar:'اجمع الصور في ملف PDF واحد.', es:'Reúne fotos en un solo PDF.'},
  'pdf-to-excel': {ur:'ٹیبلز کو ایکسل شیٹ میں نکالیں۔', ar:'استخرج الجداول إلى ملف Excel.', es:'Extrae tablas a una hoja de Excel.'},
  'pdf-to-text': {ur:'اسکین شدہ صفحات سے متن نکالیں۔', ar:'استخرج النص من الصفحات الممسوحة ضوئيًا.', es:'Extrae texto de documentos escaneados con OCR.'},
  'excel-to-pdf': {ur:'ایکسل شیٹس کو پی ڈی ایف بنائیں۔', ar:'حوّل جداول Excel إلى PDF.', es:'Guarda hojas de Excel como PDF.'},
  'powerpoint-to-pdf': {ur:'سلائیڈز کو پی ڈی ایف بنائیں۔', ar:'حوّل الشرائح إلى PDF.', es:'Convierte diapositivas en PDF.'},
  'pdf-to-powerpoint': {ur:'صفحات سے پریزنٹیشن بنائیں۔', ar:'أنشئ عرضًا تقديميًا من الصفحات.', es:'Crea una presentación a partir de un PDF.'},
  'rotate-pdf': {ur:'صفحات کی سمت درست کریں۔', ar:'صحّح اتجاه الصفحات.', es:'Corrige la orientación de las páginas.'},
  'protect-pdf': {ur:'فائل کو پاس ورڈ سے محفوظ کریں۔', ar:'احمِ الملف بكلمة مرور.', es:'Protege tu PDF con una contraseña.'},
  'unlock-pdf': {ur:'اپنی فائل سے پاس ورڈ ہٹائیں۔', ar:'أزل كلمة المرور من ملفك.', es:'Quita la contraseña de tu archivo.'},
  'crop-pdf': {ur:'اضافی حاشیے ہٹائیں۔', ar:'قصّ الهوامش الزائدة.', es:'Recorta los márgenes sobrantes.'},
  'remove-pages-pdf': {ur:'غیر ضروری صفحات حذف کریں۔', ar:'احذف الصفحات غير المطلوبة.', es:'Elimina las páginas que no necesitas.'},
  'scan-to-pdf': {ur:'کیمرے کے اسکین سے پی ڈی ایف بنائیں۔', ar:'حوّل صور الكاميرا إلى PDF.', es:'Crea un PDF con capturas de la cámara.'},
  'html-to-pdf': {ur:'ایچ ٹی ایم ایل سے پی ڈی ایف بنائیں۔', ar:'حوّل ملفات HTML إلى PDF.', es:'Convierte archivos HTML en PDF.'},
  'base64-to-pdf': {ur:'بیس 64 اور پی ڈی ایف کو باہم تبدیل کریں۔', ar:'حوّل بين Base64 وPDF.', es:'Convierte entre Base64 y PDF.'},
  'compress-to-kb': {ur:'فائل کا مطلوبہ سائز منتخب کریں۔', ar:'اختر الحجم المستهدف للملف.', es:'Elige un tamaño objetivo en KB.'},
  'png-to-pdf': {ur:'پی این جی تصاویر کو پی ڈی ایف بنائیں۔', ar:'حوّل صور PNG إلى PDF.', es:'Convierte imágenes PNG a PDF.'},
};

export default function ToolCard({ tool }) {
  const { t, lang } = useLanguage();
  const [Icon, color, summary] = details[tool.id] || [FileText, 'blue'];
  return (
    <Link to={tool.path} className="pdf-tool group">
      <span className={'tool-symbol ' + color}><Icon size={25} strokeWidth={2} aria-hidden /></span>
      <ArrowUpRight size={18} className="tool-arrow rtl:-scale-x-100" aria-hidden />
      <h3>{t(tool)}</h3>
      <p dir="auto">{captions[tool.id]?.[lang] || summary || tool.shortDesc || tool.description}</p>
    </Link>
  );
}