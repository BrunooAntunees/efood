import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { cores } from '../styles/GlobalStyles'

const Fundo = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.73);
`

const Painel = styled.aside`
  width: 360px;
  max-width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: ${cores.coral};
  color: ${cores.pessego};
  padding: 32px 8px;

  @media (max-width: 480px) {
    width: 100%;
  }
`

const Vazio = styled.p`
  font-size: 14px;
  line-height: 22px;
  text-align: center;
  margin-bottom: 16px;
`

const Lista = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Item = styled.li`
  position: relative;
  display: flex;
  gap: 8px;
  padding: 8px;
  background-color: ${cores.pessego};
  color: ${cores.coral};

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    flex-shrink: 0;
  }

  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  p {
    font-size: 14px;
  }
`

const BotaoRemover = styled.button`
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 16px;
  height: 16px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${cores.coral};
  cursor: pointer;

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 40px 0 16px;
  font-size: 14px;
  font-weight: bold;
`

const BotaoAcao = styled(Link)`
  display: block;
  width: 100%;
  padding: 4px 0;
  background-color: ${cores.pessego};
  color: ${cores.coral};
  text-align: center;
  font-size: 14px;
  font-weight: bold;
`

function IconeLixeira() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm-3 6h12l-1 12H7L6 9zm4 2v8h2v-8h-2zm4 0v8h2v-8h-2z" />
    </svg>
  )
}

function Carrinho() {
  const { itens, removerDoCarrinho, total, carrinhoAberto, fecharCarrinho } =
    useCart()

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
      <Painel
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho"
        onClick={(evento) => evento.stopPropagation()}
      >
        {itens.length === 0 ? (
          <Vazio>
            O carrinho está vazio, adicione pelo menos um produto para
            continuar com a compra.
          </Vazio>
        ) : (
          <>
            <Lista>
              {itens.map((item, index) => (
                <Item key={`${item.id}-${index}`}>
                  <img src={item.imagem} alt={item.nome} />
                  <div>
                    <h3>{item.nome}</h3>
                    <p>{formatarPreco(item.preco)}</p>
                  </div>
                  <BotaoRemover
                    type="button"
                    aria-label={`Remover ${item.nome}`}
                    onClick={() => removerDoCarrinho(item.id)}
                  >
                    <IconeLixeira />
                  </BotaoRemover>
                </Item>
              ))}
            </Lista>

            <Total>
              <span>Valor total</span>
              <span>{formatarPreco(total)}</span>
            </Total>

            <BotaoAcao to="/checkout" onClick={fecharCarrinho}>
              Continuar com a entrega
            </BotaoAcao>
          </>
        )}
      </Painel>
    </Fundo>
  )
}

export default Carrinho