import { useState } from 'react';

export function ListaProdutos({ produtos, onAdicionar }) {
  const [adicionadoId, setAdicionadoId] = useState(null);

  function handleCliqueAdicionar(produto) {
    onAdicionar(produto);
    setAdicionadoId(produto.id);

    setTimeout(() => {
      setAdicionadoId((atual) => (atual === produto.id ? null : atual));
    }, 900);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-slate-800">Catálogo de Produtos</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {produtos.map((produto) => {
          const foiAdicionado = adicionadoId === produto.id;

          return (
            <div
              key={produto.id}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-xs font-medium text-slate-400">{produto.categoria}</span>
                <h3 className="font-semibold text-slate-900">{produto.nome}</h3>
                <p className="text-lg font-bold text-blue-600 mt-1">
                  R$ {produto.preco.toFixed(2).replace('.', ',')}
                </p>
              </div>

              <button
                onClick={() => handleCliqueAdicionar(produto)}
                className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
                  foiAdicionado
                    ? 'bg-emerald-600 text-white scale-[0.98]'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {foiAdicionado ? 'Adicionado! ✓' : '+ Adicionar ao Carrinho'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}