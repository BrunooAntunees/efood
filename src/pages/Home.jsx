import styled from 'styled-components'
import { Link } from 'react-router-dom'
import estrela from '../assets/images/estrela.svg'
import { cores } from '../styles/GlobalStyles'

const textoHioki =
  'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!'

const textoDolce =
  'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!'

const restaurantes = [
  {
    id: 1,
    nome: 'Hioki Sushi',
    categoria: 'Japonesa',
    descricao: textoHioki,
    nota: '4.9',
    destaque: true,
    imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800'
  },
  {
    id: 2,
    nome: 'La Dolce Vita Trattoria',
    categoria: 'Italiana',
    descricao: textoDolce,
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  },
  {
    id: 3,
    nome: 'La Dolce Vita Trattoria',
    categoria: 'Italiana',
    descricao: textoDolce,
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  },
  {
    id: 4,
    nome: 'La Dolce Vita Trattoria',
    categoria: 'Italiana',
    descricao: textoDolce,
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  },
  {
    id: 5,
    nome: 'La Dolce Vita Trattoria',
    categoria: 'Italiana',
    descricao: textoDolce,
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  },
  {
    id: 6,
    nome: 'La Dolce Vita Trattoria',
    categoria: 'Italiana',
    descricao: textoDolce,
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  }
]

const Container = styled.main`
  max-width: 1024px;
  margin: 80px auto;
  padding: 0 20px;
`

const Lista = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, 472px);
  justify-content: center;
  gap: 48px 80px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    max-width: 472px;
    margin: 0 auto;
  }
`

const Card = styled.li`
  position: relative;
  background-color: #fff;
  border: 1px solid ${cores.coral};
  color: ${cores.coral};
`

const Imagem = styled.img`
  display: block;
  width: 100%;
  height: 217px;
  object-fit: cover;
`

const Tags = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

const Tag = styled.span`
  background-color: ${cores.coral};
  color: ${cores.pessego};
  font-size: 12px;
  font-weight: bold;
  padding: 6px 4px;
`

const Informacoes = styled.div`
  padding: 8px;
`

const Linha = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: bold;

  span {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`

const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`

const Botao = styled(Link)`
  display: inline-block;
  background-color: ${cores.coral};
  color: ${cores.pessego};
  font-size: 14px;
  font-weight: bold;
  padding: 4px 6px;
`

function Home() {
  return (
    <Container>
      <Lista>
        {restaurantes.map((restaurante) => (
          <Card key={restaurante.id}>
            <Imagem src={restaurante.imagem} alt={restaurante.nome} />

            <Tags>
              {restaurante.destaque && <Tag>Destaque da semana</Tag>}
              <Tag>{restaurante.categoria}</Tag>
            </Tags>

            <Informacoes>
              <Linha>
                <h3>{restaurante.nome}</h3>
                <span>
                  {restaurante.nota} <img src={estrela} alt="" />
                </span>
              </Linha>

              <Descricao>{restaurante.descricao}</Descricao>

              <Botao to={`/restaurante/${restaurante.id}`}>Saiba mais</Botao>
            </Informacoes>
          </Card>
        ))}
      </Lista>
    </Container>
  )
}

export default Home