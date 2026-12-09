import { useState } from 'react'
import styled from 'styled-components'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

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

const Container = styled.main`
  max-width: 1024px;
  margin: 40px auto 64px;
  padding: 0 20px;

  @media (max-width: 480px) {
    margin: 24px auto 40px;
    padding: 0 16px;
  }
`

const Cabecalho = styled.header`
  position: relative;
  height: 280px;
  overflow: hidden;
  margin-bottom: 40px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 600px) {
    height: 220px;
    margin-bottom: 30px;
  }
`

const Sobreposicao = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 25%, rgba(0, 0, 0, 0.75));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px;
  color: white;

  @media (max-width: 600px) {
    padding: 18px;
  }
`

const Categoria = styled.p`
  font-size: 14px;
  margin-bottom: 8px;
`

const Titulo = styled.h2`
  font-size: 30px;
  margin-bottom: 8px;

  @media (max-width: 600px) {
    font-size: 24px;
  }
`

const TituloPratos = styled.h3`
  color: #e66767;
  font-size: 26px;
  margin-bottom: 24px;
  text-align: center;
`

const Lista = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  width: 100%;

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`

const Prato = styled.article`
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #e66767;
  overflow: hidden;
`

const ImagemPrato = styled.img`
  width: 100%;
  height: 170px;
  object-fit: cover;
  display: block;
`

const Informacoes = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 18px;
`

const NomePrato = styled.h4`
  color: #e66767;
  font-size: 18px;
  margin-bottom: 10px;
`

const Descricao = styled.p`
  font-size: 14px;
  line-height: 1.5;
`

const Preco = styled.p`
  font-weight: bold;
  margin-top: 15px;
  font-size: 18px;
`

const Botao = styled.button`
  width: 100%;
  background: #e66767;
  color: white;
  border: none;
  padding: 12px;
  margin-top: auto;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #c94c4c;
  }
`

const FundoModal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`

const Modal = styled.div`
  position: relative;
  background: #e66767;
  color: white;
  width: 100%;
  max-width: 800px;
  padding: 32px;
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    max-height: 90vh;
    overflow-y: auto;
    padding: 22px;
    gap: 18px;
  }
`

const ImagemModal = styled.img`
  width: 300px;
  height: 250px;
  object-fit: cover;

  @media (max-width: 600px) {
    width: 100%;
    height: 190px;
  }
`

const ConteudoModal = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`

const NomeModal = styled.h3`
  font-size: 24px;
  margin-bottom: 12px;
`

const TextoModal = styled.p`
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
`

const PrecoModal = styled.p`
  font-size: 20px;
  font-weight: bold;
  margin-top: auto;
`

const Fechar = styled.button`
  position: absolute;
  top: 8px;
  right: 14px;
  border: none;
  background: transparent;
  color: white;
  font-size: 30px;
  cursor: pointer;
`

const BotaoModal = styled.button`
  background: #fff;
  color: #e66767;
  border: none;
  padding: 12px 18px;
  margin-top: 18px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #fff0f0;
  }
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
    <Container>
      <Cabecalho>
        <img src={restaurante.imagem} alt={restaurante.nome} />

        <Sobreposicao>
          <Categoria>{restaurante.categoria}</Categoria>
          <Titulo>{restaurante.nome}</Titulo>
          <p>{restaurante.descricao}</p>
        </Sobreposicao>
      </Cabecalho>

      <TituloPratos>Cardápio</TituloPratos>

      <Lista>
        {restaurante.pratos.map((prato) => (
          <Prato key={prato.id}>
            <ImagemPrato src={prato.imagem} alt={prato.nome} />

            <Informacoes>
              <NomePrato>{prato.nome}</NomePrato>
              <Descricao>{prato.descricao}</Descricao>
              <Preco>{formatarPreco(prato.preco)}</Preco>

              <Botao
                type="button"
                onClick={() => setPratoSelecionado(prato)}
              >
                Mais detalhes
              </Botao>
            </Informacoes>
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
              <PrecoModal>
                {formatarPreco(pratoSelecionado.preco)}
              </PrecoModal>

              <BotaoModal type="button" onClick={adicionarPrato}>
                Adicionar ao carrinho
              </BotaoModal>
            </ConteudoModal>
          </Modal>
        </FundoModal>
      )}
    </Container>
  )
}

export default Restaurante
