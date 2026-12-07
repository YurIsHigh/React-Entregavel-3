import { useState } from 'react';

export function Contador() {
  const [count, setCount] = useState(0);

  return (
    <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Parte 1 • Exercício Guiado
        </span>
        <h2 className="text-base font-bold text-slate-800">
          Contador de Re-renderização
        </h2>
        <p className="text-sm text-slate-500">
          Cada clique aciona a função atualizadora e re-renderiza o valor na tela.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount((prev) => Math.max(0, prev - 1))}
          className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 transition-colors"
        >
          -
        </button>
        <span className="w-10 text-center text-lg font-bold text-slate-900">
          {count}
        </span>
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 font-bold text-white transition-colors"
        >
          +
        </button>
      </div>
    </section>
  );
}