# LP Gongran Marmoraria (QH4 Growth)

Landing page da **Gongran Marmoraria**, São Sebastião/DF. Pronta para subir na Vercel (pasta estática, sem build).

## Contexto do cliente

- **Nome usado na LP:** Gongran Marmoraria (o nome da logo). O cliente está saindo do nome "Casa Bela" porque existe outra "Casabela" com muito marketing.
- **CNPJ:** 36.508.777/0001-09
- **Contato:** Lindenberg Campelo Gomes, WhatsApp (61) 99622-7632
- **Instagram (do briefing):** @gongran_marmoraria
- **Produto QH4:** Projeto Stones (LP, GMN prata, Google Ads, 8 posts). Contrato de 03/12/2026 a 03/02/2027.
- **Destaques pedidos no briefing:** lavatórios, bancadas e ilhas (o que mais vende). Também: pisos, nichos e revestimentos.
- **Diferencial dito pelo cliente:** acabamento superior na região e busca de preço com fornecedores para dar melhor condição ao cliente.
- **Tema que não pode faltar:** materiais de alto padrão. Assunto pedido: diferença entre materiais, quais mancham e quais não.
- **Atendimento:** segunda a sexta, 8h às 17h.

## Identidade visual aplicada (v2, refeita no nível da Granittos e da Marmoraria Real)

| Token | Hex | Uso |
|---|---|---|
| Carvão | `#1F1D1A` | hero, seção de pedras, atendimento e rodapé |
| Grafite | `#2B2825` | painel do explorador de pedras |
| Ouro | `#C6A253` | botões, abas ativas, detalhes |
| Ouro claro | `#E2C57F` | "PERTO DE VOCÊ" no hero e hovers |
| Creme | `#FAF8F3` | seções claras principais |
| Areia | `#EFEBE4` | seções claras alternadas |

- **Fundo mesclado** (pedido no briefing): hero e seções escuras alternando com creme e areia.
- **Tipografia:** Poppins 600/700 (títulos) + Inter (corpo). O cliente pediu letras grossas e bem definidas e reclamou de excesso de fontes: só duas famílias.
- **Logo:** recortada do cartão enviado, com fundo removido (`logo-gongran.png` e `logo-gongran-sm.png`). Só funciona sobre fundo escuro, por isso o topo fica escuro.

## Estrutura da página

1. Hero em tela cheia com foto, headline em caixa alta "MARMORARIA DE ALTO PADRÃO PERTO DE VOCÊ", provas e selos (25 anos de família, 9 anos em São Sebastião, acabamento fino)
2. Sobre: história de família com nome novo + foto larga + 3 diferenciais do briefing
3. Conheça a pedra antes de escolher: explorador com abas (granitos, mármores, quartzitos, industrializados), onde vai bem e se mancha. Atende o tema "materiais de alto padrão" e "o que mancha e o que não mancha"
4. O que fabricamos: cards de bancadas, ilhas e lavatórios (os destaques do briefing) + lista de pisos, nichos, revestimentos e projeto completo
5. Guia "Qual pedra combina com o seu projeto?": 3 perguntas que geram uma sugestão e levam a mensagem pronta para o WhatsApp
6. Processo em 4 passos
7. Atendimento em São Sebastião e região (sem endereço, ver pendências)
8. FAQ
9. Formulário com fase da obra em chips

**Animação:** o cliente disse que não gosta de animação, mas o padrão QH4 pede movimento. Ficou contido: entrada do hero com zoom lento na foto, revelação suave no scroll, troca suave no explorador de pedras e hovers. Respeita `prefers-reduced-motion`.

## Imagens

O cliente não tem fotos. Todas são **imagens de banco do Unsplash** (licença livre para uso comercial), convertidas para WebP. Originais em `3. Imagens/banco` na pasta do cliente. Trocar por fotos reais das obras assim que houver (ele perdeu o banheiro em verde Guatemala sem foto, vale pedir para fotografar as próximas).

## O que já está configurado

- Headline com "Marmoraria" + "perto de você"
- Formulário sem Apps Script: monta a mensagem completa com todos os campos (nome, WhatsApp, cidade, peça, fase da obra, detalhes), vai para `obrigado.html` e abre o WhatsApp com o texto pronto
- Botão de envio nasce desabilitado e só libera com os campos obrigatórios válidos (máscara de telefone)
- Links "Orçar ..." já preenchem o produto no formulário
- Botão flutuante de WhatsApp no canto direito
- Eventos `dataLayer`: `form_submit_lead`, `whatsapp_click`, `lead_obrigado`, `pedra_view`, `guia_concluido`
- SEO: title e description com cidade e nicho, canonical, Open Graph, Twitter Card, JSON-LD `HomeAndConstructionBusiness` + `FAQPage`, width/height nas imagens, preload do hero
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `vercel.json` (cache e headers), `404.html` personalizada
- Rodapé com "Desenvolvido pro QH4 Growth" linkando @qh4growth

## Trocar antes de subir

1. **Domínio:** trocar `https://gongranmarmoraria.com.br/` (placeholder) em `index.html`, `robots.txt` e `sitemap.xml` pelo domínio real.
2. **GTM:** trocar `GTM-XXXXXXX` em `index.html` e `obrigado.html`. Enquanto estiver com o X, o script não carrega.
3. Conferir se o Instagram @gongran_marmoraria está no ar (o onboarding diz que o perfil antigo caiu).

## Pendências de briefing (confirmar com o cliente)

- **Tempo de mercado:** o onboarding fala em cerca de 15 anos no mesmo número; o briefing diz 9 anos em São Sebastião e 25 anos de história da família com outro nome. A LP usa o que está no briefing (25 anos de família, 9 anos na cidade). Ajustar se ele preferir outro número.
- **Área atendida:** a LP diz São Sebastião/DF e pede para confirmar o endereço pelo WhatsApp. Os termos de busca dele incluem "marmoraria Brasília DF"; confirmar se atende o DF inteiro.
- **Endereço:** não publiquei endereço. O que veio no briefing é cadastro pessoal para o domínio. Pedir o endereço da loja para a LP e o GMN.
- **Preço:** o briefing traz Verde Ubatuba a R$290/m². Ficou fora da LP de propósito (preço muda e puxa para o público de menor ticket). Incluir só se o cliente pedir.
- **Instalação:** o briefing fala de medição e produção; a LP não promete instalação. Confirmar.
- Sem depoimentos nem avaliações no GMN: não há seção de depoimentos. Entrar quando o GMN tiver avaliações.
- O explorador de pedras e o guia trazem informação geral do setor, sem prometer materiais específicos em estoque. Quando houver fotos reais, trocar as imagens de cada família.

## Estrutura

```
lp-gongran/
├── index.html
├── obrigado.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── vercel.json
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/ (fotos .webp, logo, ícones, og-gongran.jpg)
```

## Stack e comportamento

HTML, CSS e JS puros, sem dependências. Fontes do Google Fonts. Deploy: arrastar a pasta na Vercel ou `vercel --prod` dentro dela.

## Checklist de entrega

- [x] SEO (title, description, canonical, JSON-LD, FAQ schema)
- [x] Open Graph e Twitter Card
- [x] sitemap.xml
- [x] robots.txt
- [x] vercel.json
- [x] Página de obrigado
- [x] Página 404 personalizada
- [x] WhatsApp flutuante
- [x] Formulário validado (testado: botão bloqueia e libera, mensagem completa chega no link do WhatsApp)
- [x] Responsivo (testado em 1440px e 390px), sem erros no console
- [ ] Domínio e GTM reais
