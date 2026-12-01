import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Fundo = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.7);
`

const Painel = styled.aside`
  width: 360px;
  max-width: 100%;
  height: 100%;
  overflow-y: auto;
  background: #e66767;
  padding: 32px 8px;
  color: #fff;

  @media (max-width: 480px) {
    width: 100%;
  }
`

const Titulo = styled.h2`
  font-size: 18px;
  margin-bottom: 24px;
`

const Fechar = styled.button`
  display: block;
  margin: 0 0 24px auto;
  padding: 6px 12px;
  border: none;
  background: #fff;
  color: #e66767;
  font-weight: bold;
`

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px 0;
  margin-bottom: 16px;
  background: #ffe8d6;
  color: #e66767;
`

const Informacoes = styled.div`
  padding: 8px;
`

const Nome = styled.h3`
  font-size: 16px;
  margin-bottom: 8px;
`

const Preco = styled.p`
  font-size: 14px;
  font-weight: bold;
`

const BotaoRemover = styled.button`
  border: none;
  background: transparent;
  color: #e66767;
  font-size: 12px;
  font-weight: bold;
  text-decoration: underline;
  padding: 8px;
`

const Total = styled.h3`
  font-size: 16px;
  margin: 24px 0;
`

const Botao = styled(Link)`
  display: block;
  width: 100%;
  padding: 12px;
  margin-top: 12px;
  background: #ffe8d6;
  color: #e66767;
  text-align: center;
  font-weight: bold;
  border: none;
`

const BotaoAcao = styled.button`
  display: block;
  width: 100%;
  padding: 12px;
  margin-top: 12px;
  background: #ffe8d6;
  color: #e66767;
  font-weight: bold;
  border: none;
`

function Carrinho() {
  const {
    itens,
    removerDoCarrinho,
    limparCarrinho,
    total,
    carrinhoAberto,
    fecharCarrinho
  } = useCart()

  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  if (!carrinhoAberto) {
    return null
  }

  return (
    <Fundo onClick={fecharCarrinho}>
      <Painel onClick={(evento) => evento.stopPropagation()}>
        <Fechar onClick={fecharCarrinho}>
          Fechar
        </Fechar>

        <Titulo>Seu carrinho</Titulo>

        {itens.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          itens.map((item, index) => (
            <Item key={`${item.id}-${index}`}>
              <Informacoes>
                <Nome>{item.nome}</Nome>
                <Preco>{formatarPreco(item.preco)}</Preco>
              </Informacoes>

              <BotaoRemover
                onClick={() => removerDoCarrinho(item.id)}
              >
                Remover
              </BotaoRemover>
            </Item>
          ))
        )}

        <Total>Total: {formatarPreco(total)}</Total>

        {itens.length > 0 && (
          <>
            <BotaoAcao onClick={limparCarrinho}>
              Limpar carrinho
            </BotaoAcao>

            <Botao to="/checkout" onClick={fecharCarrinho}>
              Continuar para entrega
            </Botao>
          </>
        )}

        <Botao to="/" onClick={fecharCarrinho}>
          Escolher mais pratos
        </Botao>
      </Painel>
    </Fundo>
  )
}

export default Carrinho
