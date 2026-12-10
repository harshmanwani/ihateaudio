import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-splitter.strings';

export default {
  slug: 'dividir-audio',
  name: 'Dividir áudio em partes',
  title: 'Dividir áudio em partes online: MP3 em pedaços grátis',
  description:
    'Divida um áudio em partes iguais, por duração ou em cada silêncio. Funciona com MP3, WAV e M4A no navegador, grátis e sem enviar o arquivo.',
  tagline: 'Divida uma gravação longa em pedaços, por número, por duração ou nos silêncios.',
  short: 'Divida um áudio em partes iguais, por duração fixa ou em cada pausa da gravação.',
  keywords: [
    'dividir áudio em partes',
    'dividir audio em partes',
    'dividir áudio mp3',
    'dividir audio mp3',
    'dividir áudio em 2 partes',
    'separar áudio em partes',
    'separar audio em partes',
    'cortar áudio em partes',
  ],
  steps: [
    'Solte o arquivo que você quer dividir. Uma gravação de duas horas abre tão rápido quanto uma de dois minutos, porque é lida do disco e não enviada a um servidor.',
    'Escolha onde ficam os cortes: um número fixo de partes iguais, uma duração fixa para cada parte, ou um corte em cada silêncio da gravação.',
    'Leia o resumo antes de confirmar. Ele mostra quantas partes você vai ter e mais ou menos quanto dura cada uma, e muda conforme você mexe nos controles.',
    'Clique em Dividir arquivo. Cada parte aparece numa lista com o próprio botão de download, numerada na ordem de reprodução.',
  ],
  faq: [
    {
      q: 'Qual dos três métodos devo usar?',
      a: 'Partes iguais quando o total importa mais que os limites, como dividir um arquivo de 60 minutos em quatro de 15 para enviar. Duração fixa quando uma plataforma impõe um teto rígido, como um limite de 10 minutos. Silêncio quando a gravação tem estrutura de verdade, como perguntas separadas numa entrevista ou faixas separadas por aplausos.',
    },
    {
      q: 'O modo de silêncio não achou nenhuma pausa, ou só uma. Por quê?',
      a: 'O limite é medido em dBFS, em que 0 é o máximo que um arquivo comporta e todo nível real é negativo. O ruído de uma sala comum fica perto de -50 dBFS, então um limite de -45 pega esse ruído e um limite de -60 não pega nada. Suba o limite até a contagem parecer certa, e diminua a duração mínima da pausa se as pausas da gravação forem curtas.',
    },
    {
      q: 'Consigo dividir um set de DJ contínuo em faixas separadas?',
      a: 'Por duração, sim. Por silêncio, não. Um set mixado é feito justamente para não ter pausas, então o detector não tem o que achar. O mesmo vale para um disco ao vivo com aplausos entre as músicas, porque aplauso é alto demais para contar como silêncio. Nesses casos, ache as transições de ouvido na ferramenta de cortar áudio.',
    },
    {
      q: 'Como as partes são nomeadas?',
      a: 'Cada parte recebe o nome original mais “-parte-1”, “-parte-2” e assim por diante. Quando há dez ou mais, os números ganham zero à esquerda (“parte-01” até “parte-12”), para que o gerenciador de arquivos e o player ordenem certo em vez de colocar a parte 10 logo depois da parte 1.',
    },
    {
      q: 'Perde alguma coisa nos pontos de corte?',
      a: 'Não. Os cortes são feitos em posições exatas de amostra, e as partes ficam encostadas, sem sobreposição e sem buraco. Juntar tudo de novo na ferramenta de juntar áudios reconstrói o original amostra por amostra, desde que você exporte sem perdas. Exportando em MP3, cada parte leva uma geração de codificação, igual a qualquer exportação em MP3.',
    },
    {
      q: 'Posso baixar todas as partes de uma vez?',
      a: 'Cada parte tem o próprio botão, então é um clique por arquivo. Os navegadores dificultam downloads em massa de propósito. A maioria mostra um pedido de permissão depois do segundo ou terceiro arquivo seguido. Permita uma vez e o resto passa.',
    },
    {
      q: 'Eu queria separar o canal esquerdo do direito, não cortar no tempo.',
      a: 'Essa é outra operação, e ela fica na ferramenta de converter estéreo para mono. Esta aqui corta ao longo do tempo. Aquela corta por canal e entrega um arquivo com tudo o que estava na esquerda e outro com a direita.',
    },
  ],
  ui: {
    suffix: 'parte',
    action: 'Dividir arquivo',
    howTo: 'Como dividir',
    howToHint: 'Cada parte é copiada das amostras originais, sem alterar o tempo.',
    method: 'Método de divisão',
    equal: 'Partes iguais',
    length: 'Duração fixa',
    silence: 'Em cada silêncio',
    parts: 'Número de partes',
    partLength: 'Duração de cada parte',
    partLengthNum: 'Duração de cada parte em segundos',
    threshold: 'Conta como silêncio abaixo de',
    thresholdNum: 'Limite de silêncio em decibéis relativos à escala máxima',
    gap: 'A pausa precisa durar pelo menos',
    gapNum: 'Duração mínima da pausa em segundos',
    planEmpty: 'Nada para dividir com essas configurações.',
    sizeEach: '{size} cada',
    sizeRange: 'de {min} a {max} cada',
    partsOne: '{n} parte',
    partsOther: '{n} partes',
    plan: '{parts}, {sizes}. Arraste um ponto de corte para movê-lo, clique duas vezes na forma de onda para criar um, ou aperte × para remover.',
    crowded: 'São muitos downloads separados. O navegador pode pedir permissão no meio do caminho.',
  },
  prose: `<h2>Três jeitos de dividir um arquivo</h2>
<p>Dividir áudio em partes é aquele raro trabalho de edição em que a decisão interessante não é <em>como</em> cortar, e sim <em>onde</em>. O corte em si é trivial: copiar um intervalo de amostras para um arquivo novo. Os três métodos daqui só mudam a forma de escolher os limites, e cada um responde a uma pergunta diferente. Esta ferramenta corta ao longo do tempo. Se você quer separar voz, bateria e baixo de uma música, o que você procura é <a href="/stem-splitter">separar instrumentos da música</a>.</p>
<p>Partes iguais responde a “preciso disso em <em>n</em> pedaços”: você fixa a quantidade e a duração sai daí. Duração fixa responde a “nada pode passar de <em>x</em>”: você fixa a duração e a quantidade sai daí, com uma sobra mais curta no final. Silêncio responde a “corte onde a gravação já tem emendas”, e é o único dos três que presta atenção no áudio em vez do relógio.</p>
<h2>Como a detecção de silêncio decide o corte</h2>
<p>O arquivo é lido em janelas de 20 milissegundos, e o nível RMS de cada janela é comparado com o seu limite. Vinte milissegundos é curto o bastante para notar uma respiração e longo o bastante para que os cruzamentos por zero de uma onda normal não sejam confundidos com silêncio. Uma sequência de janelas silenciosas vira uma pausa candidata, e ela só conta se durar pelo menos a duração mínima que você definiu. É isso que impede uma pausa de dois segundos entre duas pessoas de ser confundida com o décimo de segundo entre duas palavras.</p>
<p>O corte vai no meio de cada pausa, não no começo nem no fim. Assim as duas partes vizinhas ficam com metade da pausa: a de antes não termina num corte seco, e a de depois não começa colada na primeira sílaba. É um detalhe pequeno que faz as partes soarem como gravações, e não como fragmentos.</p>
<p>O limite é o controle que importa. Ele está em dBFS, decibéis relativos à escala máxima, então 0 é o máximo que um arquivo digital comporta e todo nível real é negativo. O ruído de uma sala silenciosa fica perto de -50, uma gravação de celular com chiado perto de -35, uma gravação de estúdio bem tratada abaixo de -60. Se nenhum corte aparecer, o seu limite está abaixo do ruído da sala: suba até a contagem fazer sentido.</p>
<h2>O que cada parte herda</h2>
<p>Cada parte mantém a taxa de amostragem, a profundidade de bits e o número de canais do original, porque as amostras são copiadas e não reprocessadas. Por isso as partes se encaixam de novo com exatidão: passe todas pela ferramenta de <a href="/audio-joiner">juntar áudios</a> na ordem e você recupera o arquivo original, desde que tenha exportado sem perdas. Exportando em MP3, cada parte ganha uma geração de codificação, a mesma que qualquer exportação em MP3 teria, e não uma por parte.</p>
<p>Um cuidado prático: dividir em muitos pedaços significa muitos downloads, e os navegadores freiam isso. Por volta de vinte partes o processo deixa de ser agradável. Se você precisa de cem trechos de um arquivo, dividir por duração em algumas rodadas é menos penoso do que fazer tudo de uma vez. Para tirar um único trecho, a ferramenta de <a href="/audio-trimmer">cortar áudio</a> é mais direta.</p>`,
} satisfies ToolLocale<Ui>;
