# 🧪 Rick and Morty - Catálogo de Personagens

Uma aplicação web para consultar informações sobre os personagens do universo de **Rick and Morty**, consumindo dados em tempo real da [Rick and Morty API](https://rickandmortyapi.com/).

> Projeto desenvolvido como atividade prática focada em consumo de APIs REST, responsividade, acessibilidade e boas práticas de desenvolvimento web avaliadas pelo **Google Lighthouse**.

---

## 🚀 Funcionalidades

- **Carregamento Dinâmico:** Exibe os personagens principais na inicialização do sistema.
- **Busca em Tempo Real:** Filtro de busca por nome dos personagens com tratamento de erros (caso o personagem não seja encontrado).
- **Design Responsivo:** Interface adaptável para celulares, tablets e desktops utilizando CSS Grid.
- **Indicadores de Status:** Cores dinâmicas para o status do personagem (*Vivo*, *Morto* ou *Desconhecido*).
- **Acessibilidade & Performance:** Estruturado com HTML5 semântico e tags otimizadas para leitura e SEO.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e acessível.
- **CSS3:** Estilização moderna com variáveis (CSS Variables), Flexbox e CSS Grid.
- **JavaScript (ES6+):** Manipulação de DOM e requisições assíncronas com `fetch` e `async/await`.
- **API:** [Rick and Morty API](https://rickandmortyapi.com/)

---

## 📁 Estrutura do Projeto

```text
├── index.html   # Estrutura principal da aplicação
├── script.js    # Lógica de integração com a API 
└── style.css    # Estilização e responsividade 
