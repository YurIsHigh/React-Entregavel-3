# Aplicação Interativa com Estado (`useState`)

Projeto desenvolvido com **React**, **Vite** e **Tailwind CSS**, aplicando gerenciamento de estado com `useState`, atualização imutável de arrays com o *spread operator* (`...`), feedback visual de eventos e validação de formulário de checkout.

## REFLEXÃO

Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?

1. **Como o React detecta mudanças (Comparação por Referência):**
   O React determina se um componente precisa ser re-renderizado comparando a **referência de memória** do estado anterior com a do novo estado (`Object.is`). Quando usamos métodos que mutam o array original diretamente, como `carrinho.push(item)`, o conteúdo interno da lista muda, mas **o endereço de memória do array continua exatamente o mesmo**. Como a referência não mudou, o React entende que nada foi alterado e **não dispara uma nova renderização** na tela, deixando a interface desatualizada.

2. **A importância do Spread Operator (`[...carrinho, item]`):**
   O *spread operator* cria uma **cópia rasa (novo array)** em um novo espaço de memória, copiando todos os elementos anteriores e acrescentando o novo item ao final. Ao passar esse novo array para a função atualizadora (`setCarrinho`), o React detecta imediatamente que a referência mudou, agenda a re-renderização do componente e atualiza a interface de forma previsível.

3. **Previsibilidade e ausência de efeitos colaterais:**
   Manter o estado imutável evita bugs difíceis de rastrear onde múltiplos componentes compartilham a mesma referência de dados e um deles altera a estrutura silenciosamente sem avisar os demais.
