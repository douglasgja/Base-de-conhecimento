document.addEventListener('DOMContentLoaded', () => {
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    const searchInput = document.getElementById('search-input');
    const cardContainer = document.getElementById('card-container');

    const languageColorMapping = {
      'javascript': 'color-1',
      'python': 'color-2',
      'java': 'color-3',
      'c#': 'color-4',
      'php': 'color-5',
      'go': 'color-6',
      'rust': 'color-7',
      'typescript': 'color-8'
      'typescript': 'color-8',
      'swift': 'color-9',
      'kotlin': 'color-10',
      'ruby': 'color-11',
      'c++': 'color-12',
      'dart': 'color-13'
    };
  
    // Função para criar um card de artigo
    function createCard(item) {
      const article = document.createElement('article');
      const languageName = item.nome.toLowerCase();
      const colorClass = languageColorMapping[languageName];
      if (colorClass) {
        article.classList.add(colorClass);
      }
  
      article.innerHTML = `
          <h2>${item.nome}</h2>
          <p>${item.descrição}</p>
          <p><strong>Ano de criação:</strong> ${item.ano}</p>
          <a href="${item['link documentação']}" target="_blank" rel="noopener noreferrer">Ver Documentação</a>
      `;
      return article;
    }
  
    // Função para carregar e exibir os dados
    async function loadData() {
      try {
        const response = await fetch('data.json');
        const data = await response.json();
  
        cardContainer.innerHTML = ''; // Limpa o container
  
        data.forEach(item => {
          const card = createCard(item);
          cardContainer.appendChild(card);
        });
  
        // Ativa a lógica de busca após os cards serem carregados
        setupSearch();
  
      } catch (error) {
        console.error('Erro ao carregar os dados:', error);
        cardContainer.innerHTML = '<p>Não foi possível carregar os dados.</p>';
      }
    }
  
    // Lógica para o botão de troca de tema
    if (themeToggleButton) {
      themeToggleButton.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        themeToggleButton.textContent = body.classList.contains('light-mode') ? '[+]' : '[-]';
        themeToggleButton.title = body.classList.contains('light-mode') ? 'Alternar para tema escuro' : 'Alternar para tema claro';
      });
    }
  
    // Lógica para a busca em tempo real
    function setupSearch() {
      if (searchInput && cardContainer) {
        const articles = cardContainer.querySelectorAll('article');
        searchInput.addEventListener('input', () => {
          const searchTerm = searchInput.value.trim().toLowerCase();
    
          articles.forEach(article => {
            const articleText = article.textContent.toLowerCase();
            const isVisible = articleText.includes(searchTerm);
            article.style.display = isVisible ? '' : 'none';
          });
        });
      }
    }
  
    // Inicia o carregamento dos dados
    if (cardContainer) {
      loadData();
    }
  
    // Define o tema inicial com base na preferência do sistema (opcional, mas bom ter)
    if (themeToggleButton && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches && !body.classList.contains('light-mode')) {
        body.classList.add('light-mode');
        themeToggleButton.textContent = '[+]';
        themeToggleButton.title = 'Alternar para tema escuro';
    }
  });