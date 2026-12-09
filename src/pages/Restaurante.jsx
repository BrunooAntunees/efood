import { useState } from 'react'
import styled from 'styled-components'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { cores } from '../styles/GlobalStyles'

const restaurantes = {
  1: {
    nome: 'Hioki Sushi',
    categoria: 'Japonesa',
    descricao: 'Peixes frescos e pratos tradicionais da culinária japonesa.',
    imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200',
    pratos: [
      { id: 1, nome: 'Sushi Especial', descricao: 'Seleção especial de sushis variados.', preco: 45.90, imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600' },
      { id: 2, nome: 'Combinado de Salmão', descricao: 'Combinado de salmão fresco.', preco: 59.90, imagem: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600' },
      { id: 13, nome: 'Temaki de Salmão', descricao: 'Temaki preparado com salmão fresco.', preco: 29.90, imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600' },
      { id: 14, nome: 'Hot Roll', descricao: 'Sushi empanado e crocante.', preco: 34.90, imagem: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600' },
      { id: 15, nome: 'Sashimi', descricao: 'Fatias de peixe fresco.', preco: 42.90, imagem: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600' },
      { id: 16, nome: 'Combo Japonês', descricao: 'Seleção de especialidades japonesas.', preco: 69.90, imagem: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600' }
    ]
  },
  2: {
    nome: 'La Dolce Vita',
    categoria: 'Italiana',
    descricao: 'Massas artesanais e sabores tradicionais da Itália.',
    imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200',
    pratos: [
      { id: 3, nome: 'Lasanha à Bolonhesa', descricao: 'Lasanha artesanal com molho à bolonhesa.', preco: 39.90, imagem: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600' },
      { id: 4, nome: 'Fettuccine', descricao: 'Massa italiana com molho especial.', preco: 35.90, imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600' },
      { id: 17, nome: 'Espaguete ao Molho', descricao: 'Espaguete com molho de tomate artesanal.', preco: 32.90, imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600' },
      { id: 18, nome: 'Ravioli', descricao: 'Massa recheada com molho especial.', preco: 42.90, imagem: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600' },
      { id: 19, nome: 'Nhoque', descricao: 'Nhoque artesanal ao molho italiano.', preco: 38.90, imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600' },
      { id: 20, nome: 'Pizza Italiana', descricao: 'Pizza artesanal com ingredientes selecionados.', preco: 49.90, imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' }
    ]
  },
  3: {
    nome: 'Burger House',
    categoria: 'Hambúrguer',
    descricao: 'Hambúrgueres preparados com ingredientes selecionados.',
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200',
    pratos: [
      { id: 5, nome: 'Burger Clássico', descricao: 'Hambúrguer artesanal com queijo e salada.', preco: 32.90, imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { id: 6, nome: 'Burger Especial', descricao: 'Hambúrguer artesanal com molho da casa.', preco: 39.90, imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { id: 21, nome: 'Cheeseburger', descricao: 'Hambúrguer com queijo derretido.', preco: 34.90, imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { id: 22, nome: 'Bacon Burger', descricao: 'Hambúrguer artesanal com bacon crocante.', preco: 42.90, imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { id: 23, nome: 'Chicken Burger', descricao: 'Sanduíche com frango empanado.', preco: 36.90, imagem: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600' },
      { id: 24, nome: 'Burger Duplo', descricao: 'Dois hambúrgueres com queijo e molho especial.', preco: 49.90, imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' }
    ]
  },
  4: {
    nome: 'Pizza & Cia',
    categoria: 'Pizza',
    descricao: 'Pizzas artesanais com diversos sabores.',
    imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200',
    pratos: [
      { id: 7, nome: 'Pizza Margherita', descricao: 'Molho de tomate, mussarela e manjericão.', preco: 49.90, imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
      { id: 8, nome: 'Pizza Calabresa', descricao: 'Calabresa, cebola e mussarela.', preco: 54.90, imagem: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600' },
      { id: 25, nome: 'Pizza Portuguesa', descricao: 'Presunto, ovos, cebola e mussarela.', preco: 57.90, imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
      { id: 26, nome: 'Pizza Quatro Queijos', descricao: 'Combinação de quatro queijos.', preco: 59.90, imagem: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600' },
      { id: 27, nome: 'Pizza Pepperoni', descricao: 'Pizza com pepperoni e mussarela.', preco: 58.90, imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
      { id: 28, nome: 'Pizza de Frango', descricao: 'Frango desfiado com mussarela.', preco: 55.90, imagem: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600' }
    ]
  },
  5: {
    nome: 'Sabor Brasileiro',
    categoria: 'Brasileira',
    descricao: 'Pratos brasileiros preparados com muito sabor.',
    imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200',
    pratos: [
      { id: 9, nome: 'Prato Brasileiro', descricao: 'Uma combinação de sabores da culinária brasileira.', preco: 34.90, imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600' },
      { id: 10, nome: 'Refeição Especial', descricao: 'Uma refeição preparada com ingredientes selecionados.', preco: 39.90, imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600' },
      { id: 29, nome: 'Feijoada', descricao: 'Feijoada tradicional acompanhada de arroz.', preco: 42.90, imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600' },
      { id: 30, nome: 'Picanha', descricao: 'Picanha grelhada com acompanhamentos.', preco: 59.90, imagem: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600' },
      { id: 31, nome: 'Frango Grelhado', descricao: 'Frango grelhado com arroz e legumes.', preco: 35.90, imagem: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600' },
      { id: 32, nome: 'Parmegiana', descricao: 'Filé empanado com molho e queijo.', preco: 44.90, imagem: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600' }
    ]
  },
  6: {
    nome: 'Cantina Italiana',
    categoria: 'Italiana',
    descricao: 'Receitas tradicionais da cozinha italiana.',
    imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200',
    pratos: [
      { id: 11, nome: 'Massa ao Pesto', descricao: 'Massa italiana com molho pesto.', preco: 37.90, imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600' },
      { id: 12, nome: 'Massa Especial', descricao: 'Massa preparada com molho especial da casa.', preco: 42.90, imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600' },
      { id: 33, nome: 'Espaguete Carbonara', descricao: 'Massa com molho cremoso e queijo.', preco: 44.90, imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600' },
      { id: 34, nome: 'Ravioli Italiano', descricao: 'Ravioli recheado com molho artesanal.', preco: 46.90, imagem: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600' },
      { id: 35, nome: 'Penne ao Sugo', descricao: 'Penne com molho de tomate especial.', preco: 36.90, imagem: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600' },
      { id: 36, nome: 'Talharim', descricao: 'Talharim artesanal com molho italiano.', preco: 41.90, imagem: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600' }
    ]
  }
}

const Banner = styled.header`
  position: relative;
  height: 280px;
  background-size: cover;
  background-position: center;
  color: #fff;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.56);
  }

  .conteudo {
    position: relative;
    z-index: 1;
    max-width: 1024px;
    height: 100%;
    margin: 0 auto;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .categoria {
    font-size: 32px;
    font-weight: 100;
  }

  .nome {
    font-size: 32px;
    font-weight: 900;
  }

  @media (max-width: 650px) {
    height: 200px;

    .categoria,
    .nome {
      font-size: 22px;
    }
  }
`

const Container = styled.main`
  max-width: 1024px;
  margin: 56px auto 120px;
  padding: 0 16px;
`

const Titulo = styled.h2`
  font-size: 24px;
  margin-bottom: 16px;
`

const Lista = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 320px);
  justify-content: center;
  gap: 32px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 320px);
  }

  @media (max-width: 720px) {
    grid-template-columns: minmax(0, 320px);
  }
`

const Prato = styled.li`
  display: flex;
  flex-direction: column;
  background-color: ${cores.coral};
  color: ${cores.pessego};
  padding: 8px;
`

const ImagemPrato = styled.img`
  display: block;
  width: 100%;
  height: 167px;
  object-fit: cover;
`

const NomePrato = styled.h3`
  font-size: 16px;
  font-weight: 900;
  margin: 8px 0;
`

const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 8px;
`

const Botao = styled.button`
  width: 100%;
  margin-top: auto;
  background-color: ${cores.pessego};
  color: ${cores.coral};
  border: none;
  padding: 4px 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
`

const FundoModal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`

const Modal = styled.div`
  position: relative;
  background-color: ${cores.coral};
  color: ${cores.pessego};
  width: 100%;
  max-width: 1024px;
  padding: 32px;
  display: flex;
  gap: 24px;

  @media (max-width: 700px) {
    flex-direction: column;
    max-height: 90vh;
    overflow-y: auto;
    padding: 24px 16px;
  }
`

const ImagemModal = styled.img`
  width: 280px;
  height: 280px;
  object-fit: cover;

  @media (max-width: 700px) {
    width: 100%;
    height: 200px;
  }
`

const ConteudoModal = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`

const NomeModal = styled.h3`
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 16px;
`

const TextoModal = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 16px;
`

const Fechar = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  border: none;
  background: transparent;
  color: ${cores.pessego};
  font-size: 24px;
  cursor: pointer;
`

const BotaoModal = styled.button`
  background-color: ${cores.pessego};
  color: ${cores.coral};
  border: none;
  padding: 4px 8px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
`

function Restaurante() {
  const { id } = useParams()
  const restaurante = restaurantes[id]
  const { adicionarAoCarrinho } = useCart()
  const [pratoSelecionado, setPratoSelecionado] = useState(null)

  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
  }

  if (!restaurante) {
    return (
      <Container>
        <Titulo>Restaurante não encontrado</Titulo>
        <Link to="/">Voltar</Link>
      </Container>
    )
  }

  function adicionarPrato() {
    if (!pratoSelecionado) return

    adicionarAoCarrinho(pratoSelecionado)
    setPratoSelecionado(null)
  }

  return (
    <>
      <Banner style={{ backgroundImage: `url(${restaurante.imagem})` }}>
        <div className="conteudo">
          <p className="categoria">{restaurante.categoria}</p>
          <h2 className="nome">{restaurante.nome}</h2>
        </div>
      </Banner>

      <Container>
        <Lista>
          {restaurante.pratos.map((prato) => (
            <Prato key={prato.id}>
              <ImagemPrato src={prato.imagem} alt={prato.nome} />
              <NomePrato>{prato.nome}</NomePrato>
              <Descricao>{prato.descricao}</Descricao>
              <Botao type="button" onClick={() => setPratoSelecionado(prato)}>
                Adicionar ao carrinho
              </Botao>
            </Prato>
          ))}
        </Lista>

        {pratoSelecionado && (
          <FundoModal onClick={() => setPratoSelecionado(null)}>
            <Modal
              role="dialog"
              aria-modal="true"
              aria-label={`Detalhes de ${pratoSelecionado.nome}`}
              onClick={(event) => event.stopPropagation()}
            >
              <Fechar
                type="button"
                aria-label="Fechar detalhes"
                onClick={() => setPratoSelecionado(null)}
              >
                ×
              </Fechar>

              <ImagemModal
                src={pratoSelecionado.imagem}
                alt={pratoSelecionado.nome}
              />

              <ConteudoModal>
                <NomeModal>{pratoSelecionado.nome}</NomeModal>
                <TextoModal>{pratoSelecionado.descricao}</TextoModal>

                <BotaoModal type="button" onClick={adicionarPrato}>
                  Adicionar ao carrinho - {formatarPreco(pratoSelecionado.preco)}
                </BotaoModal>
              </ConteudoModal>
            </Modal>
          </FundoModal>
        )}
      </Container>
    </>
  )
}

export default Restaurante