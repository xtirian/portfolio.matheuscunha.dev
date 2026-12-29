# Matheus Cunha — Personal Software Engineering Portfolio

Portfólio estático em HTML5, CSS3 e JavaScript Vanilla (sem frameworks), com suporte a `pt-BR` e `en`, identidade visual inspirada na arquitetura Orokin em paleta escura (`#101114`, `#222329`, `#E8E3D5`, `#C9A45C`, `#92713A`, `#55B8D9`).

## Estrutura
- `index.html`: página principal modular com navegação por âncoras, modal de estudo de caso e seletor de idioma.
- `css/`: `global.css`, `components.css`, `animations.css`, `responsive.css`.
- `js/data.js`: fonte centralizada de perfil, habilidades, projetos, experiências, certificações e traduções.
- `js/navigation.js`, `js/projects.js`, `js/animations.js`, `js/main.js`: navegação, scroll spy, modal acessível, filtros e i18n.
- `assets/icons/`: SVGs reutilizados (`orokin-seal.svg`, `orokin-divider.svg`, `orokin-corner.svg`, `void-core.svg`, `orokin-frame.svg`).

## Configuração pendente
- Definir `identity.email` em `js/data.js` quando o e-mail profissional estiver ativo.
- Definir `cvUrl` em `js/data.js` com o endereço do currículo em PDF; o botão informa de forma transparente que o arquivo ainda não está disponível.
- Substituir os mockups conceituais dos projetos por capturas reais em `assets/images/` quando estiverem disponíveis.
