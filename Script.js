document.addEventListener('DOMContentLoaded', () => {
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    const searchInput = document.getElementById('search-input');
    const cardContainer = document.getElementById('card-container');
    const categoryFilter = document.getElementById('category-filter');
    const audioClick = document.getElementById('audio-click');
    const audioHover = document.getElementById('audio-hover');
    const backToTopButton = document.getElementById('back-to-top');

    const languageColorMapping = {
      'javascript': 'color-1',
      'python': 'color-2',
      'java': 'color-3',
      'c#': 'color-4',
      'php': 'color-5',
      'go': 'color-6',
      'rust': 'color-7',
      'typescript': 'color-8',
      'swift': 'color-9',
      'kotlin': 'color-10',
      'ruby': 'color-11',
      'c++': 'color-12',
      'dart': 'color-13'
      'dart': 'color-13',
      'scala': 'color-14',
      'r': 'color-15',
      'lua': 'color-16',
      'haskell': 'color-17',
      'elixir': 'color-18'
    };
  
    // Função para tocar um som
    function playSound(audioElement) {
      if (audioElement) {
        audioElement.currentTime = 0; // Reinicia o som para o início
        audioElement.play().catch(e => console.error("Erro ao tocar o som:", e)); // Toca o som
      }
    }

    // Função para criar um card de artigo
    function createCard(item) {
      const article = document.createElement('article');
      article.classList.add('hidden'); // Esconde o card inicialmente para a animação
      const languageName = item.nome.toLowerCase();
      const colorClass = languageColorMapping[languageName];
      if (colorClass) {
        article.classList.add(colorClass);
      }
      // Armazena as categorias no próprio elemento para facilitar a filtragem
      article.dataset.categories = item.categorias.join(',');

      // Adiciona o efeito sonoro de hover
      article.addEventListener('mouseenter', () => {
        playSound(audioHover);
      });
  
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
  
        cardContainer.innerHTML = '';
        const fragment = document.createDocumentFragment();
  
        data.forEach((item, index) => {
          const card = createCard(item);
          fragment.appendChild(card);
          // Aplica a animação com um atraso para criar o efeito cascata
          setTimeout(() => {
            card.style.animation = `fadeInUp 0.5s ease forwards`;
          }, index * 100); // Atraso de 100ms entre cada card
        });

        cardContainer.appendChild(fragment); // Adiciona todos os cards de uma vez
  
        // Popula o filtro de categorias e ativa a lógica de filtragem
        populateCategories(data);
        setupFiltering();
  
      } catch (error) {
        console.error('Erro ao carregar os dados:', error);
        cardContainer.innerHTML = '<p>Não foi possível carregar os dados.</p>';
      }
    }
  
    // Função para popular o filtro de categorias
    function populateCategories(data) {
        const allCategories = new Set();
        data.forEach(item => {
            item.categorias.forEach(cat => allCategories.add(cat));
        });

        allCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            categoryFilter.appendChild(option);
        });
    }

    // Lógica para o botão de troca de tema
    if (themeToggleButton) {
      themeToggleButton.addEventListener('click', () => {
        playSound(audioClick);
        body.classList.toggle('light-mode');
        themeToggleButton.textContent = body.classList.contains('light-mode') ? '[+]' : '[-]';
        themeToggleButton.title = body.classList.contains('light-mode') ? 'Alternar para tema escuro' : 'Alternar para tema claro';
      });
    }
  
    // Lógica para a busca e filtro combinados
    function setupFiltering() {
      if (searchInput && cardContainer && categoryFilter) {
        const articles = cardContainer.querySelectorAll('article');
        const applyFilters = () => {
            const searchTerm = searchInput.value.trim().toLowerCase();
            const selectedCategory = categoryFilter.value;

            articles.forEach(article => {
                const articleText = article.textContent.toLowerCase();
                const articleCategories = article.dataset.categories.split(',');

                const textMatch = articleText.includes(searchTerm);
                const categoryMatch = selectedCategory === 'all' || articleCategories.includes(selectedCategory);

                article.style.display = textMatch && categoryMatch ? '' : 'none';
            });
        };
        searchInput.addEventListener('input', applyFilters);
        categoryFilter.addEventListener('change', () => {
            playSound(audioClick);
            applyFilters();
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

  // Lógica para o botão "Voltar ao Topo"
  if (backToTopButton) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
      } else {
        backToTopButton.classList.remove('show');
      }
    });

    backToTopButton.addEventListener('click', () => {
      playSound(audioClick);
      window.scrollTo({
        top: 0,
        behavior: 'auto' // 'auto' para um pulo instantâneo, mantendo o estilo retrô
      });
    });
  }