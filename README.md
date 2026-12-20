<div align="center">

<img src="assets/readme-logo.png" alt="Logo LR®" width="130">

# 💼 Portfólio — Luis Renato®

**Software · produto · design.**

Construo software que resolve problema de gente de verdade: entendo o problema, faço um piloto pequeno, testo com quem usa — e só amplio o que funcionou.

[![Site no ar](https://img.shields.io/badge/Site_no_ar-luisrenaato.github.io%2FPortifolio-38bdf8?style=for-the-badge)](https://luisrenaato.github.io/Portifolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Luis_Renato-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/luis-renato-silva-fernandes-188299427)
[![Instagram](https://img.shields.io/badge/Instagram-%40luisrenaatodev-E4405F?style=for-the-badge&logo=instagram)](https://www.instagram.com/luisrenaatodev/)

</div>

<img src="assets/readme-hero.png" alt="Página inicial do portfólio" width="100%">

## 👋 Sobre

Sou o Luis Renato, de Goiânia. Estudo Engenharia de Software na Unifan e trabalho com software na GSOF/DTIN da Câmara de Goiânia. Meu diferencial é ligar código, design e pessoas: diagnóstico antes de sair codando, identidade visual desenhada à mão e projeto pensado para quem vai usar.

- **nov/2026** — 1º lugar no NASA Space Apps Goiânia, Global Nominee, competindo na etapa global
- **out/2026 →** — estágio em software na Câmara de Goiânia (GSOF/DTIN); antes, Jovem Aprendiz fev–set/2026
- **2026 · 2º período** — Engenharia de Software, Unifan · Goiânia

## 🖼️ O site

Portfólio visual em azul, nível Behance: hero editorial gigante, trabalhos selecionados em lista numerada e, ao clicar em cada projeto, a foto real dele com a identidade visual do próprio projeto. No contato, minha foto revela a pixel art dentro do círculo do mouse ou do dedo. Flexível de verdade — celular, tablet e computador — com transições cinematográficas.

<p align="center">
  <img src="assets/readme-mobile.png" alt="Portfólio no celular" width="300">
  <img src="assets/readme-projeto.png" alt="Projeto aberto com foto real e identidade visual" width="520">
</p>

## 🚀 Trabalhos selecionados

- **Rookie Rocket** — jogo de missões espaciais: monte um satélite (câmera, painel solar, antena, órbita e foguete) dentro do orçamento para monitorar queimadas no Cerrado. 1º lugar no NASA Space Apps Goiânia; agora competindo na etapa global.
- **Grão a Grão** — doação de alimentos com transparência: entrega registrada, contribuição validada, pontuação em Grão Verde e certificado Amigo da ONG, para creches, acolhimento e lares de idosos. Identidade e Dona Papuda desenhadas à mão.
- **Synth — Libras** — reconhecimento do alfabeto em Libras pela câmera: 21 pontos da mão, letras pela pose e pelo movimento, letra falada em voz alta e calibração pessoal.
- **BoviTech** — painel de inteligência do rebanho: formulário, planilha e painel com rebanho, alimentação, saúde, ambiente e estatística. Marca desenhada à mão.
- **Covil Dev** — plataforma de estudos de programação com 151 tópicos em ordem, exercícios com gabarito, flashcards, desafios com testes e o Caco recomendando o próximo passo.

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

Site estático, sem build: HTML, CSS e JavaScript puros, hospedado no GitHub Pages.

## ▶️ Como rodar

Abra o `index.html` no navegador ou use o Live Server do VS Code. Para servir localmente:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## 🧭 Como ler em 1 minuto

1. **Hero** — quem é o Luis e o que ele constrói, sem rodeio.
2. **Trabalhos** — clique num projeto: abre a foto real dele, com a identidade do próprio projeto, a stack e os links.
3. **Sobre e pontos fortes** — trajetória e o que ele entrega: código, produto e design juntos.
4. **Contato** — passe o mouse ou o dedo sobre a foto para revelar a pixel art no círculo; e-mail e redes logo abaixo.

## 🗂️ Estrutura do repositório

| Caminho | O que é |
|---|---|
| `index.html` | Página única: hero, trabalhos, sobre, pontos fortes e contato |
| `style.css` | Identidade azul, layout flexível e transições |
| `script.js` | Dados dos projetos, diálogo de cada trabalho e o efeito da foto |
| `assets/` | Fotos reais dos projetos, ícones desenhados e imagens deste README |

## ♿ Acessibilidade e flexibilidade

- Navegação com `aria-label`, elementos decorativos marcados com `aria-hidden` e textos alternativos nas fotos.
- `prefers-reduced-motion` respeitado: marquee, hero e revelações param para quem prefere menos movimento.
- Layout pensado para celular, tablet e computador, sem depender de build nem de framework.

## 📌 Limites honestos

Site estático de apresentação: os projetos vivem nos repositórios e sites próprios, linkados a partir daqui. As fotos são dos projetos reais, não mockups.

## ❓ Perguntas frequentes

- **Precisa instalar alguma coisa?** Não: é HTML, CSS e JavaScript puros, sem build nem framework. Abrir o `index.html` já funciona; o Live Server ou `python3 -m http.server` são só conveniência.
- **Os projetos abrem aqui dentro?** Não: clicar num trabalho abre a foto real, a stack e os links; o projeto em si vive no repositório e no site próprios, linkados a partir daqui.
- **Funciona no celular?** Sim: o layout é flexível para celular, tablet e computador, e o efeito da foto responde ao dedo, não só ao mouse.
- **E quem prefere menos movimento?** `prefers-reduced-motion` é respeitado: marquee, hero e revelações param, e a rolagem suave desliga.
- **As fotos são mockups?** Não: são fotos dos projetos reais, com a identidade de cada um.
- **Como fecho um projeto aberto?** Pelo botão "Fechar ✕", clicando fora do painel ou com a tecla Esc — o painel é um `<dialog>` nativo aberto com `showModal()`.
- **Dá para navegar só pelo teclado?** Sim: links e botões mostram contorno visível ao receber foco (`:focus-visible`), e as seções têm navegação rotulada.
- **O site coleta dados de quem visita?** Não há coleta no código próprio: sem analytics, sem `fetch` e sem `localStorage` — é só apresentação, e o contato acontece pelos links de e-mail e redes.
- **Precisa de internet para abrir?** O site em si, não: abrir o `index.html` local já funciona. Só as fontes (Archivo, Inter e IBM Plex Mono, via Google Fonts) vêm da rede — sem internet, o navegador usa as fontes de reserva declaradas no CSS (`sans-serif`, `system-ui` e `monospace`) e o conteúdo continua legível.
- **Dá para mandar alguém direto para uma seção?** Sim: cada seção tem âncora própria — `#inicio`, `#sobre`, `#trabalhos`, `#pontos` e `#contato` — então o link com a âncora abre o site já na parte certa, e o `scroll-margin-top: 84px` das seções impede o topo fixo de esconder o título.
- **As revelações ao rolar travam em navegador antigo?** Não: elas usam `IntersectionObserver` (dispara com 12% do bloco visível) e, sem esse suporte, o conteúdo já aparece direto, sem depender da animação.
- **O efeito da foto atrapalha rolar a página no celular?** Não: a foto usa eventos de ponteiro (`pointermove`/`pointerdown`) com `touch-action: pan-y`, então o dedo revela a pixel art e a rolagem vertical continua livre.

- **O leitor de tela lê o grão e a faixa rolante?** Não: os dois são decorativos e marcados com `aria-hidden="true"`, então o leitor de tela vai direto ao conteúdo. A foto e a pixel art têm texto alternativo próprio, e a figura avisa que passar o mouse ou o dedo revela a pixel art só no círculo.

- **Ao abrir outro projeto, ele começa do topo?** Sim: o diálogo zera a rolagem ao abrir (`dlg.scrollTop=0` em `script.js`), então cada trabalho abre pelo começo, e o fundo atrás do painel escurece (`dialog::backdrop` com preto a 78% em `style.css`) para destacar a foto e os links.

- **Os links externos abrem em outra guia com segurança?** Sim: LinkedIn e Instagram usam `target="_blank"` com `rel="noopener noreferrer"` no `index.html`, então abrem em guia nova sem dar à página de destino acesso à guia do portfólio; o e-mail é `mailto:` e abre o aplicativo de e-mail de quem visita.

- **Como a aba e a busca identificam o site?** A página é `pt-BR`, com título "Luis Renato® — Portfólio" e `meta description` própria (nome completo, Goiânia, desenvolvimento/produto/design, 1º lugar no NASA Space Apps Goiânia e software na Câmara). Ainda não há `theme-color`, Open Graph nem favicon declarado, então a prévia ao compartilhar usa título e descrição, sem imagem nem cor de barra.

- **O relógio no topo é a hora de Goiânia?** Não: ele mostra a hora local de quem visita (`new Date()` em `script.js`, atualizado a cada 30 segundos ao lado de "Goiânia, BR"). No celular esse bloco some (`.hide` em telas até 700px em `style.css`) para o menu caber sem apertar.

## 📬 Contato

- E-mail: [luisrenaatodev@gmail.com](mailto:luisrenaatodev@gmail.com)
- LinkedIn: [Luis Renato Silva Fernandes](https://linkedin.com/in/luis-renato-silva-fernandes-188299427)
- Instagram: [@luisrenaatodev](https://www.instagram.com/luisrenaatodev/)

<div align="center">

Feito por **Luis Renato®** — Goiânia, BR

</div>
