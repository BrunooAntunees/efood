import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const HeaderContainer = styled.header`
  width: 100%;
  background: #e66767;
  padding: 24px 20px;
`

const Conteudo = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 16px;
  }
`

const Logo = styled(Link)`
  color: #fff;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -1px;
`

const Navegacao = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 480px) {
    gap: 18px;
  }
`

const LinkNav = styled(Link)`
  color: #fff;
  font-size: 15px;
  font-weight: 700;

  &:hover {
    opacity: 0.8;
  }
`

const CarrinhoBotao = styled.button`
  background: #fff;
  color: #e66767;
  border: none;
  border-radius: 4px;
  padding: 11px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #fff0f0;
  }
`

function Header() {
  const { itens, abrirCarrinho } = useCart()

  return (
    <HeaderContainer>
      <Conteudo>
        <Logo to="/">efood</Logo>

        <Navegacao>
          <LinkNav to="/">Restaurantes</LinkNav>

          <CarrinhoBotao type="button" onClick={abrirCarrinho}>
            Carrinho ({itens.length})
          </CarrinhoBotao>
        </Navegacao>
      </Conteudo>
    </HeaderContainer>
  )
}

export default Header
