/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { RefreshCw, Send } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState<{ id: number, text: string, sender: 'user' | 'ai' }[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const chips = [
    { label: "Настройка патчей", key: "настройка патчей" },
    { label: "Маршрутизация", key: "маршрутизация" },
    { label: "Использование IR", key: "ir" },
    { label: "Настройка блоков", key: "блоки" },
    { label: "Входы процессора", key: "входа" },
    { label: "Выходы процессора", key: "выходы" },
    { label: "Подключения", key: "подключения" },
    { label: "Как включить лупер", key: "луп" },
    { label: "Как включить барабаны", key: "драм" },
    { label: "Как записать трек", key: "запись" },
    { label: "Что такое Master", key: "master" },
    { label: "Управление блоками", key: "signal block" },
    { label: "Педаль экспрессии", key: "педаль" }
  ];

  type ManualEntry = {
    key: string;
    title: string;
    answer: string;
    keywords: string[];
    pageNumbers: string;
  };

  const knowledgeBase: ManualEntry[] = [
    {
        key: "педаль",
        title: "Педаль экспрессии (EXP)",
        answer: "Встроенная педаль экспрессии (EXP) используется для управления параметрами (например, Wah-wah или громкость). Вы можете назначить её на управление любым доступным параметром блока эффектов через меню назначений.",
        keywords: ["педаль", "exp", "экспрессия", "wah", "управление параметрами"],
        pageNumbers: "стр. 8, 14"
    },
    {
        key: "master",
        title: "Master (Регулятор громкости)",
        answer: "Регулятор MASTER на передней панели управляет общей выходной громкостью процессора MG-30.",
        keywords: ["master", "громкость", "общая громкость", "регулятор"],
        pageNumbers: "стр. 8"
    },
    {
        key: "signal block",
        title: "SIGNAL BLOCK (Сигнальные блоки)",
        answer: "Секция SIGNAL BLOCK содержит 11 независимых блоков, которые формируют вашу звуковую цепь: WAH, CMP, GATE, EFX, AMP, IR, EQ, S/R, MOD, DLY, RVB. Нажатие кнопки включает/выключает блок, длительное удерживание открывает его параметры для редактирования.",
        keywords: ["signal block", "блоки", "эффекты", "цепь", "как настроить эффекты"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "amp",
        title: "Блок AMP (Усилитель)",
        answer: "Блок AMP отвечает за моделирование гитарного усилителя на базе алгоритма TSAC-HD White-Box, обеспечивая реалистичный отклик.",
        keywords: ["amp", "усилитель", "tsac-hd", "моделирование"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "ir",
        title: "Блок IR (Кабинет)",
        answer: "Блок IR (Impulse Response) заменяет акустический кабинет. MG-30 поддерживает разрешение 1024 сэмпла и позволяет загружать собственные сторонние импульсы.",
        keywords: ["ir", "кабинет", "cab", "импульс", "что такое ir"],
        pageNumbers: "стр. 5, 13"
    },
    {
        key: "mod",
        title: "Блок MOD (Модуляция)",
        answer: "Блок MOD содержит эффекты модуляции: хорус (Chorus), флэнджер (Flanger), фэйзер (Phaser), тремоло и многие другие.",
        keywords: ["mod", "модуляция", "хорус", "фленджер", "фэйзер", "эффекты"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "dly",
        title: "Блок DLY (Дилей)",
        answer: "Блок DLY (Delay) создает повторения звука, от классических аналоговых задержек до цифровых с длинным временем задержки.",
        keywords: ["dly", "дилей", "delay", "эхо", "задержка"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "rvb",
        title: "Блок RVB (Реверберация)",
        answer: "Блок RVB (Reverb) имитирует акустику помещения, придавая звуку пространство (Room, Hall, Plate, Spring).",
        keywords: ["rvb", "реверберация", "reverb", "пространство", "холл", "рум"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "cmp",
        title: "Блок CMP (Компрессор)",
        answer: "Блок CMP (Compressor) выравнивает динамику игры, делая тихие звуки громче, а громкие — тише, увеличивая сустейн.",
        keywords: ["cmp", "компрессор", "компрессия", "сустейн", "динамика"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "efx",
        title: "Блок EFX (Эффекты)",
        answer: "Блок EFX предназначен для эффектов перегруза (Overdrive, Distortion, Fuzz) или бустеров, которые обычно ставятся перед усилителем.",
        keywords: ["efx", "драйв", "overdrive", "dist", "бустер", "эффекты"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "процессор",
        title: "Что такое процессор NUX MG-30?",
        answer: "NUX MG-30 — это аппаратный гитарный процессор, который симулирует звучание реальных усилителей, кабинетов и эффектов с помощью цифровой обработки сигнала (TSAC-HD).",
        keywords: ["процессор", "что такое", "гитарный процессор", "mg-30", "как работает"],
        pageNumbers: "стр. 5"
    },
    {
        key: "патч",
        title: "Что такое патч?",
        answer: "Патч (или пресет) — это сохраненная комбинация настроек всех блоков эффектов, усилителя и кабинета для получения конкретного звука. Вы можете переключать их для мгновенной смены звучания.",
        keywords: ["патч", "пресет", "звук", "настройка", "как сохранить"],
        pageNumbers: "стр. 8, 9"
    },
    {
        key: "блоки",
        title: "Что такое сигнальные блоки?",
        answer: "Сигнальные блоки (блоков) — это виртуальные 'педали' или модули внутри процессора (WAH, CMP, AMP, IR, EQ, MOD, DLY, RVB), которые можно включать, отключать и переставлять местами в цепочке.",
        keywords: ["блоки", "педали", "модули", "эффекты", "цепь", "amp", "cmp"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "маршрутизация",
        title: "Что такое маршрутизация?",
        answer: "Маршрутизация — это порядок (путь) прохождения сигнала через блоки эффектов. MG-30 позволяет перемещать сигнальные блоки для изменения структуры цепи и создавать параллельную маршрутизацию для пост-эффектов.",
        keywords: ["маршрутизация", "сигнальные блоки", "перемещение", "параллельная", "порядок эффектов", "путь сигнала"],
        pageNumbers: "стр. 5, 8"
    },
    {
        key: "кнопки",
        title: "Управление: Кнопки и переключатели",
        answer: "На передней панели: SAVE — сохранение, энкодер — навигация и правка. Ножные переключатели: UP/DOWN — переключение патчей, CTRL — настраиваемая функция (Tap Tempo/On-Off эффектов).",
        keywords: ["кнопки", "управление", "save", "up", "down", "ctrl", "переключатели", "как управлять"],
        pageNumbers: "стр. 6, 8, 10"
    },
    {
        key: "ir",
        title: "Что такое IR?",
        answer: "IR (Impulse Response) — это цифровая модель акустического кабинета и микрофона. Она делает звучание процессора реалистичным при игре в линию или наушники.",
        keywords: ["ir", "кабинет", "cab", "импульс", "что такое ir"],
        pageNumbers: "стр. 5, 13"
    },
    {
        key: "подключения",
        title: "Разъемы и подключения",
        answer: "MG-30 имеет: INPUT (гитара), AUX IN 1/8\" (MP3), RETURN (педали), EXP 1 (педали экспрессии/NMP-2). Выходы: OUTPUT L/R (акустика), SEND (педали), 1/8\" наушники.",
        keywords: ["входы", "выходы", "разъемы", "подключения", "input", "output", "send", "return", "куда воткнуть", "наушники"],
        pageNumbers: "стр. 6, 7, 11, 12"
    },
    {
        key: "луп",
        title: "Лупер (Looper)",
        answer: "Для входа: одновременно UP + DOWN. Down управляет лупером: Запись -> Воспр. -> Наложение. Двойное нажатие: СТОП. Удержание: УДАЛИТЬ. Внимание: звуки не сохраняются при выключении.",
        keywords: ["луп", "лупер", "looper", "запись", "наложение", "как сделать петлю"],
        pageNumbers: "стр. 10"
    },
    {
        key: "драм",
        title: "Драм-машина (Drum)",
        answer: "Для входа: одновременно UP + DOWN, затем UP управляет барабаном. Knob 2 - громкость, Knob 3 - темп, Knob 4 - стиль. Позволяет практиковаться под ритм.",
        keywords: ["драм", "барабаны", "drum", "ритм", "как включить ударные", "метроном"],
        pageNumbers: "стр. 10"
    },
    {
        key: "запись",
        title: "Как записать трек?",
        answer: "Для создания паттерна используйте режим LOOPER. Учтите, что MG-30 записывает луп во временную память, которая очищается после выключения. Для профессиональной записи используйте USB-интерфейс и компьютер.",
        keywords: ["запись", "трек", "looper", "луп", "сохранить", "как записаться"],
        pageNumbers: "стр. 10, 11"
    }
  ];

  const handleReset = () => {
    setMessages([]);
    setIsProcessing(false);
  };
  
  const handleChipClick = (key: string) => {
    if (isProcessing) return;
    const entry = knowledgeBase.find(e => e.key === key);
    setMessages(prev => [...prev, { id: Date.now(), text: `Вопрос: ${entry ? entry.title : key}`, sender: 'user' }]);
    setIsProcessing(true);
    setTimeout(() => {
        const answer = entry ? `${entry.answer} (${entry.pageNumbers})` : "Инструкция не содержит информации по этому вопросу.";
        setMessages(prev => [...prev, { id: Date.now() + 1, text: answer, sender: 'ai' }]);
        setIsProcessing(false);
    }, 1500);
  };

  const handleSend = (text: string) => {
    if (!text.trim() || isProcessing) return;
    const userQuery = text;
    setMessages(prev => [...prev, { id: Date.now(), text: userQuery, sender: 'user' }]);
    setInput('');
    setIsProcessing(true);
    
    // Simulate smart search
    setTimeout(() => {
        let answer = "Простите, я не нашел информации об этом в руководстве MG-30. Попробуйте сформулировать вопрос иначе или используйте кнопки тем.";
        const foundEntry = knowledgeBase.find(entry => 
            entry.keywords.some(keyword => userQuery.toLowerCase().includes(keyword.toLowerCase()))
        );
        if (foundEntry) {
            answer = `${foundEntry.answer} (${foundEntry.pageNumbers})`;
        }
        setMessages(prev => [...prev, { id: Date.now() + 1, text: answer, sender: 'ai' }]);
        setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="flex flex-row h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Темы вопросов</h2>
        <div className="flex flex-col gap-2">
            {chips.map(chip => (
                <button key={chip.key} onClick={() => handleChipClick(chip.key)} className="text-left px-4 py-2 bg-gray-100 hover:bg-blue-100 text-blue-800 rounded transition-colors">
                    {chip.label}
                </button>
            ))}
        </div>
      </aside>
      
      <main className="flex-1 flex flex-col p-6">
        <header className="flex flex-col items-center justify-center mb-6 py-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg">
          <h1 className="text-4xl font-extrabold text-white tracking-tighter">Гитарный процессор NUX MG-30</h1>
        </header>
        
        <div className="relative flex-1 overflow-y-auto mb-4 p-4 bg-gray-100 rounded border border-gray-200">
            <button onClick={handleReset} className="absolute top-2 left-2 flex items-center gap-2 px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400 z-20">
             <RefreshCw size={14} /> Сбросить чат
          </button>

          <div id="music-logo-bg" className="absolute bottom-4 right-4 opacity-10 pointer-events-none">
            <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>

            {messages.map(m => (
            <div key={m.id} className={`mb-2 p-3 rounded-lg relative z-10 ${m.sender === 'user' ? 'bg-blue-600 text-white self-end ml-auto max-w-[80%]' : 'bg-white text-gray-800 mr-auto max-w-[80%]'}`}>
                {m.text}
            </div>
            ))}
            {messages.length === 0 && <p className="text-gray-500 text-center mt-10 relative z-10">Выберите тему слева или введите свой вопрос ниже.</p>}
        </div>

        <div className="flex gap-2">
            <input 
            value={input} 
            disabled={isProcessing}
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            className="flex-1 p-3 border border-gray-300 rounded-lg disabled:bg-gray-100" 
            placeholder={isProcessing ? "Обработка..." : "Введите ваш вопрос..."}
            />
            <button onClick={() => handleSend(input)} disabled={isProcessing} className="p-3 bg-blue-600 text-white rounded-lg disabled:bg-blue-400">
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
            </button>
        </div>
      </main>
    </div>
  );
}
