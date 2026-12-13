# Pechebiloski: Portfólio de Tecnologia

Portfólio pessoal de Peche Biloski, estudante de Ciência da Computação. O site reúne projetos de desenvolvimento web, análise de dados e automação, além de interesses em tecnologia e experiências interativas.

## Objetivo

Apresentar projetos, estudos, trajetória e canais digitais em uma página responsiva com identidade editorial inspirada em zines e na estética Y2K.

## Tecnologias

- React 19 e JavaScript
- Vite 8
- CSS próprio
- Lucide React para ícones

## Funcionalidades

- Seções de apresentação, projetos, habilidades, trajetória e contato.
- Cards com descrições, tecnologias, imagens e links dos projetos.
- Alternância entre tema claro e escuro, com preferência inicial baseada no sistema e escolha salva em `localStorage`.
- Links para perfis profissionais e canais de conteúdo do Cafezinho Dev.
- Referências a experiências do TikTok Effect House identificadas como pendentes de validação.

## Contato

E-mail profissional público: [dev@pechebiloski.com.br](mailto:dev@pechebiloski.com.br).

- [GitHub](https://github.com/Pechebiloski)
- [LinkedIn](https://br.linkedin.com/in/khethlyn-pechebiloski)
- [Instagram Cafezinho Dev](https://www.instagram.com/cafezinhodev/)
- [TikTok Cafezinho Dev](https://www.tiktok.com/@cafezinho.antipsicotico)

Instagram e TikTok são canais de conteúdo do Cafezinho Dev, separados dos perfis profissionais.

## Acessibilidade

- Estrutura semântica com um landmark principal e seções identificadas por títulos.
- Link para pular ao conteúdo, navegação por âncoras e indicadores de foco visíveis.
- Textos alternativos nas imagens de conteúdo e imagens decorativas marcadas com `alt` vazio.
- Respeito a `prefers-reduced-motion`.

## Temas

O tema pode ser alternado pelo botão no topo da página. Na primeira visita, o site usa `prefers-color-scheme`; depois, guarda a escolha na chave `portfolio-theme` do `localStorage`.

## Estrutura

```text
public/                  Arquivos públicos, incluindo o favicon
src/
  assets/images/         Imagens dos projetos e ilustrações
  components/            Seções e componentes React
  data/                  Conteúdo dos projetos, perfil e trajetória
  styles/                Estilos do Hero e das demais seções
  App.jsx                Estado do tema e composição da página
  App.css                Estilo do link para pular ao conteúdo
  index.css              Tokens de tema e estilos globais
index.html               Idioma, metadados e ponto de entrada
```

## Instalação e execução local

É necessário Node.js `20.19+` ou `22.12+` e npm, conforme os requisitos do Vite 8.

```sh
npm install
npm run dev
```

O Vite informa no terminal o endereço local para abrir no navegador.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run lint` | Executa o ESLint |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão construída |

O projeto não define um script de testes automatizados.

## Personalização e manutenção

- Edite os projetos e seus links em `src/data/projects.js`.
- Atualize habilidades, interesses, trajetória e canais do Cafezinho Dev em `src/data/profile.js`.
- Os estilos globais e tokens dos temas ficam em `src/index.css`; os estilos das seções ficam em `src/styles/`.
- As imagens importadas pelos componentes ficam em `src/assets/images/`. Os arquivos de maior resolução são mantidos como originais quando há derivados otimizados.
- Título e metadados gerais ficam em `index.html`. URL canônica e imagem para compartilhamento dependem da confirmação dos endereços finais.

## Autoria

Peche Biloski.
