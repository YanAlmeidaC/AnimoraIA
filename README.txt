ANIMORA.IA | PAGINA DE VENDAS | GUIA DE PUBLICACAO

1. Cadastre o ebook na Kiwify (https://kiwify.com.br/) ou plataforma equivalente.
   Produto digital de pagamento unico; preco sugerido: R$ 14,90.
   Configure entrega automatica do arquivo PDF na area de membros / entrega digital da plataforma.
2. Copie o link real do checkout, na aba de links do produto.
3. Abra config.js e substitua checkoutUrl: "" pelo endereco HTTPS de pagamento.
4. Se tiver e-mail de suporte e Instagram, ajuste os dados no HTML e config.js.
5. Publique os arquivos desta pasta em uma hospedagem estatica (Vercel, Netlify ou GitHub Pages).
6. TESTE ANTES DE DIVULGAR: dispositivo movel, botao de compra, pagamento (se permitido pelo checkout), recebimento do email e acesso ao arquivo.

ATENCAO:
- Esta pagina NAO processa pagamentos; apenas encaminha ao checkout real depois de configurado.
- Enquanto checkoutUrl estiver vazio, o botao abre um aviso e nao recebe pagamento.
- O ebook completo NAO esta na pasta publica. Nao o adicione ao site, pois seria baixavel por qualquer pessoa.
- As imagens de previsualizacao sao paginas SELECIONADAS do proprio PDF.
- A entrega ao comprador deve ser feita somente pelo sistema de vendas.
- Confira regras de reembolso, privacidade, informacoes do vendedor, direitos das imagens e licencas de ferramentas antes de publicar comercialmente.

Arquivos: index.html (pagina), styles.css (visual), script.js (interacoes), config.js (checkout), assets/ (imagem da marca e 5 previews).
