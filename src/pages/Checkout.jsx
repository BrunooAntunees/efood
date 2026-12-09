import { useState } from 'react'
import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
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

  h2 {
    font-size: 16px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`

const Campo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: bold;

  input {
    height: 32px;
    padding: 0 8px;
    border: 1px solid ${cores.pessego};
    background-color: ${cores.pessego};
    color: #4b4b4b;
    font-size: 14px;
    font-weight: bold;
    outline: none;
  }
`

const Linha = styled.div`
  display: flex;
  gap: 34px;

  ${Campo} {
    flex: 1;
    min-width: 0;
  }
`

const Botoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 24px;
`

const Botao = styled.button`
  width: 100%;
  padding: 4px 0;
  border: none;
  background-color: ${cores.pessego};
  color: ${cores.coral};
  font-size: 14px;
  font-weight: bold;
  text-align: center;
  cursor: pointer;
`

const BotaoLink = styled(Link)`
  display: block;
  width: 100%;
  padding: 4px 0;
  background-color: ${cores.pessego};
  color: ${cores.coral};
  font-size: 14px;
  font-weight: bold;
  text-align: center;
`

function gerarCodigo() {
  return Math.random().toString(36).slice(2, 10).toUpperCase()
}

function Checkout() {
  const { itens, total, limparCarrinho, abrirCarrinho } = useCart()
  const navigate = useNavigate()

  const [etapa, setEtapa] = useState('entrega')
  const [codigoPedido] = useState(gerarCodigo)

  const [nome, setNome] = useState('')
  const [endereco, setEndereco] = useState('')
  const [cidade, setCidade] = useState('')
  const [cep, setCep] = useState('')
  const [numero, setNumero] = useState('')
  const [complemento, setComplemento] = useState('')

  const [nomeCartao, setNomeCartao] = useState('')
  const [numeroCartao, setNumeroCartao] = useState('')
  const [cvv, setCvv] = useState('')
  const [mes, setMes] = useState('')
  const [ano, setAno] = useState('')

  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  function voltarAoCarrinho() {
    navigate(-1)
    abrirCarrinho()
  }

  function concluir() {
    limparCarrinho()
    navigate('/')
  }

  function fechar() {
    if (etapa === 'confirmacao') {
      concluir()
    } else {
      navigate(-1)
    }
  }

  function irParaPagamento(evento) {
    evento.preventDefault()
    setEtapa('pagamento')
  }

  function finalizarPagamento(evento) {
    evento.preventDefault()
    setEtapa('confirmacao')
  }

  if (itens.length === 0 && etapa !== 'confirmacao') {
    return (
      <Fundo onClick={fechar}>
        <Painel onClick={(evento) => evento.stopPropagation()}>
          <p>
            O carrinho está vazio, adicione pelo menos um produto para
            continuar com a compra.
          </p>
          <BotaoLink to="/">Escolher pratos</BotaoLink>
        </Painel>
      </Fundo>
    )
  }

  return (
    <Fundo onClick={fechar}>
      <Painel
        role="dialog"
        aria-modal="true"
        onClick={(evento) => evento.stopPropagation()}
      >
        {etapa === 'entrega' && (
          <form onSubmit={irParaPagamento}>
            <h2>Entrega</h2>

            <Campo>
              <label htmlFor="nome">Quem irá receber</label>
              <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </Campo>

            <Campo>
              <label htmlFor="endereco">Endereço</label>
              <input
                id="endereco"
                type="text"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />
            </Campo>

            <Campo>
              <label htmlFor="cidade">Cidade</label>
              <input
                id="cidade"
                type="text"
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                required
              />
            </Campo>

            <Linha>
              <Campo>
                <label htmlFor="cep">CEP</label>
                <input
                  id="cep"
                  type="text"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  required
                />
              </Campo>

              <Campo>
                <label htmlFor="numero">Número</label>
                <input
                  id="numero"
                  type="text"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  required
                />
              </Campo>
            </Linha>

            <Campo>
              <label htmlFor="complemento">Complemento (opcional)</label>
              <input
                id="complemento"
                type="text"
                value={complemento}
                onChange={(e) => setComplemento(e.target.value)}
              />
            </Campo>

            <Botoes>
              <Botao type="submit">Continuar com o pagamento</Botao>
              <Botao type="button" onClick={voltarAoCarrinho}>
                Voltar para o carrinho
              </Botao>
            </Botoes>
          </form>
        )}

        {etapa === 'pagamento' && (
          <form onSubmit={finalizarPagamento}>
            <h2>Pagamento - Valor a pagar {formatarPreco(total)}</h2>

            <Campo>
              <label htmlFor="nomeCartao">Nome no cartão</label>
              <input
                id="nomeCartao"
                type="text"
                value={nomeCartao}
                onChange={(e) => setNomeCartao(e.target.value)}
                required
              />
            </Campo>

            <Linha>
              <Campo style={{ flex: 2 }}>
                <label htmlFor="numeroCartao">Número do cartão</label>
                <input
                  id="numeroCartao"
                  type="text"
                  value={numeroCartao}
                  onChange={(e) => setNumeroCartao(e.target.value)}
                  required
                />
              </Campo>

              <Campo style={{ flex: 1 }}>
                <label htmlFor="cvv">CVV</label>
                <input
                  id="cvv"
                  type="text"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  required
                />
              </Campo>
            </Linha>

            <Linha>
              <Campo>
                <label htmlFor="mes">Mês de vencimento</label>
                <input
                  id="mes"
                  type="text"
                  value={mes}
                  onChange={(e) => setMes(e.target.value)}
                  required
                />
              </Campo>

              <Campo>
                <label htmlFor="ano">Ano de vencimento</label>
                <input
                  id="ano"
                  type="text"
                  value={ano}
                  onChange={(e) => setAno(e.target.value)}
                  required
                />
              </Campo>
            </Linha>

            <Botoes>
              <Botao type="submit">Finalizar pagamento</Botao>
              <Botao type="button" onClick={() => setEtapa('entrega')}>
                Voltar para a edição de endereço
              </Botao>
            </Botoes>
          </form>
        )}

        {etapa === 'confirmacao' && (
          <div>
            <h2>Pedido realizado - {codigoPedido}</h2>

            <p>
              Estamos felizes em informar que seu pedido já está em processo de
              preparação e, em breve, será entregue no endereço fornecido.
            </p>
            <p>
              Gostaríamos de ressaltar que nossos entregadores não estão
              autorizados a realizar cobranças extras.
            </p>
            <p>
              Lembre-se da importância de higienizar as mãos após o
              recebimento do pedido, garantindo assim sua segurança e
              bem-estar durante a refeição.
            </p>
            <p>
              Esperamos que desfrute de uma deliciosa e agradável experiência
              gastronômica. Bom apetite!
            </p>

            <Botoes>
              <Botao type="button" onClick={concluir}>
                Concluir
              </Botao>
            </Botoes>
          </div>
        )}
      </Painel>
    </Fundo>
  )
}

export default Checkout