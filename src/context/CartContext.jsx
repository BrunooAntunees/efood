import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [itens, setItens] = useState([])
  const [carrinhoAberto, setCarrinhoAberto] = useState(false)

  function adicionarAoCarrinho(prato) {
    setItens((itensAtuais) => [...itensAtuais, prato])
  }

  function removerDoCarrinho(id) {
    setItens((itensAtuais) =>
      itensAtuais.filter((item) => item.id !== id)
    )
  }

  function limparCarrinho() {
    setItens([])
  }

  function abrirCarrinho() {
    setCarrinhoAberto(true)
  }

  function fecharCarrinho() {
    setCarrinhoAberto(false)
  }

  const total = itens.reduce(
    (soma, item) => soma + item.preco,
    0
  )

  return (
    <CartContext.Provider
      value={{
        itens,
        adicionarAoCarrinho,
        removerDoCarrinho,
        limparCarrinho,
        total,
        carrinhoAberto,
        abrirCarrinho,
        fecharCarrinho
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
