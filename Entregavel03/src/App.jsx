import { useState } from 'react';
import { Contador } from './components/Contador';
import { ListaProdutos } from './components/ListaProdutos';
import { Carrinho } from './components/Carrinho';
import { CheckoutForm } from './components/CheckoutForm';

const PRODUTOS_DISPONIVEIS = [
  { id: 1, nome: 'Teclado Mecânico Compacto', categoria: 'Periféricos', preco: 289.9 },
  { id: 2, nome: 'Mouse Sem Fio Ergonômico', categoria: 'Periféricos', preco: 149.5 },
  { id: 3, nome: 'Suporte Articulado para Monitor', categoria: 'Setup', preco: 199.0 },
  { id: 4, nome: 'Hub USB-C 7 em 1', categoria: 'Acessórios', preco: 125.0 },
];

export function App() {
  const [carrinho, setCarrinho] = useState([]);

  // Adiciona item criando um novo array com spread operator (...)
  function adicionarAoCarrinho(produto) {
    const novoItem = {
      ...produto,
      uid: `${produto.id}-${Date.now()}-${Math.random()}`,
    };
    setCarrinho([...carrinho, novoItem]);
  }

  // Remove item retornando um novo array filtrado (sem mutação)
  function removerDoCarrinho(uid) {
    setCarrinho(carrinho.filter((item) => item.uid !== uid));
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Aplicação Interativa com Estado (`useState`)
          </h1>
          <p className="text-sm text-slate-500">
            Gerenciamento de estado imutável, eventos e validação de formulário com React + Tailwind CSS
          </p>
        </header>

        {/* Parte 1: Contador simples */}
        <Contador />

        {/* Partes 2 e 3: Catálogo, Carrinho e Checkout */}
        <main className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <ListaProdutos
              produtos={PRODUTOS_DISPONIVEIS}
              onAdicionar={adicionarAoCarrinho}
            />
          </div>

          <div className="space-y-6">
            <Carrinho itens={carrinho} onRemover={removerDoCarrinho} />
            <CheckoutForm
              carrinhoVazio={carrinho.length === 0}
              onFinalizarCompra={limparCarrinho}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;