import { createGlobalStyle } from 'styled-components'

export const cores = {
  coral: '#E66767',
  pessego: '#FFEBD9',
  creme: '#FFF8F2'
}

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto', sans-serif;
    list-style: none;
  }

  body {
    background-color: ${cores.creme};
    color: ${cores.coral};
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
  }
`

export default GlobalStyle