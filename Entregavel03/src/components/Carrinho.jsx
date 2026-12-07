export function Carrinho({ itens, onRemover }) {
  const valorTotal = itens.reduce((soma, item) => soma + item.preco, 0);

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-slate-800">Seu Carrinho</h2>
        <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">
          {itens.length} {itens.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {itens.length === 0 ? (
        <p className="text-sm text-slate-400 py-4 text-center">
          Seu carrinho está vazio. Adicione produtos ao lado.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 max-h-60 overflow-y-auto pr-1">
          {itens.map((item) => (
            <li key={item.uid} className="py-2.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-800">{item.nome}</p>
                <p className="text-xs text-slate-500">
                  R$ {item.preco.toFixed(2).replace('.', ',')}
                </p>
              </div>
              <button
                onClick={() => onRemover(item.uid)}
                className="text-xs font-medium text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 rounded transition-colors"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600">Valor Total:</span>
        <span className="text-xl font-bold text-slate-900">
          R$ {valorTotal.toFixed(2).replace('.', ',')}
        </span>
      </div>
    </div>
  );
}