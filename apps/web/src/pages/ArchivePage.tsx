import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText, Download, Calendar, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { Tabs } from '../shared/ui/Tabs';
import { Button } from '../shared/ui/Button';

// Mock data
const mockDocs = [
    { id: 1, title: 'Результаты ОАК и БХ', date: '12 марта 2026', type: 'PDF' },
    { id: 2, title: 'УЗИ брюшной полости', date: '10 фев 2025', type: 'PDF' },
    { id: 3, title: 'Паспорт питомца (Скан)', date: '1 янв 2024', type: 'IMG' },
];

const mockPhotos = [
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1537151608804-ea2aa1427189?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400',
];

export function ArchivePage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Документы');

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in fade-in duration-500">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 flex items-center justify-between px-4 py-4 shadow-sm">
                <button 
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Архив</h1>
                    <p className="text-xs text-neutral-500 font-medium">Медицинские файлы</p>
                </div>
            </header>

            {/* Filter Tabs */}
            <div className="bg-white px-4 pt-4 pb-2 shadow-sm relative z-40">
                <Tabs 
                    tabs={['Документы', 'Фотогалерея']} 
                    activeTab={activeTab} 
                    onChange={setActiveTab}
                />
            </div>

            <main className="flex-1 p-4">
                {activeTab === 'Документы' ? (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <Button variant="outline" className="w-full mb-2 h-12 border-dashed border-2 border-primary-200 text-primary-600 hover:bg-primary-50 bg-white shadow-soft transition-all" onClick={() => alert('Загрузка документа')}>
                            <UploadCloud size={20} className="mr-2" /> Загрузить файл
                        </Button>
                        
                        {mockDocs.map(doc => (
                            <div key={doc.id} className="bg-white p-4 rounded-3xl shadow-soft border border-neutral-100 flex items-center gap-4 hover:border-primary-200 transition-colors cursor-pointer group active:scale-[0.98]">
                                <div className="w-12 h-12 rounded-2xl bg-accent-blue-50 text-accent-blue-500 flex items-center justify-center shrink-0 border border-accent-blue-100">
                                    <FileText size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-neutral-900 truncate">{doc.title}</h3>
                                    <div className="flex items-center gap-2 text-xs text-neutral-500 mt-1 font-medium">
                                        <Calendar size={12} /> {doc.date}
                                        <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                                        {doc.type}
                                    </div>
                                </div>
                                <button className="w-10 h-10 flex items-center justify-center rounded-full text-neutral-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-colors" onClick={(e) => { e.stopPropagation(); alert('Скачивание файла'); }}>
                                    <Download size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <Button variant="outline" className="w-full mb-4 h-12 border-dashed border-2 border-primary-200 text-primary-600 hover:bg-primary-50 bg-white shadow-soft transition-all" onClick={() => alert('Загрузка фото')}>
                            <ImageIcon size={20} className="mr-2" /> Добавить снимок
                        </Button>

                        <div className="grid grid-cols-3 gap-2">
                            {mockPhotos.map((url, idx) => (
                                <div key={idx} className="aspect-square bg-neutral-200 rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm border border-neutral-100" onClick={() => alert('Просмотр фото')}>
                                    <img src={url} alt="Pet photo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
