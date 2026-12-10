import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/pitch-shifter.strings';

export default {
  slug: 'mudar-tom-da-musica',
  name: 'Mudar o tom da música',
  title: 'Mudar tom da música online grátis, sem mudar a duração',
  description:
    'Mude o tom da música ou de qualquer áudio em semitons, sem mudar a duração. Grátis, sem cadastro, e o arquivo nunca é enviado para um servidor.',
  tagline: 'Suba ou desça o tom de qualquer áudio sem acelerar nem atrasar a gravação.',
  short: 'Sobe ou desce o tom em semitons e mantém a duração original.',
  keywords: [
    'mudar tom da música',
    'mudar tom da musica',
    'mudar tom do áudio online',
    'mudar tom do audio online',
    'alterar tom de música online',
    'mudar tom de voz online',
    'transpor música',
    'pitch shifter',
  ],
  steps: [
    'Solte um arquivo de áudio na página. Ele é decodificado na própria aba e nada é enviado para lugar nenhum.',
    'Arraste o controle de semitons. Cada passo é meio tom no piano, 12 passos fazem uma oitava, e o nome do intervalo embaixo do controle mostra o que você pediu.',
    'Se precisar cair entre duas notas, ajuste o controle de cents. Cem cents fazem um semitom, e cerca de 10 cents para cima ou para baixo é a menor mudança que a maioria das pessoas percebe numa nota longa.',
    'Clique em Ouvir prévia do tom para processar. O resultado aparece num player próprio abaixo dos controles. Mudar o tom é pesado, então o cálculo não roda a cada movimento do controle.',
    'Escolha um formato e clique em Baixar. O arquivo final tem exatamente a mesma duração do original.',
  ],
  faq: [
    {
      q: 'A música fica mais longa ou mais curta quando eu mudo o tom?',
      a: 'Não. A duração não muda, e essa é a razão de ser desta ferramenta. Por dentro, o áudio é esticado no tempo pela razão do novo tom e depois reamostrado pela mesma razão. As duas mudanças de duração se anulam e só o tom fica diferente.',
    },
    {
      q: 'O que é um cent e quando eu preciso dele?',
      a: 'Um cent é a centésima parte de um semitom. Você precisa de cents quando algo está um pouco desafinado, e não no tom errado: um violão gravado levemente baixo, uma fita antiga girando um pouco devagar, dois takes que não encaixam. A maioria das pessoas começa a ouvir uma nota longa como desafinada entre 10 e 15 cents.',
    },
    {
      q: 'Quantos semitons tem uma oitava?',
      a: 'Doze. Subir uma oitava dobra todas as frequências, então +12 transforma 220 Hz em 440 Hz. A escala é logarítmica, não linear. Por isso +7 e −7 soam como saltos do mesmo tamanho, mesmo que um acrescente muito mais hertz do que o outro tira.',
    },
    {
      q: 'Até onde posso mudar o tom antes de soar processado?',
      a: 'Cerca de quatro ou cinco semitons para cada lado passam despercebidos na maioria dos áudios. A partir de uns sete, o esticamento aparece: notas longas ganham uma leve ondulação e ataques secos, como a caixa da bateria, ficam um pouco mais macios. Uma oitava inteira serve como efeito, mas ninguém vai confundir com a gravação original.',
    },
    {
      q: 'Posso usar isto para passar uma música para outro tom?',
      a: 'Sim, se você souber o intervalo. Conte a distância entre os dois tons em semitons e mude por esse valor. De Dó para Ré é +2. De Dó para Sol é +7 ou −5, conforme você queira que o cantor suba ou desça. De Dó maior para Lá menor não precisa mudar nada, porque os dois têm as mesmas notas.',
    },
    {
      q: 'Por que uma voz com o tom alterado soa um pouco artificial, mesmo com pouca mudança?',
      a: 'Porque a mudança de tom leva junto os formantes da voz. Formantes são ressonâncias fixas da garganta e da boca de cada pessoa, e num cantor de verdade elas quase não se movem quando a nota muda. Mover tudo junto cria aquela sensação de “não é bem uma pessoa”. Por isso mudanças pequenas soam naturais e grandes não.',
    },
    {
      q: 'Uso esta ferramenta ou a de mudar velocidade?',
      a: 'Use esta quando o tempo da gravação tiver de ficar exatamente igual: transpor um playback, afinar um take, casar duas gravações. Use a ferramenta de mudar velocidade, com a preservação do tom desligada, quando quiser o efeito antigo em que a gravação acelera e sobe junto.',
    },
  ],
  ui: {
    suffix: 'tom',
    pitch: 'Tom',
    pitchHint: 'A duração nunca muda, só o tom se move.',
    semitonesLabel: 'Semitons (meios tons)',
    semitonesNum: 'Mudança em semitons',
    fineTune: 'Ajuste fino',
    fineTuneNum: 'Ajuste fino em cents',
    cents: '{n} cents',
    interval: 'Intervalo',
    noChange: 'Sem mudança',
    intervalHint: 'Doze semitons fazem uma oitava. Cem cents fazem um semitom.',
    runLabel: 'Ouvir prévia do tom',
    runBusy: 'Processando o novo tom',
    runHint:
      'Mudar o tom é pesado, então o cálculo roda quando você pede, e não a cada movimento. O download funciona de qualquer jeito.',
    runDone: 'Pronto. A versão com o novo tom tem um player próprio abaixo; o original continua acima.',
    previewLabel: 'Novo tom',
    mapNow: 'agora',
    mapOctaveDown: 'oitava abaixo',
    mapOctaveUp: 'oitava acima',
    mapHuman: 'aqui as vozes ainda soam humanas',
    mapFrequency: '440 Hz vira {hz} Hz',
    intervals: [
      'uníssono',
      'segunda menor',
      'segunda maior',
      'terça menor',
      'terça maior',
      'quarta justa',
      'trítono',
      'quinta justa',
      'sexta menor',
      'sexta maior',
      'sétima menor',
      'sétima maior',
      'oitava',
    ],
    oneOctave: 'Uma oitava',
    intervalUp: '{interval} acima',
    intervalDown: '{interval} abaixo',
    centsSharp: '{n} cents acima',
    centsFlat: '{n} cents abaixo',
  },
  prose: `<h2>Por que o tom e a duração andam juntos</h2>
<p>Uma gravação digital é uma lista de números e uma taxa para ler esses números. Leia a lista mais rápido e tudo sobe; leia mais devagar e tudo desce. Esse era o único controle de tom que a fita e o vinil tinham, e é por isso que uma gravação acelerada sempre soa como uma pessoa menor numa sala menor. O próprio formato prende as duas coisas uma à outra. Esta página serve para mudar o tom e manter a duração. Para descobrir em que tom a música está, use o <a href="/key-finder">detector de tonalidade</a>; para transformar a voz com efeitos como robô ou telefone, use o <a href="/voice-changer">modificador de voz</a>.</p>
<p>Para separar o tom da duração, é preciso reconstruir o sinal. Esta ferramenta primeiro estica o áudio no tempo: corta a gravação em janelas sobrepostas de cerca de 46 milissegundos e as recoloca mais espaçadas, procurando o ponto em que cada janela melhor continua a forma de onda já escrita. Isso gera um arquivo mais longo, no tom original. Depois ela reamostra a versão esticada pela mesma razão, o que traz a duração de volta ao ponto de partida e leva o tom junto. As mudanças de duração se anulam; a mudança de tom fica. Para descer o tom, o mesmo processo roda ao contrário.</p>
<h2>Como ler os números</h2>
<p>O tom é logarítmico, então os intervalos são razões, e não diferenças. Um semitom é a raiz duodécima de dois, cerca de 1,0595. Empilhe doze e você chega a exatamente 2. É por isso que +12 dobra todas as frequências e leva o áudio uma oitava acima. Também quer dizer que a mesma posição do controle soa como a mesma distância musical, seja numa linha de baixo, seja num prato.</p>
<p>Os cents dividem cada semitom em cem partes. Eles existem porque problemas de afinação costumam ser bem menores do que meio tom: uma corda que cedeu, uma amostra gravada a 44.100 Hz e tocada a 48.000, um cantor que ficou o tempo todo um pouco abaixo da nota. Abaixo de uns 5 cents quase ninguém ouve diferença. Entre 10 e 25 cents a maioria das pessoas ouve que algo está “um pouco errado”, sem saber dizer para que lado. Passando de 50 cents, você já está a meio caminho da nota seguinte e o ouvido começa a arredondar para ela.</p>
<h2>Onde o processo tem limite</h2>
<p>Duas coisas limitam o quanto você pode mudar o tom. A primeira são os artefatos do esticamento: em razões grandes o algoritmo precisa repetir ou descartar muito material, e notas longas ganham uma leve ondulação enquanto os ataques perdem a definição. A segunda, que as pessoas percebem sem saber explicar, são os formantes. A voz tem ressonâncias fixas, definidas pelo tamanho da garganta e da boca, e elas não saem do lugar quando um cantor de verdade muda de nota. Mova o espectro inteiro e as ressonâncias vão junto, então quem ouve escuta um corpo que mudou de tamanho no meio da frase.</p>
<p>Faça mudanças pequenas quando quiser que o resultado pareça natural. Faça mudanças grandes de propósito quando quiser um efeito, como uma voz uma oitava abaixo para um personagem ou bem aguda para soar como um esquilo, e deixe que soe como o efeito que é. Para mudar só o andamento e manter o tom, use a ferramenta de <a href="/tempo-changer">mudar o BPM</a>.</p>`,
} satisfies ToolLocale<Ui>;
