import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const HeaderContainer = styled.header`
  width: 100%;
  background-color: #ffe8d6;
  padding: 32px 20px 28px;
  text-align: center;
`

const Logo = styled(Link)`
  display: inline-block;
  color: #e66767;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 12px;
`

const Slogan = styled.p`
  color: #e66767;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
`

const CarrinhoBotao = styled.button`
  display: inline-block;
  margin-top: 16px;
  padding: 9px 18px;
  background: #e66767;
  color: white;
  font-size: 14px;
  font-weight: bold;
  border: none;
  border-radius: 4px;

  &:hover {
    background: #c94c4c;
  }
`

function Header() {
  const { itens, abrirCarrinho } = useCart()

  return (
    <HeaderContainer>
      <Logo to="/">efood</Logo>

      <Slogan>
        Viva experiências gastronômicas
        <br />
        no conforto da sua casa
      </Slogan>

      <CarrinhoBotao onClick={abrirCarrinho}>
        Carrinho ({itens.length})
      </CarrinhoBotao>
    </HeaderContainer>
  )
}

export default Header
