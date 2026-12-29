# Desenvolvendo o Dio Bank

desenvolvido por [Eduardo Alcântara de Souza](https://github.com/Eduardo00747)

Link: https://eduardo00747.github.io/desafio02-ts/

#### Projeto desenvolvido com React

### Tecnologias

- Typescript

### Como rodar o projeto

1 - Clone o repositório

2 - Instale as dependeências

    npm install

3 - Execute o projeto

    npm start

#### Desafios

[x] Crie os componentes referentes aos elementos na página inicial

- Crie um componente para o header, com o título da aplicação
- Crie um componente para o botão, que aceite onClick como uma das props do componente
- Refatore o componente Card para receber o formulário de login. Ao invés de chamar elemento por elemento na página inicial, apenas o componente Card deve ser chamado.

[x] Crie uma função de Boas vindas

- Ao clicar no botão, deve aparecer um alert com uma mensagem de boas vindas
- Crie o teste unitário da função

### Alterações realizadas

#### Componentes e serviços

- **`src/components/Button.tsx`**: criado o componente reutilizável `Button` em estilo pílula, com suporte às props `onClick`, `children` e `type`, gradiente `teal`, sombra suave e transições de hover/active.
- **`src/components/Header/Header.tsx`**: atualizado com `Box`, `Flex`, `Heading`, `HStack` e `Text` do Chakra UI, exibindo o ícone minimalista de banco, o título **Dio Bank** e o selo **Ambiente seguro** (removido o `Header.css`).
- **`src/components/Card.tsx` e `src/components/Card.css`**: refatorado para conter o formulário de login em um card assimétrico e responsivo com painel lateral roxo (`#9413dc`) de ponta angular arredondada em SVG, inputs `flushed` com foco em `#319795`, alternância de visibilidade da senha e envio pelo botão ou tecla `Enter`.
- **`src/App.tsx`**: simplificado para renderizar apenas `<Header />` e `<Card />`, com fundo em gradiente lavanda suave e `ChakraProvider` configurado com o tema customizado.
- **`src/services/login.tsx` e `src/services/login.test.tsx`**: mensagem de boas-vindas ajustada para `'Bem vindo!'` e teste unitário atualizado.

#### Tema, tipografia e identidade visual

- **`src/theme.ts`**: criado tema customizado do Chakra UI (`extendTheme`) com paleta da marca (`#9413dc`, `#ff8c00`) e tipografia `Plus Jakarta Sans`.
- **`public/index.html`**: configurado `lang="pt-BR"`, `theme-color` `#9413dc`, título `Dio Bank — Acesso à conta`, fonte `Plus Jakarta Sans` e favicon/apple-touch-icon apontando para `public/img/banco.png`.
