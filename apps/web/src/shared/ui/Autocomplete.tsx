import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './Input';

interface AutocompleteProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    options: string[];
}

export function Autocomplete({ value, onChange, placeholder, options }: AutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState(value);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Sync external value
    useEffect(() => {
        if (value !== search) {
            setSearch(value);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

    const handleSelect = (opt: string) => {
        setSearch(opt);
        onChange(opt);
        setIsOpen(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full">
            <div className="relative">
                <Input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        onChange(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder={placeholder}
                    className="pr-10"
                />
                
                {search ? (
                    <button 
                        onClick={() => { setSearch(''); onChange(''); setIsOpen(true); }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 p-1 bg-white rounded-full transition-colors"
                        type="button"
                    >
                        <X size={16} />
                    </button>
                ) : (
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" size={18} />
                )}
            </div>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-neutral-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                    {filteredOptions.length > 0 ? (
                        <div className="py-2 flex flex-col">
                            {filteredOptions.map((opt, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => handleSelect(opt)}
                                    className="px-4 py-3 text-left w-full hover:bg-primary-50 active:bg-primary-100 text-neutral-700 font-medium transition-colors text-sm"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 text-center text-sm text-neutral-500">
                            Ничего не найдено
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
