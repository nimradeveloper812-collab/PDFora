import { UploadCloud } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const copy = {
  en: ['Select PDF file', 'Select PDF files', 'Choose files', 'or drag and drop here', 'Release to add', 'per file', 'total'],
  ur: ['پی ڈی ایف منتخب کریں', 'پی ڈی ایف فائلیں منتخب کریں', 'فائلیں منتخب کریں', 'یا یہاں ڈریگ اور ڈراپ کریں', 'یہاں چھوڑیں', 'فی فائل', 'مجموعی حد'],
  ar: ['اختر ملف PDF', 'اختر ملفات PDF', 'اختر الملفات', 'أو اسحب الملفات وأفلتها هنا', 'أفلت هنا للإضافة', 'لكل ملف', 'إجمالاً'],
  es: ['Seleccionar PDF', 'Seleccionar archivos PDF', 'Elegir archivos', 'o arrastra y suelta aquí', 'Suelta para añadir', 'por archivo', 'en total'],
};

// The surrounding tool owns the input, validation and drag handlers.
export default function UploadPrompt({ dragging, multiple, formats, limit, total }) {
  const { lang } = useLanguage();
  const [single, many, choose, drop, release, perFile, combined] = copy[lang] || copy.en;
  const type = formats ? formats.split(',')[0].split(' ')[0] : 'PDF';
  return (
    <>
      <div aria-hidden="true" className="paper-stack" dir="ltr">
        <div><strong>{type}</strong></div>
      </div>
      <button className="select-files" type="button">
        <UploadCloud size={22} aria-hidden />
        {formats ? choose : multiple ? many : single}
      </button>
      <p className="drop-hint">{dragging ? release : drop}</p>
      <div className="file-requirements">
        <span dir="ltr">{formats?.replace(/ (files|images)$/i, '') || 'PDF'}</span>
        {limit && <span><bdi>{limit} MB</bdi> {perFile}</span>}
        {total && <span><bdi>{total} MB</bdi> {combined}</span>}
      </div>
    </>
  );
}
