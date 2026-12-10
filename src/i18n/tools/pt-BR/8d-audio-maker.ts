import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/8d-audio-maker.strings';

export default {
  slug: 'audio-8d',
  name: 'Criador de áudio 8D',
  title: 'Áudio 8D online grátis: converter música para 8D',
  description:
    'Transforme qualquer música em áudio 8D, com o som girando em volta da sua cabeça. Panorâmica espacial HRTF real, grátis e sem enviar o arquivo.',
  tagline: 'Faça a música girar em volta da sua cabeça. Use fones de ouvido.',
  short: 'Converte qualquer música em áudio 8D que gira em volta da cabeça.',
  keywords: [
    'áudio 8D',
    'audio 8d',
    'música 8D',
    'musica 8d',
    'converter música para 8D',
    'converter musica para 8d',
    'áudio 8D online',
    'som 8D',
  ],
  steps: [
    'Ponha os fones de ouvido antes de começar. O efeito nasce do jeito como o som chega a cada ouvido separadamente, e as caixas de som levam os dois canais aos dois ouvidos, o que anula quase tudo.',
    'Solte uma música na página. Ela é decodificada no seu navegador, então uma faixa inteira carrega sem envio e sem limite de tamanho.',
    'Defina quanto tempo leva uma volta completa. Doze segundos é o valor que a maioria das músicas 8D usa; mais devagar soa como flutuar, mais rápido começa a dar enjoo.',
    'Ajuste a distância para aproximar o som dos seus ouvidos ou afastá-lo, aperte o play para ouvir o giro, escolha um formato e baixe.',
  ],
  faq: [
    {
      q: 'Por que quase não funciona nas caixas de som?',
      a: 'Porque as duas caixas chegam aos dois ouvidos. O efeito depende de cada ouvido receber um sinal diferente (um atrasado e filtrado em relação ao outro), e nas caixas de som essa separação é destruída antes de chegar até você. Nos alto-falantes de um notebook, a poucos centímetros um do outro, quase nada sobra. Fones de ouvido mantêm os dois canais isolados, e essa é a única exigência.',
    },
    {
      q: 'Áudio 8D existe mesmo?',
      a: 'Não. Não existe formato de oito canais, nem arranjo de oito caixas, nem nada sendo decodificado. O nome surgiu no YouTube por volta de 2018 e pegou porque soa como uma evolução do 3D. A técnica por trás é a panorâmica binaural, usada em radionovelas e em pesquisa de áudio desde os anos 1970. O arquivo que esta ferramenta gera é um arquivo estéreo comum.',
    },
    {
      q: 'O que é HRTF, e por que parece que a música saiu da minha cabeça?',
      a: 'Uma função de transferência relativa à cabeça (HRTF) descreve como a cabeça, o tronco e as dobras da orelha mudam um som antes de ele chegar ao tímpano, e essas mudanças são diferentes para cada direção. O Web Audio traz um conjunto medido desses filtros. A panorâmica simples de esquerda e direita só muda o volume, e o cérebro entende isso como “dentro da cabeça, para um lado”. Aplicar a filtragem que depende da direção fornece as pistas de atraso, volume e timbre que o cérebro usa para pôr um som fora do crânio.',
    },
    {
      q: 'Por que a voz soa mais fina ou mais distante que no original?',
      a: 'Por dois motivos. Os filtros HRTF não são planos: eles cavam os vales que a anatomia da orelha de fato produz, o que tira um pouco de energia. E a panorâmica usa um modelo de distância inversa, então tudo o que passa da distância de referência é atenuado. Trazer o controle de distância de volta para perto de 1 recupera boa parte do volume e do corpo.',
    },
    {
      q: 'Posso fazer 8D com uma gravação mono?',
      a: 'Sim. Um arquivo mono é copiado para dois canais iguais antes da panorâmica, porque ela precisa de um destino estéreo para escrever os dois sinais diferentes dos ouvidos. O resultado é um arquivo estéreo mesmo que a entrada seja mono, então ele terá mais ou menos o dobro do tamanho.',
    },
    {
      q: 'Qual a diferença para a ferramenta de abrir o estéreo?',
      a: 'A ferramenta de abrir o estéreo muda a escala da diferença entre os canais esquerdo e direito que já existem. Ela estica uma imagem que já está lá e não move nada. Esta cria uma fonte virtual em movimento e sintetiza os dois canais do zero com filtros que dependem da direção. Abrir o estéreo é sutil e seguro em mono; o 8D é dramático e só funciona com fones.',
    },
    {
      q: 'Exportar em MP3 estraga o efeito?',
      a: 'A codificação joint stereo em bitrates baixos pode estragar, porque ela economiza espaço tratando os dois canais como um sinal central e um lateral e gastando menos bits no lateral. As pistas de direção estão nas diferenças entre os canais, então é justamente essa parte que vai embora. Exporte a 192 kbps ou mais, ou use WAV ou FLAC se for editar de novo.',
    },
  ],
  ui: {
    suffix: '8d',
    headphonesTitle: 'Use fones de ouvido',
    headphonesBody:
      'O giro nasce de mandar um sinal diferente para cada ouvido. As caixas de som mandam os dois canais para os dois ouvidos, o que anula quase todo o efeito: no alto-falante de um celular ou notebook, o resultado vai soar como se o volume oscilasse, e não como se a música andasse em volta de você. Qualquer fone com ou sem fio serve.',
    orbit: 'Giro',
    orbitHint: 'Doze segundos por volta é o ritmo que a maioria das músicas 8D usa.',
    orbitDistance: 'Distância do giro',
    orbitAway: '{n} de distância',
    turnsAMinute: 'Voltas por minuto',
    dragHint: 'Arraste o ponto para definir a que distância ele gira. As setas do teclado também funcionam.',
    timePerTurn: 'Tempo por volta',
    timePerTurnNum: 'Segundos por volta completa',
    distance: 'Distância',
    distanceNum: 'Raio do giro',
    orbitNoteDefault: 'Cerca de 5 voltas por minuto, girando mais ou menos à distância de um braço.',
    orbitNote: 'Cerca de {n} voltas por minuto, girando {distance}.',
    distanceClose: 'tão perto que quase encosta nas orelhas',
    distanceArm: 'mais ou menos à distância de um braço',
    distanceRoom: 'do outro lado da sala',
    distanceFar: 'bem longe, ao fundo',
    mapFront: 'frente',
    mapBehind: 'atrás',
  },
  prose: `<h2>“Áudio 8D” é um nome, e não um formato</h2>
<p>Nada aqui tem oito dimensões, e não há arquivo de oito canais envolvido. O termo apareceu no YouTube por volta de 2018, em vídeos em que a música parecia girar em volta da cabeça de quem ouvia, e se espalhou porque soava como um número maior que 3D. O que você baixa aqui é um arquivo estéreo comum, de dois canais. Ele toca em qualquer lugar. Nada precisa ser decodificado e nenhum equipamento especial é necessário, só fones de ouvido, por causa do jeito como o efeito é construído. Se você só quer deixar uma mixagem estéreo mais larga, sem movimento, use a ferramenta de <a href="/stereo-widener">abrir o estéreo</a>.</p>
<p>A técnica por trás é a panorâmica binaural, e ela é antiga. A gravação binaural com uma cabeça artificial vem dos anos 1930, e laboratórios medem funções de transferência relativas à cabeça desde os anos 1970. A única novidade é que um navegador consegue fazer a filtragem em tempo real, o que pôs isso ao alcance de qualquer pessoa com um notebook.</p>
<h2>O que a panorâmica HRTF faz de fato</h2>
<p>O cérebro descobre de onde veio um som usando algumas pistas físicas. Um som à sua direita chega ao ouvido direito algumas centenas de microssegundos antes do esquerdo: é a diferença de tempo entre os ouvidos. Ele também chega mais alto ali, porque a cabeça faz uma sombra acústica que fica mais forte nas frequências altas. E as dobras da orelha filtram o som de modo diferente conforme o ângulo de chegada, criando vales e picos no espectro que resolvem a dúvida entre frente e trás que as duas primeiras pistas deixam em aberto.</p>
<p>Uma função de transferência relativa à cabeça é a combinação medida dessas três pistas para uma direção. O Web Audio traz um conjunto delas e interpola entre as medições mais próximas conforme uma fonte virtual se move. Assim, esta ferramenta consegue pôr o áudio num ponto de um círculo e mover esse ponto em volta de quem ouve, sem parar. Esse é o efeito inteiro: uma posição que gira devagar, e um par de filtros aplicado a cada posição.</p>
<p>Isso não é o mesmo que a panorâmica comum. Girar um botão de pan só muda o volume relativo, e o cérebro interpreta uma diferença pura de volume como um som numa linha entre os ouvidos, dentro da cabeça. Devolva as pistas de tempo e de timbre e o som sai do crânio. Esse salto de “na minha cabeça” para “na sala” é o que as pessoas sentem quando chamam isso de 8D.</p>
<h2>Como escolher a velocidade, e o que ela custa</h2>
<p>Abaixo de uns oito segundos por volta, o movimento começa a disputar a atenção com a música e, para algumas pessoas, causa o mesmo desconforto de um horizonte que se mexe. Acima de dezesseis, vira um deslizar lento que você deixa de notar. Doze é a convenção porque é mais ou menos o ponto em que o movimento é claro, mas nunca apressado.</p>
<p>Há um custo real. Os filtros HRTF não são planos e o modelo de distância atenua tudo além do raio de referência, então uma versão 8D fica mais baixa e um pouco mais opaca que o original. Isso faz parte do processo, e não é um defeito desta ferramenta. Mantenha a distância baixa se a faixa já soar fina e, se for publicar o resultado, confira depois com o <a href="/loudness-meter">medidor de LUFS</a> em vez de supor que o volume continua igual ao da fonte.</p>`,
} satisfies ToolLocale<Ui>;
