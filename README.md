# Vitor Costadela — Portfólio

Portfólio pessoal de Vitor Costadela, desenvolvedor Full Stack.

**Site:** https://vitorcostadela.com

## Sobre o projeto

Site de uma página, inspirado na linguagem visual da Apple: muito espaço em branco, tipografia grande e movimento discreto ligado à rolagem.

- Nome que se revela sob o cursor, como uma lanterna
- Animações que acompanham a rolagem (texto que se acende, degradê, notebooks que crescem)
- Tema claro e escuro
- Português e inglês, com detecção automática pelo idioma do navegador
- Detalhes de cada projeto numa folha que sobe da base, com arrastar para fechar
- Responsivo, acessível por teclado e respeita a opção de reduzir movimento do sistema

## Tecnologias

HTML · CSS · JavaScript, sem frameworks e sem etapa de build.

## Estrutura

```
index.html    conteúdo da página
styles.css    estilos, temas e animações
script.js     dados dos projetos, tema, idioma, menu, luz no nome e detalhes
img/          prints dos projetos, logo, favicon e imagem de compartilhamento
```

## Rodar localmente

Abra a pasta no VS Code e use a extensão **Live Server**, ou rode:

```bash
python3 -m http.server 8000
```

e acesse http://localhost:8000.
