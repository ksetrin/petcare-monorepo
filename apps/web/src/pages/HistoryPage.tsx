import React, { useState } from 'react';
import { Syringe, Pill, FileText, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Tabs } from '../shared/ui/Tabs';
import { Badge } from '../shared/ui/Badge';
import { cn } from '../shared/lib/utils';
import { Modal } from '../shared/ui/Modal';

// Моковые данные для ленты событий
const mockHistory = [
  { id: 1, type: 'vaccine', title: 'Вакцинация (Нобивак)', date: '12 марта 2026', clinic: 'Ветклиника "Айболит"', status: 'completed' },
  { id: 2, type: 'pill', title: 'Симпарика (от клещей)', date: '1 марта 2026', dose: '1 таблетка (20мг)', status: 'completed' },
  { id: 3, type: 'note', title: 'Осмотр стоматолога', date: '28 фев 2026', text: 'Почистили зубы, налета нет. Рекомендована паста со вкусом печени.', status: 'info' },
  { id: 4, type: 'pill', title: 'Глистогонное (Мильбемакс)', date: '15 фев 2026', dose: '1 таблетка', status: 'completed' },
  { id: 5, type: 'vaccine', title: 'Вакцинация (Бешенство)', date: '10 фев 2025', clinic: 'Государственная СББЖ', status: 'completed' },
];

export function HistoryPage() {
  const [activeTab, setActiveTab] = useState('Все');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [actionEvent, setActionEvent] = useState<any>(null);
  
  const filtered = activeTab === 'Все' 
    ? mockHistory 
    : mockHistory.filter(item => {
        if (activeTab === 'Вакцины') return item.type === 'vaccine';
        if (activeTab === 'Препараты') return item.type === 'pill';
        if (activeTab === 'Заметки') return item.type === 'note';
        return true;
      });

  return (
    <div className="flex flex-col gap-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500 pt-2 h-full">
      {/* Header */}
      <header className="flex justify-between items-center mt-2 px-4 shadow-none">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">История</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Медицинская карта и дневник</p>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="px-4 -mx-4">
        <Tabs 
          tabs={['Все', 'Вакцины', 'Препараты', 'Заметки']} 
          activeTab={activeTab} 
          onChange={setActiveTab}
          className="px-4"
        />
      </div>

      {/* Event Feed */}
      <div className="flex flex-col gap-4 px-4 overflow-y-auto pb-6">
        {filtered.map(item => (
          <div key={item.id} onClick={() => setSelectedEvent(item)} className="bg-white p-4 rounded-3xl shadow-card flex gap-4 items-start border border-neutral-100 cursor-pointer hover:border-primary-200 transition-colors active:scale-[0.98]">
            
            {/* Иконка события */}
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border",
              item.type === 'vaccine' && "bg-accent-purple-50 text-accent-purple-600 border-accent-purple-100",
              item.type === 'pill' && "bg-accent-orange-50 text-accent-orange-600 border-accent-orange-100",
              item.type === 'note' && "bg-accent-blue-50 text-accent-blue-600 border-accent-blue-100"
            )}>
              {item.type === 'vaccine' && <Syringe size={22} />}
              {item.type === 'pill' && <Pill size={22} />}
              {item.type === 'note' && <FileText size={22} />}
            </div>
            
            {/* Содержимое события */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-neutral-900 leading-tight truncate pr-2">{item.title}</h3>
                <button onClick={(e) => { e.stopPropagation(); setActionEvent(item); }} className="text-neutral-400 hover:text-neutral-600 p-1 -mr-2 -mt-1 active:scale-95 transition-transform"><MoreVertical size={18}/></button>
              </div>
              <p className="text-xs text-neutral-500 mb-2.5 font-medium">{item.date}</p>
              
              {/* Детали */}
              <div className="bg-neutral-50 rounded-2xl p-3 mb-3 border border-neutral-100/50">
                  {item.clinic && <p className="text-sm text-neutral-700 mb-1 leading-snug"><span className="text-neutral-400 text-xs uppercase tracking-wider block mb-0.5">Клиника</span> {item.clinic}</p>}
                  {item.dose && <p className="text-sm text-neutral-700 mb-1 leading-snug"><span className="text-neutral-400 text-xs uppercase tracking-wider block mb-0.5">Дозировка</span> {item.dose}</p>}
                  {item.text && <p className="text-sm text-neutral-700 leading-snug">{item.text}</p>}
              </div>
              
              {/* Статус */}
              <Badge variant={item.status === 'completed' ? 'success' : 'outline'} className="shadow-sm">
                {item.status === 'completed' ? 'Выполнено' : 'Информация'}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} title="Детали события">
        {selectedEvent && (
            <div className="py-2 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                    <div className={cn("w-12 h-12 rounded-full flex items-center justify-center shrink-0 border", 
                        selectedEvent.type === 'vaccine' && "bg-accent-purple-50 text-accent-purple-600 border-accent-purple-100",
                        selectedEvent.type === 'pill' && "bg-accent-orange-50 text-accent-orange-600 border-accent-orange-100",
                        selectedEvent.type === 'note' && "bg-accent-blue-50 text-accent-blue-600 border-accent-blue-100"
                    )}>
                        {selectedEvent.type === 'vaccine' && <Syringe size={20} />}
                        {selectedEvent.type === 'pill' && <Pill size={20} />}
                        {selectedEvent.type === 'note' && <FileText size={20} />}
                    </div>
                    <div>
                        <h4 className="font-bold text-neutral-900 leading-tight">{selectedEvent.title}</h4>
                        <p className="text-sm text-neutral-500 mt-0.5">{selectedEvent.date}</p>
                    </div>
                </div>
                
                <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100/50 space-y-3 shadow-inner">
                    {selectedEvent.clinic && (
                        <div>
                            <span className="text-neutral-400 text-xs uppercase tracking-wider block mb-1">Где проводилось</span>
                            <span className="text-neutral-900 text-sm font-medium">{selectedEvent.clinic}</span>
                        </div>
                    )}
                    {selectedEvent.dose && (
                        <div>
                            <span className="text-neutral-400 text-xs uppercase tracking-wider block mb-1">Дозировка</span>
                            <span className="text-neutral-900 text-sm font-medium">{selectedEvent.dose}</span>
                        </div>
                    )}
                    {selectedEvent.text && (
                        <div>
                            <span className="text-neutral-400 text-xs uppercase tracking-wider block mb-1">Примечания</span>
                            <span className="text-neutral-900 text-sm">{selectedEvent.text}</span>
                        </div>
                    )}
                </div>
            </div>
        )}
      </Modal>

      {/* Action Sheet Modal */}
      <Modal isOpen={!!actionEvent} onClose={() => setActionEvent(null)} title="Действия">
        <div className="flex flex-col gap-2 py-2">
            <button onClick={() => { alert('Обновление формы в разработке'); setActionEvent(null); }} className="flex items-center gap-3 p-4 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors text-neutral-700 font-medium w-full text-left">
                <Edit2 size={20} className="text-neutral-500" /> Редактировать запись
            </button>
            <button onClick={() => { alert('Удаление записи в разработке'); setActionEvent(null); }} className="flex items-center gap-3 p-4 rounded-2xl bg-error-50 hover:bg-error-100 transition-colors text-error-main font-medium w-full text-left">
                <Trash2 size={20} /> Удалить запись
            </button>
        </div>
      </Modal>
    </div>
  );
}
