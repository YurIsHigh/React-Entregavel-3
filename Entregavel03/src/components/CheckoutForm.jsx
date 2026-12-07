import { useState } from 'react';

export function CheckoutForm({ carrinhoVazio, onFinalizarCompra }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome.trim()) {
      setErroNome('Por favor, informe seu nome completo para finalizar.');
      return;
    }

    setErroNome('');
    setPedidoConfirmado(true);
    onFinalizarCompra();
    setNome('');
    setEmail('');

    setTimeout(() => setPedidoConfirmado(false), 4000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4"
    >
      <h2 className="text-lg font-bold text-slate-800">Finalizar Pedido (Checkout)</h2>

      {pedidoConfirmado && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm font-medium">
          ✓ Pedido realizado com sucesso!
        </div>
      )}

      <div className="space-y-1">
        <label htmlFor="nome" className="block text-sm font-medium text-slate-700">
          Nome Completo *
        </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (erroNome) setErroNome('');
          }}
          placeholder="Ex: Yuri Matheus"
          className={`w-full px-3.5 py-2 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 ${
            erroNome
              ? 'border-red-500 bg-red-50/30 focus:ring-red-500/30'
              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/30'
          }`}
        />
        {erroNome && (
          <p className="text-xs font-medium text-red-600 mt-1">{erroNome}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          E-mail (opcional)
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seuemail@exemplo.com"
          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <button
        type="submit"
        disabled={carrinhoVazio}
        className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
      >
        {carrinhoVazio ? 'Adicione itens para finalizar' : 'Confirmar Compra'}
      </button>
    </form>
  );
}