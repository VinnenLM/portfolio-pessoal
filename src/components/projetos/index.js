import React, { useState } from "react";
import Projeto from "./projeto";
import "./style.css";

const img = (arquivo) => `${process.env.PUBLIC_URL}/projetos/${arquivo}`;

const FILTROS = [
  ["todos", "Todos"],
  ["app", "Aplicações"],
  ["jogo", "Jogos"],
  ["ferramenta", "Ferramentas"],
  ["curso", "Cursos e sites"],
];

/*
  Cada projeto tem as cores do próprio site (tema):
    c1 = cor principal (borda, botão, ícone)
    c2 = segunda cor do degradê da capa
    on = cor do texto sobre o botão
    logoBg = fundo atrás da logo
  Para usar uma logo, coloque o arquivo em public/projetos e informe em "logo".
  Sem logo, o card usa o ícone Font Awesome de "icone".
  Com "download: true", o botão vira "Baixar" e baixa o arquivo do link (ex.: APK em public/downloads).
  "extra" adiciona um segundo botão: { texto, icone, link, download }.
*/
const projetos = [
  {
    titulo: "Blockify",
    categoria: "jogo",
    descricao:
      "Jogo de encaixar blocos para Android, feito em Kotlin sem bibliotecas externas, com versão online que roda até no iPhone: 1000 fases, modo infinito e difícil, bônus, blocos especiais, loja de skins com efeitos de quebra, tutorial e música própria.",
    link: `${process.env.PUBLIC_URL}/blockify/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Blockify.apk`,
      download: true,
    },
    logo: img("blockify.svg"),
    tags: ["Kotlin", "Android", "JavaScript", "Canvas"],
    tema: { c1: "#ffd23f", c2: "#2d2a78", on: "#1b1f4b", logoBg: "#1b1f4b" },
  },
  {
    titulo: "Deadfront",
    categoria: "jogo",
    descricao:
      "Jogo de defesa contra zumbis com visão de cima, feito em JavaScript puro (Canvas) e empacotado para Android com Capacitor. 4 mapas grandes (mansão, aeroporto, quartel e hospital) mais uma missão de fuga pelo aeroporto, 4 classes com habilidades, modo infinito, chefes, barricadas, torres, loot, armadilhas, loja, melhorias, skins e tutorial.",
    link: `${process.env.PUBLIC_URL}/deadfront/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Deadfront.apk`,
      download: true,
    },
    logo: img("deadfront.svg"),
    tags: ["JavaScript", "Canvas", "Capacitor", "Android"],
    tema: { c1: "#d4141c", c2: "#1a0809", on: "#ffffff", logoBg: "#0b0d0b" },
  },
  {
    titulo: "Popmancer",
    categoria: "jogo",
    descricao:
      "Jogo estilo Super Pang em que um mago estoura slimes bravos com magias, feito em JavaScript puro (Canvas) e empacotado para Android com Capacitor. 33 fases em 11 mapas, chefes, escadas, plataformas, pulo, power-ups e ataques que atingem a tela toda, visitantes mágicos, slimes explosivos e cuspidores, 21 magos com poderes próprios, cores de magia, dois estilos visuais, tutorial e música gerada por código.",
    link: `${process.env.PUBLIC_URL}/popmancer/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Popmancer.apk`,
      download: true,
    },
    logo: img("popmancer.svg"),
    tags: ["JavaScript", "Canvas", "Capacitor", "Android"],
    tema: { c1: "#7dff7d", c2: "#1a1040", on: "#0b3d12", logoBg: "#1a1040" },
  },
  {
    titulo: "Fortmancer",
    categoria: "jogo",
    descricao:
      "Jogo de defesa de castelo em pixel art em que um mago protege o castelo mágico de ondas de monstros, feito em JavaScript puro (Canvas) e empacotado para Android com Capacitor. Campanha com 5 mapas, modo infinito com cartas de habilidade, boss rush com 8 chefes, habilidades, armadilhas, melhorias do castelo, loja de skins de magos, castelos e pets, e música gerada por código.",
    link: `${process.env.PUBLIC_URL}/fortmancer/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Fortmancer.apk`,
      download: true,
    },
    logo: img("fortmancer.png"),
    tags: ["JavaScript", "Canvas", "Capacitor", "Android"],
    tema: { c1: "#c58bff", c2: "#1a1040", on: "#1a1040", logoBg: "#1a1040" },
  },
  {
    titulo: "Scrapvolution",
    categoria: "jogo",
    descricao:
      "Jogo de sobrevivência contra hordas (estilo survivor) em que um robô do bem enfrenta robôs corrompidos, feito em TypeScript com Canvas e empacotado para Android com Capacitor. Toda a pixel art é gerada por código: 6 heróis, 8 inimigos e 6 chefes animados. 6 mapas com chefe, 8 armas com 6 níveis, baús, elites e hordas, sucata para comprar robôs e melhorias na oficina, inventário com itens por raridade, analógico de toque, mira automática e sons gerados por código.",
    link: `${process.env.PUBLIC_URL}/scrapvolution/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Scrapvolution.apk`,
      download: true,
    },
    logo: img("scrapvolution.png"),
    tags: ["TypeScript", "Canvas", "Capacitor", "Android"],
    tema: { c1: "#f2b233", c2: "#3a1a10", on: "#1a1210", logoBg: "#1a1210" },
  },
  {
    titulo: "Pawchemy",
    categoria: "jogo",
    descricao:
      "Puzzle de juntar cores com ração numa taverna medieval: despeje a ração entre os potes de vidro até cada um ter uma cor só. O pug bruxo joga os potes prontos no caldeirão e, ao fim da fase, vende ração para um cliente; quanto menos jogadas, mais moedas. Bônus de voltar jogada, dica e frasco extra, lojinha de melhorias e fases sempre com solução. Feito em JavaScript puro com Canvas.",
    link: `${process.env.PUBLIC_URL}/pawchemy/`,
    jogar: true,
    logo: img("pawchemy.png"),
    tags: ["JavaScript", "Canvas", "Puzzle", "Web"],
    tema: { c1: "#b46bff", c2: "#2a1240", on: "#1a0b2a", logoBg: "#2a1240" },
  },
  {
    titulo: "Pugzzle",
    categoria: "jogo",
    descricao:
      "Puzzle de lógica com pugs, inspirado em jogos do estilo Queens: um pug por cor, por linha e por coluna, e eles não podem se tocar. Tabuleiros de 6×6 a 10×10 com solução única, X automático a cada acerto, vidas, bônus (vida extra, pug direto e dicas que explicam a regra), loja de skins comprada com pontos, música calma e voz de incentivo. Feito em JavaScript puro, com save no aparelho.",
    link: `${process.env.PUBLIC_URL}/pugzzle/`,
    jogar: true,
    extra: {
      texto: "Baixar APK",
      icone: "fa-solid fa-download",
      link: `${process.env.PUBLIC_URL}/downloads/Pugzzle.apk`,
      download: true,
    },
    logo: img("pugzzle.svg"),
    tags: ["JavaScript", "Web Audio", "Capacitor", "Android"],
    tema: { c1: "#f2994a", c2: "#5b3a29", on: "#3b1f10", logoBg: "#f2994a" },
  },
  {
    titulo: "Enzimando",
    categoria: "app",
    descricao:
      "Blog sobre cerveja e pesquisa na área cervejeira, criado com NestJS, React e PostgreSQL. Hospedado no Render, com banco no Neon, imagens no Cloudinary e envio de e-mails via Brevo.",
    link: "https://enzimando.onrender.com",
    logo: img("enzimando.svg"),
    redondo: true,
    tags: ["NestJS", "React", "PostgreSQL", "Render"],
    tema: { c1: "#f2c500", c2: "#0d0d0d", on: "#0d0d0d", logoBg: "#0d0d0d" },
  },
  {
    titulo: "Blog Cabelos Coloridos",
    categoria: "app",
    descricao:
      "Blog para a página Cabelos Coloridos, criado com NestJS, React e PostgreSQL. Hospedado no Render, com banco no Neon, imagens no Cloudinary e envio de e-mails via Brevo.",
    link: "https://blog-cabelos-coloridos.onrender.com/",
    logo: img("cabelos-coloridos.svg"),
    redondo: true,
    tags: ["NestJS", "React", "PostgreSQL", "Render"],
    tema: { c1: "#b248ce", c2: "#ff7f89", on: "#ffffff", logoBg: "#8cccb4" },
  },
  {
    titulo: "SpawnWatch",
    categoria: "app",
    descricao:
      "Aplicação web para monitorar spawns de Pokémon GO com notificações no celular, criada utilizando React com TypeScript e Cloudflare Workers.",
    link: "https://spawnwatch.vinicius-mendoncaa.workers.dev",
    logo: img("spawnwatch.svg"),
    redondo: true,
    tags: ["React", "TypeScript", "Cloudflare Workers"],
    tema: { c1: "#ffcb05", c2: "#2f6eb5", on: "#09111f", logoBg: "#09111f" },
  },
  {
    titulo: "Mock-data",
    categoria: "ferramenta",
    descricao:
      "Gerador de dados fictícios brasileiros para testes: CPF, CNPJ, RG, Inscrição Estadual, telefone, endereço, conta bancária, cartão de crédito e mais, com validador. Roda 100% no navegador.",
    link: "https://vinnenlm.github.io/mock-data/",
    logo: img("mock-data.svg"),
    tags: ["JavaScript", "Sem back-end"],
    tema: { c1: "#5b8cff", c2: "#0f1115", on: "#ffffff", logoBg: "#0f1115" },
  },
  {
    titulo: "jsonfmt",
    categoria: "ferramenta",
    descricao:
      "Formatador, minificador e validador de JSON, com indicação de linha e coluna do erro, indentação configurável e ordenação de chaves. Roda 100% no navegador, feito com HTML, CSS e JavaScript.",
    link: "https://vinnenlm.github.io/jsonfmt/",
    logo: img("jsonfmt.svg"),
    tags: ["JavaScript", "Sem back-end"],
    tema: { c1: "#5b8cff", c2: "#0f1115", on: "#ffffff", logoBg: "#0f1115" },
  },
  {
    titulo: "b64codec",
    categoria: "ferramenta",
    descricao:
      "Ferramenta para codificar e decodificar Base64, de texto (com suporte a UTF-8) e de imagens, com pré-visualização e download. Roda 100% no navegador, feita com HTML, CSS e JavaScript.",
    link: "https://vinnenlm.github.io/b64codec/",
    logo: img("b64codec.svg"),
    tags: ["JavaScript", "Sem back-end"],
    tema: { c1: "#5b8cff", c2: "#0f1115", on: "#ffffff", logoBg: "#0f1115" },
  },
  {
    titulo: "Compressor de Imagens",
    categoria: "ferramenta",
    descricao:
      "Aplicação web para compressão de imagens, permitindo reduzir o tamanho de arquivos sem perder qualidade.",
    link: "https://compressor-imagens.netlify.app/",
    logo: img("compressor.svg"),
    tags: ["HTML", "CSS", "JavaScript"],
    tema: { c1: "#3498db", c2: "#2ecc71", on: "#ffffff", logoBg: "#0d1620" },
  },
  {
    titulo: "Séries Controller",
    categoria: "app",
    descricao:
      "Projeto de gerenciador de séries, podendo cadastrar suas temporadas/episódios e marcar como assistidas. Criado utilizando PHP com Laravel e PostgreSQL.",
    link: "https://github.com/VinnenLM/series-controller",
    icone: "fa-solid fa-video",
    tags: ["PHP", "Laravel", "PostgreSQL"],
    tema: { c1: "#ff2d20", c2: "#1b1b1b", on: "#ffffff", logoBg: "#161616" },
  },
  {
    titulo: "Mind Booster",
    categoria: "app",
    descricao:
      "Projeto de jogo estilo Flash Cards, criado utilizando ReactJs e Firebase.",
    link: "https://mind-booster.netlify.app/",
    icone: "fa-solid fa-gamepad",
    tags: ["React", "Firebase"],
    tema: { c1: "#a855f7", c2: "#4f46e5", on: "#ffffff", logoBg: "#150f24" },
  },
  {
    titulo: "Consultório Odonto",
    categoria: "app",
    descricao:
      "Projeto de gerenciador de consultório odontológico, criado utilizando Java e PostgreSQL.",
    link: "https://github.com/VinnenLM/consultorio-odonto",
    icone: "fa-solid fa-tooth",
    tags: ["Java", "PostgreSQL"],
    tema: { c1: "#14b8a6", c2: "#0e7490", on: "#042f2e", logoBg: "#0a1a1c" },
  },
  {
    titulo: "Gerenciador de Estudos",
    categoria: "app",
    descricao:
      "Projeto de cronômetro para gerenciar o tempo dos estudos, criado utilizando React com Typescript.",
    link: "https://contador-estudos.netlify.app/",
    icone: "fa-solid fa-clock",
    tags: ["React", "TypeScript"],
    tema: { c1: "#f59e0b", c2: "#b45309", on: "#1c1100", logoBg: "#1c1408" },
  },
  {
    titulo: "Desafio Rocketseat",
    categoria: "curso",
    descricao: "21 Dias de códigos desenvolvidos durante o desafio da Rocketseat.",
    link: "https://vinnenlm.github.io/desafio-21-dias-rocketseat/",
    icone: "fa-solid fa-rocket",
    tags: ["Rocketseat"],
    tema: { c1: "#8257e5", c2: "#121214", on: "#ffffff", logoBg: "#121214" },
  },
  {
    titulo: "DSMovie",
    categoria: "curso",
    descricao:
      "Projeto para listagem de séries e filmes, permitindo a avaliação dos mesmos, criado durante a Semana Sprint React da DevSuperior.",
    link: "https://dsmovie-vinicius-mendonca.netlify.app/",
    icone: "fa-solid fa-film",
    tags: ["React", "DevSuperior"],
    tema: { c1: "#a78bfa", c2: "#4c1d95", on: "#1a0b3b", logoBg: "#150f24" },
  },
  {
    titulo: "DSVendas",
    categoria: "curso",
    descricao:
      "Projeto de dashboard para análise de vendas, criado durante a Semana Sprint React da DevSuperior.",
    link: "https://dsvendas-vinicius-mendonca.netlify.app/dashboard",
    icone: "fa-solid fa-clipboard",
    tags: ["React", "DevSuperior"],
    tema: { c1: "#34d399", c2: "#065f46", on: "#022c22", logoBg: "#08201a" },
  },
  {
    titulo: "SEMAT 2022",
    categoria: "curso",
    descricao: "Site para divulgação da IX semana da matemática da UTFPR.",
    link: "https://www.cp.utfpr.edu.br/semat/2022/",
    icone: "fa-solid fa-calendar-check",
    tags: ["UTFPR"],
    tema: { c1: "#38bdf8", c2: "#0c4a6e", on: "#04202f", logoBg: "#0a1a24" },
  },
  {
    titulo: "SEMAT 2019",
    categoria: "curso",
    descricao: "Site para divulgação da VIII semana da matemática da UTFPR.",
    link: "https://www.cp.utfpr.edu.br/semat/2019/",
    icone: "fa-regular fa-calendar-check",
    tags: ["UTFPR"],
    tema: { c1: "#fbbf24", c2: "#1f2937", on: "#1c1100", logoBg: "#161a22" },
  },
];

export default function Projetos() {
  const [filtro, setFiltro] = useState("todos");

  const visiveis = projetos.filter(
    (p) => filtro === "todos" || p.categoria === filtro
  );

  return (
    <section className="projetos" id="projetos">
      <div className="title">
        <h2>Projetos</h2>
      </div>

      <div className="container">
        <div className="filtros" role="tablist" aria-label="Filtrar projetos">
          {FILTROS.map(([valor, rotulo]) => (
            <button
              key={valor}
              type="button"
              role="tab"
              aria-selected={filtro === valor}
              className={`filtro${filtro === valor ? " ativo" : ""}`}
              onClick={() => setFiltro(valor)}
            >
              {rotulo}
            </button>
          ))}
        </div>

        <div className="cards">
          {visiveis.map((p) => (
            <Projeto key={p.titulo} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
