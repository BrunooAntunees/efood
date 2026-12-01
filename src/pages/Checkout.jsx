import { useState } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Container = styled.main`
  max-width: 600px;
  margin: 40px auto;
  padding: 0 20px;
`

const Titulo = styled.h2`
  color: #e66767;
  font-size: 28px;
  margin-bottom: 24px;
  text-align: center;
`

const Formulario = styled.form`
  background: #e66767;
  padding: 32px;
  color: white;
`

const Subtitulo = styled.h3`
  font-size: 18px;
  margin-bottom: 24px;
`

const Campo = styled.div`
  margin-bottom: 20px;
`

const Label = styled.label`
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
  color: white;
`

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid transparent;
  background: #ffe8d6;
  color: #4b4b4b;
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: #4b4b4b;
  }
`

const Total = styled.p`
  font-size: 18px;
  font-weight: bold;
  margin: 24px 0;
`

const Botao = styled.button`
  display: block;
  width: 100%;
  background: #ffe8d6;
  color: #e66767;
  border: none;
  padding: 14px 20px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background: #fff;
  }
`

const Voltar = styled(Link)`
  display: block;
  margin-top: 20px;
  color: white;
  text-align: center;
  text-decoration: underline;
`

const Mensagem = styled.p`
  margin-top: 20px;
  color: white;
  font-weight: bold;
  text-align: center;
`

function Checkout() {
  const { itens, total, limparCarrinho } = useCart()

  const [nome, setNome] = useState('')
  const [endereco, setEndereco] = useState('')
  const [cidade, setCidade] = useState('')
  const [cep, setCep] = useState('')
  const [mensagem, setMensagem] = useState('')

  function finalizarPedido(event) {
    event.preventDefault()

    if (itens.length === 0) {
      setMensagem('Seu carrinho está vazio.')
      return
    }

    setMensagem('Pedido realizado com sucesso!')
    limparCarrinho()
  }

  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  return (
    <Container>
      <Titulo>Finalizar pedido</Titulo>

      <Formulario onSubmit={finalizarPedido}>
        <Subtitulo>Dados para entrega</Subtitulo>

        <Campo>
          <Label htmlFor="nome">Nome completo</Label>
          <Input
            id="nome"
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            required
          />
        </Campo>

        <Campo>
          <Label htmlFor="endereco">Endereço</Label>
          <Input
            id="endereco"
            type="text"
            value={endereco}
            onChange={(event) => setEndereco(event.target.value)}
            required
          />
        </Campo>

        <Campo>
          <Label htmlFor="cidade">Cidade</Label>
          <Input
            id="cidade"
            type="text"
            value={cidade}
            onChange={(event) => setCidade(event.target.value)}
            required
          />
        </Campo>

        <Campo>
          <Label htmlFor="cep">CEP</Label>
          <Input
            id="cep"
            type="text"
            value={cep}
            onChange={(event) => setCep(event.target.value)}
            required
          />
        </Campo>

        <Total>
          Total do pedido: {formatarPreco(total)}
        </Total>

        <Botao type="submit">
          Confirmar pedido
        </Botao>

        {mensagem && <Mensagem>{mensagem}</Mensagem>}

        <Voltar to="/carrinho">
          Voltar ao carrinho
        </Voltar>
      </Formulario>
    </Container>
  )
}

export default Checkout
