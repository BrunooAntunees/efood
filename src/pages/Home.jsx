import styled from 'styled-components'
import { Link } from 'react-router-dom'

const restaurantes = [
  {
    id: 1,
    nome: 'Hioki Sushi',
    categoria: 'Japonesa',
    descricao: 'Peixes frescos e pratos tradicionais da culinária japonesa.',
    nota: '4.9',
    destaque: true,
    imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800'
  },
  {
    id: 2,
    nome: 'La Dolce Vita',
    categoria: 'Italiana',
    descricao: 'Massas artesanais e sabores tradicionais da Itália.',
    nota: '4.7',
    destaque: true,
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800'
  },
  {
    id: 3,
    nome: 'Burger House',
    categoria: 'Hambúrguer',
    descricao: 'Hambúrgueres preparados com ingredientes selecionados.',
    nota: '4.8',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800'
  },
  {
    id: 4,
    nome: 'Pizza & Cia',
    categoria: 'Pizza',
    descricao: 'Pizzas artesanais com diversos sabores.',
    nota: '4.6',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800'
  },
  {
    id: 5,
    nome: 'Sabor Brasileiro',
    categoria: 'Brasileira',
    descricao: 'Pratos brasileiros preparados com muito sabor.',
    nota: '4.8',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800'
  },
  {
    id: 6,
    nome: 'Cantina Italiana',
    categoria: 'Italiana',
    descricao: 'Receitas tradicionais da cozinha italiana.',
    nota: '4.7',
    destaque: false,
    imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800'
  }
]

const Container = styled.main`
  width: 100%;
  max-width: 1024px;
  margin: 48px auto 64px;
  padding: 0 20px;

  @media (max-width: 480px) {
    margin: 28px auto 40px;
    padding: 0 16px;
  }
`

const Titulo = styled.h2`
  color: #e66767;
  font-size: 28px;
  margin-bottom: 28px;

  @media (max-width: 480px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`

const Lista = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 24px;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

const Card = styled.article`
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #4b4b4b;
  border: 1px solid #e66767;
  position: relative;
`

const ImagemContainer = styled.div`
  position: relative;
  height: 200px;

  @media (max-width: 480px) {
    height: 190px;
  }
`

const Imagem = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`

const Etiqueta = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background: #e66767;
  color: white;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: bold;
`

const Informacoes = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;

  @media (max-width: 480px) {
    padding: 16px;
  }
`

const Linha = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
`

const Nome = styled.h3`
  color: #e66767;
  font-size: 20px;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`

const Nota = styled.span`
  font-weight: bold;
  white-space: nowrap;
  font-size: 14px;
`

const Categoria = styled.span`
  display: inline-block;
  background: #fff0f0;
  color: #e66767;
  padding: 6px 10px;
  font-size: 12px;
  margin-bottom: 12px;
`

const Descricao = styled.p`
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 20px;
`

const Botao = styled(Link)`
  display: inline-block;
  text-align: center;
  background: #e66767;
  color: white;
  padding: 11px 18px;
  font-size: 14px;
  font-weight: bold;
  margin-top: auto;

  &:hover {
    background: #c94c4c;
  }
`

function Home() {
  return (
    <Container>
      <Titulo>Restaurantes</Titulo>

      <Lista>
        {restaurantes.map((restaurante) => (
          <Card key={restaurante.id}>
            <ImagemContainer>
              <Imagem
                src={restaurante.imagem}
                alt={restaurante.nome}
              />

              {restaurante.destaque && (
                <Etiqueta>Destaque da semana</Etiqueta>
              )}
            </ImagemContainer>

            <Informacoes>
              <Linha>
                <Nome>{restaurante.nome}</Nome>
                <Nota>★ {restaurante.nota}</Nota>
              </Linha>

              <Categoria>{restaurante.categoria}</Categoria>

              <Descricao>{restaurante.descricao}</Descricao>

              <Botao to={`/restaurante/${restaurante.id}`}>
                Saiba mais
              </Botao>
            </Informacoes>
          </Card>
        ))}
      </Lista>
    </Container>
  )
}

export default Home
