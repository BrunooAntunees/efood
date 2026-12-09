import styled from 'styled-components'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import fundo from '../assets/images/fundo.png'
import logo from '../assets/images/logo.svg'
import { cores } from '../styles/GlobalStyles'

const Hero = styled.header`
  background-image: url(${fundo});
  background-color: ${cores.pessego};
  text-align: center;
  height: 384px;
  padding-top: 40px;

  h1 {
    max-width: 540px;
    margin: 138px auto 0;
    font-size: 36px;
    font-weight: 900;
    line-height: 42px;
    color: ${cores.coral};
  }

  @media (max-width: 650px) {
    h1 {
      font-size: 24px;
      line-height: 30px;
      margin: 80px auto 0;
      padding: 0 16px;
    }
  }
`

const Barra = styled.header`
  background-image: url(${fundo});
  background-color: ${cores.pessego};
  height: 186px;
`

const Conteudo = styled.div`
  max-width: 1024px;
  height: 100%;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 900;
  color: ${cores.coral};

  > * {
    flex: 1;
  }

  @media (max-width: 650px) {
    font-size: 12px;
  }
`

const LogoLink = styled(Link)`
  text-align: center;

  img {
    max-width: 100%;
  }

  @media (max-width: 650px) {
    img {
      width: 80px;
    }
  }
`

const LinkRestaurantes = styled(Link)`
  text-align: left;
`

const CarrinhoBotao = styled.button`
  background: none;
  border: none;
  text-align: right;
  font-size: inherit;
  font-weight: inherit;
  color: inherit;
  cursor: pointer;
`

function Header() {
  const { itens, abrirCarrinho } = useCart()
  const { pathname } = useLocation()
  const ehHome = pathname === '/'

  if (ehHome) {
    return (
      <Hero>
        <Link to="/">
          <img src={logo} alt="efood" />
        </Link>
        <h1>Viva experiências gastronômicas no conforto da sua casa</h1>
      </Hero>
    )
  }

  return (
    <Barra>
      <Conteudo>
        <LinkRestaurantes to="/">Restaurantes</LinkRestaurantes>

        <LogoLink to="/">
          <img src={logo} alt="efood" />
        </LogoLink>

        <CarrinhoBotao type="button" onClick={abrirCarrinho}>
          {itens.length} produto(s) no carrinho
        </CarrinhoBotao>
      </Conteudo>
    </Barra>
  )
}

export default Header