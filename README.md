# Gabriel Mota · Desenvolvedor de Sites

Site pessoal e portfólio de **Gabriel Mota**, desenvolvedor de sites com mais de 6 anos de experiência e 47+ projetos entregues.

🔗 **[gabrielmota.dev](https://www.gabrielmota.dev)**

## O que tem no site

- **Serviços**: sites institucionais, páginas de vendas e lojas virtuais / sistemas web. Cada card abre o WhatsApp com a mensagem do serviço já escrita.
- **Portfólio**: 12 sites no ar, com filtro por categoria, galeria horizontal guiada pelo scroll (desktop) e visualização ampliada de cada tela.
- **Sobre, método e processo**: como o trabalho acontece, do briefing ao site publicado.
- **Contato**: formulário que monta a mensagem e abre o WhatsApp pronto para enviar, sem backend.

## Tecnologias

- HTML, CSS e JavaScript puros, sem build e sem framework
- [GSAP](https://gsap.com/) + ScrollTrigger para as animações de scroll
- [Lenis](https://lenis.darkroom.engineering/) para o scroll suave
- Fontes Satoshi e Erode (Fontshare) e Martian Mono (Google Fonts)
- Imagens em WebP

O site funciona inteiro mesmo sem as animações: se o GSAP não carregar ou o visitante preferir menos movimento (`prefers-reduced-motion`), todo o conteúdo continua visível e navegável.

## Estrutura

```
index.html          página única
assets/css/gm.css   estilos
assets/js/gm.js     comportamento e animações
assets/images/      fotos e capturas dos sites do portfólio
```

## Rodando localmente

Não precisa instalar nada. Abra o `index.html` no navegador ou sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Configuração

O número que recebe as mensagens do formulário fica no início do `assets/js/gm.js`:

```js
var WHATSAPP_NUMBER = "5511966456376";
```

Os links diretos de WhatsApp dos botões ficam no `index.html`.

## Contato

- Instagram: [@gabrielpmota_of](https://www.instagram.com/gabrielpmota_of/)
- LinkedIn: [Gabriel Mota](https://www.linkedin.com/in/gabriel-mota-5a0a80353/)
- GitHub: [@gpm0x](https://github.com/gpm0x)

---

© Gabriel Mota · Todos os direitos reservados.
