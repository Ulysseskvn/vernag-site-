# DropshipPro - Site de Dropshipping

Um site de dropshipping moderno e responsivo com funcionalidades completas para e-commerce.

## 🚀 Características

### Design e UX
- ✅ Design moderno e responsivo
- ✅ Interface limpa e intuitiva
- ✅ Animações suaves
- ✅ Compatível com dispositivos móveis
- ✅ Tema de cores profissional

### Funcionalidades
- ✅ Catálogo de produtos com filtros por categoria
- ✅ Sistema de busca em tempo real
- ✅ Carrinho de compras funcional
- ✅ Contador de produtos no carrinho
- ✅ Armazenamento local (LocalStorage)
- ✅ Formulário de contato com validação
- ✅ Newsletter
- ✅ Menu responsivo para mobile
- ✅ Scroll suave entre seções
- ✅ Notificações de feedback
- ✅ Botão "voltar ao topo"

### Seções do Site
1. **Header** - Navegação e carrinho
2. **Hero** - Seção principal com call-to-action
3. **Features** - Vantagens do serviço
4. **Products** - Catálogo de produtos com filtros
5. **About** - Sobre a empresa
6. **Contact** - Formulário de contato
7. **Footer** - Links e newsletter

### Tecnologias Utilizadas
- HTML5 semântico
- CSS3 com Flexbox e Grid
- JavaScript ES6+
- Font Awesome (ícones)
- Google Fonts (tipografia)

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🛒 Funcionalidades do Carrinho

- Adicionar produtos ao carrinho
- Remover produtos do carrinho
- Alterar quantidade de produtos
- Cálculo automático do total
- Persistência dos dados (LocalStorage)
- Interface lateral deslizante

## 🔍 Sistema de Busca e Filtros

- Busca em tempo real por nome e descrição
- Filtros por categoria:
  - Todos os produtos
  - Eletrônicos
  - Casa
  - Moda
  - Esportes
- Botão "Carregar Mais" para paginação

## 📧 Formulários

### Contato
- Validação em tempo real
- Campos obrigatórios
- Validação de email
- Feedback visual de erros
- Simulação de envio

### Newsletter
- Validação de email
- Feedback de inscrição
- Interface simples e eficaz

## 🎨 Personalização

### Cores (CSS Variables)
```css
--primary-color: #6366f1    /* Azul principal */
--secondary-color: #10b981  /* Verde secundário */
--accent-color: #f59e0b     /* Amarelo de destaque */
```

### Produtos
Os produtos são definidos no arquivo `script.js` no array `products`. Cada produto possui:
- ID único
- Título e descrição
- Preço atual e original
- Categoria
- Ícone/emoji
- Avaliação e número de reviews
- Badge (opcional)

## 🚀 Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. O site está pronto para uso imediato
3. Para personalizar produtos, edite o array no `script.js`
4. Para alterar cores e estilos, modifique o `styles.css`

## 📊 Performance

- Carregamento rápido
- Imagens otimizadas (usando emojis como placeholder)
- CSS e JS minificados na produção
- Lazy loading implementado
- Animações suaves com CSS

## 🔧 Customização

### Adicionar Novos Produtos
```javascript
{
    id: 17,
    title: "Nome do Produto",
    description: "Descrição detalhada",
    price: 99.99,
    originalPrice: 129.99,
    category: "electronics", // ou "home", "fashion", "sports"
    image: "🎮", // emoji ou URL da imagem
    rating: 4.5,
    reviews: 123,
    badge: "Novo" // opcional
}
```

### Alterar Cores
Modifique as variáveis CSS no início do arquivo `styles.css`:
```css
:root {
    --primary-color: #sua-cor-primaria;
    --secondary-color: #sua-cor-secundaria;
    /* etc... */
}
```

## 📱 Compatibilidade

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Opera 47+

## 🎯 SEO Otimizado

- Meta tags apropriadas
- Estrutura semântica HTML5
- Alt texts para imagens
- URLs amigáveis
- Schema markup pronto para implementar

## 📞 Suporte

Para dúvidas ou personalizações, entre em contato através do formulário do site ou pelos dados de contato fornecidos.

---

**DropshipPro** - Sua solução completa para dropshipping online! 🛍️
