import styled from 'styled-components'
import logo from '../assets/images/logo.svg'
import instagram from '../assets/images/instagram.svg'
import facebook from '../assets/images/facebook.svg'
import twitter from '../assets/images/twitter.svg'
import { cores } from '../styles/GlobalStyles'

const Rodape = styled.footer`
  background-color: ${cores.pessego};
  text-align: center;
  padding: 40px 16px;
  font-size: 10px;
  color: ${cores.coral};

  ul {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin: 32px 0 80px;
  }

  p {
    max-width: 480px;
    margin: 0 auto;
  }
`

const Footer = () => (
  <Rodape>
    <img src={logo} alt="efood" />
    <ul>
      <li>
        <a href="#">
          <img src={instagram} alt="Instagram" />
        </a>
      </li>
      <li>
        <a href="#">
          <img src={facebook} alt="Facebook" />
        </a>
      </li>
      <li>
        <a href="#">
          <img src={twitter} alt="Twitter" />
        </a>
      </li>
    </ul>
    <p>
      A efood é uma plataforma para divulgação de estabelecimentos, a
      responsabilidade pela entrega, qualidade dos produtos e outros itens
      relacionados à logística é do estabelecimento.
    </p>
  </Rodape>
)

export default Footer