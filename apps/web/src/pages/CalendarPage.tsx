import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Syringe, CheckCircle2, Circle, Pill } from 'lucide-react';
import { cn } from '../shared/lib/utils';
import { Badge } from '../shared/ui/Badge';

const initialTasks = [
    { id: 1, day: 25, time: '10:00', title: 'Обследование', desc: 'УЗИ брюшной полости', type: 'procedure', completed: false },
    { id: 2, day: 25, time: '18:30', title: 'Глистогонное', desc: 'Мильбемакс (1 таб)', type: 'pill', completed: false },
    { id: 3, day: 26, time: '12:00', title: 'Вакцинация', desc: 'Нобивак DHPPi', type: 'vaccine', completed: false },
];

export function CalendarPage() {
    const [selectedDay, setSelectedDay] = useState(25);
    const [tasks, setTasks] = useState(initialTasks);

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const days = [
        { name: 'Пн', num: 23 },
        { name: 'Вт', num: 24 },
        { name: 'Ср', num: 25 },
        { name: 'Чт', num: 26 },
        { name: 'Пт', num: 27 },
        { name: 'Сб', num: 28 },
        { name: 'Вс', num: 29 },
    ];

    const currentTasks = tasks.filter(t => t.day === selectedDay).sort((a,b) => a.time.localeCompare(b.time));

    return (
        <div className="flex flex-col gap-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500 pt-2 h-full">
            <header className="px-4 mt-2">
                <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Календарь</h1>
                <p className="text-sm text-neutral-500 mt-0.5">График процедур и приемов</p>
            </header>
            
            <div className="bg-white rounded-3xl p-5 shadow-card border border-neutral-100/80 mx-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="font-bold text-lg text-neutral-800 tracking-tight">Март 2026</h2>
                    <div className="flex gap-2">
                        <button onClick={() => alert("Переключение месяцев будет доступно в следующих версиях")} className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400 hover:text-primary-600 transition-colors">{"<"}</button>
                        <button onClick={() => alert("Переключение месяцев будет доступно в следующих версиях")} className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400 hover:text-primary-600 transition-colors">{">"}</button>
                    </div>
                </div>
                
                {/* Interactive Micro Weekly Calendar */}
                <div className="flex justify-between px-1 mb-8">
                    {days.map((day) => {
                        const isSelected = selectedDay === day.num;
                        const hasTasks = tasks.some(t => t.day === day.num && !t.completed);
                        return (
                            <button 
                                key={day.num} 
                                onClick={() => setSelectedDay(day.num)}
                                className={cn(
                                    "flex flex-col items-center gap-2 pb-2 relative transition-all", 
                                    isSelected ? "border-b-2 border-primary-500" : "hover:opacity-70 border-b-2 border-transparent"
                                )}
                            >
                                {hasTasks && <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-error-main rounded-full"></span>}
                                <span className="text-xs text-neutral-400 font-medium">{day.name}</span>
                                <span className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all", 
                                    isSelected ? "bg-primary-500 text-white shadow-md shadow-primary-500/30 scale-110" : "text-neutral-700"
                                )}>
                                    {day.num}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="space-y-4 min-h-[200px]">
                    <h3 className="text-sm font-bold text-neutral-400 tracking-wider uppercase mb-3">События на {selectedDay} Марта</h3>
                    
                    {currentTasks.length === 0 ? (
                        <div className="text-center py-10">
                            <CalendarIcon size={48} className="mx-auto text-neutral-200 mb-3" />
                            <p className="text-neutral-400 font-medium">Нет запланированных событий</p>
                        </div>
                    ) : (
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-neutral-100 rounded-full"></div>
                            
                            <div className="flex flex-col gap-6">
                                {currentTasks.map(task => (
                                    <div key={task.id} className="flex gap-3 relative group">
                                        <div className="w-12 text-right pt-2 shrink-0">
                                            <span className={cn("text-xs font-bold transition-colors", task.completed ? "text-neutral-300 line-through" : "text-neutral-500")}>{task.time}</span>
                                        </div>
                                        
                                        <div className={cn(
                                            "relative z-10 w-3 h-3 rounded-full border-[3px] bg-white mt-3 mx-1 transition-colors",
                                            task.completed ? "border-neutral-300" : "border-primary-500 shadow-[0_0_0_4px_white]"
                                        )}></div>
                                        
                                        <div className={cn(
                                            "rounded-3xl p-4 flex-1 border shadow-soft transition-all duration-300 cursor-pointer active:scale-[0.98]",
                                            task.completed ? "bg-neutral-50 border-transparent opacity-60" : "bg-white border-neutral-100 hover:border-primary-200"
                                        )} onClick={() => toggleTask(task.id)}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div className={cn("flex items-center gap-2", task.completed ? "text-neutral-400" : "text-primary-600")}>
                                                    {task.type === 'procedure' && <Clock size={16} />}
                                                    {task.type === 'pill' && <Pill size={16} />}
                                                    {task.type === 'vaccine' && <Syringe size={16} />}
                                                    <span className="text-[10px] font-bold tracking-wide uppercase">{task.type}</span>
                                                </div>
                                                <button className={cn("transition-colors", task.completed ? "text-primary-500" : "text-neutral-200 hover:text-primary-300")}>
                                                    {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                                </button>
                                            </div>
                                            <h4 className={cn("font-bold text-lg leading-tight transition-all", task.completed ? "text-neutral-400 line-through" : "text-neutral-900")}>{task.title}</h4>
                                            <p className="text-sm text-neutral-500 mt-1">{task.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
