# node-red-contrib-shopee

Um nó nativo para Node-RED que gera links encurtados de afiliado para a **Shopee** utilizando a API oficial GraphQL.

## Instalação

Dentro do seu editor Node-RED, vá em 'Manage Palette' -> 'Install' e procure por `node-red-contrib-shopee`.

## Como usar

1. Arraste o nó **Shopee** para o seu fluxo.
2. Dê um clique duplo e insira seu **API ID** e **API Secret** (obtidos no console de afiliados da Shopee).
3. Envie uma URL da Shopee através do `msg.payload`.
4. O nó retornará o `shortLink` gerado diretamente no `msg.payload`.

### Exemplo de entrada:
`msg.payload = "https://shopee.com.br/produto-exemplo"`

### Exemplo de saída:
`msg.payload = "https://shope.ee/xyz123"`

## Requisitos
- Node-RED v2.0.0+
- Conta de afiliado Shopee ativa com acesso à API.

## Licença
[MIT](LICENSE)