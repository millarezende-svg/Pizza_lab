<div align="center">

# 🍕 PIZZA LAB

### Pizzaria artesanal · Ubatuba, SP

*Fermentação lenta, massa viva e alma italiana.*

[![Site no ar](https://img.shields.io/badge/site-no%20ar-D14B36?style=for-the-badge)](https://millarezende-svg.github.io/Pizza_lab/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/millarezende-svg/Pizza_lab/deploy.yml?style=for-the-badge&label=deploy&color=D8A95B)](https://github.com/millarezende-svg/Pizza_lab/actions)
![Vite](https://img.shields.io/badge/Vite-8-1A110C?style=for-the-badge&logo=vite&logoColor=D8A95B)

<br>

<a href="https://millarezende-svg.github.io/Pizza_lab/">
  <img src="docs/preview.jpg" alt="Página inicial da PIZZA LAB: carrossel de pizzas sobre uma plataforma giratória de madeira" width="100%">
</a>

**[→ Ver o site ao vivo](https://millarezende-svg.github.io/Pizza_lab/)**

</div>

---

## Sobre

Site institucional e cardápio interativo da **PIZZA LAB**, uma pizzaria artesanal no litoral norte de São Paulo. A página abre com uma **plataforma giratória de madeira** que apresenta as seis pizzas da casa, cercadas de ingredientes sobre a mesa. Em seguida, uma narrativa editorial conta a história, o cardápio, os ingredientes e a experiência da casa.

## O que tem no site

| | Seção | O que mostra |
|---|---|---|
| 🍕 | **Carrossel** | Plataforma giratória com as 6 pizzas, ingredientes flutuando e navegação pelos botões ou pelas setas do teclado |
| 📖 | **01 · Nossa História** | A fermentação de dois dias e o forno em alta temperatura |
| 📋 | **02 · Cardápio** | Cards com preço e pedido personalizado (tamanho, adicionais, observações) |
| 🌿 | **03 · Ingredientes** | Cartões que se empilham ao rolar a página |
| 🍷 | **04 · A Experiência** | Ambiente da casa e formulário de reserva de mesa |
| 📍 | **05 · Localização** | Mapa interativo de Ubatuba, horários e contato |

Os pedidos e as reservas são enviados direto pelo **WhatsApp**, com a mensagem já preenchida.

## Cardápio

| Pizza | | Preço |
|---|---|---:|
| **Margherita** | *Clássica da casa* | R$ 49,00 |
| **Calabresa** | *Feita para os apaixonados* | R$ 52,00 |
| **Quatro Queijos** | *Nossa criação exclusiva* | R$ 59,00 |
| **A dos Feli** | *Especialidade da casa* | R$ 64,00 |
| **Burrata & Pesto** | *Uma combinação especial* | R$ 69,00 |
| **Doce Final** | *Mais uma fatia?* | R$ 54,00 |

## Identidade visual

<table>
<tr>
<td align="center"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-150E0A?style=flat-square" alt=""><br><code>#150E0A</code><br><sub>Fundo</sub></td>
<td align="center"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-D14B36?style=flat-square" alt=""><br><code>#D14B36</code><br><sub>Destaque</sub></td>
<td align="center"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-D8A95B?style=flat-square" alt=""><br><code>#D8A95B</code><br><sub>Dourado</sub></td>
<td align="center"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-F7EFE5?style=flat-square" alt=""><br><code>#F7EFE5</code><br><sub>Texto</sub></td>
</tr>
</table>

**Tipografia:** [Fraunces](https://fonts.google.com/specimen/Fraunces) nos títulos e [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) no texto.

## Rodando no seu computador

Pré-requisito: [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install        # instala as dependências
npm run dev        # abre em http://localhost:3000 com recarga automática
npm run build      # gera o site final na pasta dist/
npm run preview    # mostra o site final em http://localhost:4173
```

Para o mapa funcionar, crie um arquivo `.env.local` com a chave do Google Maps:

```env
VITE_GOOGLE_MAPS_API_KEY="sua-chave-aqui"
```

## Configurando os dados da pizzaria

Endereço, WhatsApp, Instagram e horários ficam em um só lugar, no `index.html`, dentro de `window.__PIZZA_LAB_CONFIG__`:

```js
window.__PIZZA_LAB_CONFIG__ = {
  address: "Endereço em definição — Ubatuba, SP",
  whatsappNumber: "",            // só dígitos, com DDI e DDD: "5512999999999"
  instagramHandle: "@pizzalab.artesanal",
  openingHours: [ /* ... */ ],
};
```

## Publicação

Cada envio para a branch `main` dispara o workflow [`deploy.yml`](.github/workflows/deploy.yml), que faz o build e publica no **GitHub Pages** em 1 a 2 minutos.

A chave do mapa vem do secret `VITE_GOOGLE_MAPS_API_KEY`, configurado no repositório em *Settings → Secrets and variables → Actions*.

## Estrutura

```
├── index.html              # a página inteira: estrutura, estilos e animações
├── src/
│   ├── maps.ts             # mapa interativo de Ubatuba (Google Maps)
│   └── assets/images/      # pizzas, ingredientes e fundos
├── public/assets/          # fotos do ambiente
├── docs/preview.jpg        # imagem deste README
└── .github/workflows/      # deploy automático no GitHub Pages
```

---

<div align="center">
<sub>Feito com 🔥 forno a lenha e <a href="https://vite.dev">Vite</a> · Criado no Google AI Studio</sub>
</div>
