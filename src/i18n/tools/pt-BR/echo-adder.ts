import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/echo-adder.strings';

export default {
  slug: 'adicionar-eco',
  name: 'Adicionar eco ao áudio',
  title: 'Adicionar eco em áudio online grátis: efeito delay',
  description:
    'Adicione eco ou delay em qualquer áudio. Controle o tempo entre as repetições, quantas são e o volume delas. Prévia na hora, sem enviar o arquivo.',
  tagline: 'Coloque eco na voz ou na música e escolha quantas repetições você quer ouvir.',
  short: 'Põe eco ou delay em qualquer áudio, com repetições ajustáveis.',
  keywords: [
    'adicionar eco em áudio',
    'adicionar eco em audio',
    'colocar eco no áudio online',
    'colocar eco no audio online',
    'efeito de eco na voz',
    'efeito delay',
    'eco online',
  ],
  steps: [
    'Solte um arquivo de áudio na página. O navegador decodifica o arquivo no seu computador, então nada sai da máquina e não há fila de espera.',
    'Comece por uma predefinição. Slapback é uma única repetição curta, Eco clássico é o eco que todo mundo conhece e Dub continua repetindo até as repetições se dissolverem.',
    'Ajuste o Tempo do delay (o intervalo entre uma repetição e a seguinte) e use o Feedback para decidir quantas repetições você quer. O painel mostra quantas ainda vão ser audíveis.',
    'Equilibre a Mistura para que as repetições fiquem atrás do original, e não disputando com ele. Toque para conferir, escolha um formato e baixe.',
  ],
  faq: [
    {
      q: 'Qual a diferença entre eco e reverb?',
      a: 'Um eco é um número contável de repetições separadas, que você ouve uma a uma. O reverb são milhares de reflexões tão densas que se fundem numa massa só. A linha divisória fica em cerca de 50 milissegundos de separação. Abaixo disso a audição junta as cópias ao original; acima, você as ouve como eventos separados. Se você quer espaço, e não repetições, use a ferramenta de adicionar reverb.',
    },
    {
      q: 'Como acho o tempo de delay certo para uma música?',
      a: 'Divida 60 pelo andamento em BPM e você tem a duração de um tempo em segundos: a 120 BPM são 0,5 s, o que põe cada repetição no tempo seguinte. Divida por dois para colcheias, ou multiplique por 0,75 para a colcheia pontuada, que empurra as repetições um pouco contra o groove. O detector de BPM deste site dá o andamento para começar.',
    },
    {
      q: 'O que o feedback controla de fato?',
      a: 'É quanto de cada repetição volta para a linha de delay e vira a repetição seguinte. Em 0,5, cada repetição tem metade do nível da anterior, então você ouve três ou quatro antes de sumirem. Em 0,85 o decaimento é lento o bastante para umas dezoito repetições continuarem audíveis, e é daí que vem o som do dub. A ferramenta limita o feedback a 0,85 porque em 1,0 o ciclo nunca decai e o nível sobe até distorcer.',
    },
    {
      q: 'Por que o arquivo exportado é mais longo que o original?',
      a: 'As últimas repetições precisam terminar. O arquivo é estendido pelo tempo de delay multiplicado pelo número de repetições até o som cair abaixo de cerca de −60 dB, então um delay de 600 ms com feedback alto pode acrescentar dez segundos ou mais. Terminar o arquivo na duração original cortaria a última repetição no meio.',
    },
    {
      q: 'Posso fazer o eco pular entre a esquerda e a direita?',
      a: 'Aqui não. Esta é uma única linha de delay aplicada aos dois canais na mesma posição, então as repetições ficam onde o som original está. O delay ping-pong precisa de duas linhas de delay com feedback cruzado. Se você quer movimento, passe o resultado depois pela ferramenta de abrir o estéreo ou pela de áudio 8D.',
    },
    {
      q: 'As repetições soam ásperas e embaralhadas. O que devo mudar?',
      a: 'Em geral o tempo de delay, e não a mistura. Repetições que caem em cima de palavras novas disputam o mesmo espaço. Alongue o delay até elas caírem nas pausas, ou encurte para menos de 100 ms para que soem como um engrossamento, e não como eco. Tirar um pouco de agudo da fonte com o equalizador antes também evita que as repetições acumulem os chiados do “s”.',
    },
    {
      q: 'Um eco slapback é o mesmo que um efeito de dobra?',
      a: 'Parecido, mas não igual. O slapback é uma repetição entre cerca de 60 e 120 milissegundos: curta o bastante para parecer parte do original, mas longa o bastante para ser ouvida como uma borda distinta. É o som da maioria das vozes de rockabilly dos anos 1950. A dobra de verdade usa uma segunda interpretação, ou um delay abaixo de 30 ms com uma leve variação de tom, o que engrossa o som em vez de criar eco.',
    },
  ],
  ui: {
    suffix: 'eco',
    delay: 'Delay',
    delayHint: 'Cada repetição que isto vai criar, e o volume de cada uma.',
    audibleRepeats: 'Repetições audíveis',
    echoLasts: 'O eco dura',
    preset: 'Predefinição',
    presetSlapback: 'Slapback',
    presetClassic: 'Eco clássico',
    presetDub: 'Dub',
    delayTime: 'Tempo do delay',
    delayTimeNum: 'Tempo do delay em milissegundos',
    feedback: 'Feedback',
    feedbackNum: 'Porcentagem de feedback',
    mix: 'Mistura',
    mixNum: 'Porcentagem de sinal com efeito',
    repeatsNone: 'Sem repetições. O feedback está desligado, então você ouve o original com uma única cópia atrasada.',
    repeatsOne: 'Cerca de {n} repetição audível, sumindo uns {time} segundos depois de cada som.',
    repeatsOther: 'Cerca de {n} repetições audíveis, sumindo uns {time} segundos depois de cada som.',
    mapDry: 'seco',
    verdictFeedback:
      'Um feedback tão alto demora muito para sumir, e as repetições começam a se empilhar antes de a anterior terminar.',
    verdictSlapback: 'Uma cópia atrasada e nada depois: um slapback, e não um eco.',
    verdictTempo:
      'Com esse espaçamento as repetições caem a cerca de {bpm} por minuto; é casar isso com o andamento da faixa que faz o eco ficar no tempo em vez de borrar.',
  },
  prose: `<h2>Uma linha de delay, e o que o feedback faz com ela</h2>
<p>Esta ferramenta serve para adicionar eco em áudio: repetições que você consegue contar. Se você quer a sensação de uma sala, e não repetições, use a ferramenta de <a href="/reverb-adder">adicionar reverb</a>.</p>
<p>O eco é o efeito mais simples do áudio: guarde uma cópia do sinal por um número fixo de milissegundos e toque de novo. Isso é uma linha de delay, e sozinha ela dá exatamente uma repetição. Todo o resto vem do que você faz com a saída.</p>
<p>Mande parte do sinal atrasado de volta para a entrada e a repetição é atrasada de novo, e de novo. Isso é o feedback, e é o único controle que decide quantas repetições você ouve. Cada passagem é multiplicada pelo valor do feedback, então os níveis formam uma progressão geométrica: em 0,4 as repetições chegam a 40, 16 e 6 por cento do original antes de saírem do alcance do ouvido. Em 0,8 a progressão cai tão devagar que umas dezoito repetições continuam audíveis, e é por isso que os engenheiros de dub tocam esse controle como um instrumento. A ferramenta para em 0,85 de propósito: com o sinal inteiro de volta, o ciclo nunca perde energia e o nível sobe a cada passagem até o arquivo distorcer.</p>
<h2>Como escolher o tempo de delay</h2>
<p>Três faixas se comportam de modos bem diferentes. Abaixo de uns 40 milissegundos você não ouve repetição nenhuma: a cópia se funde com o original e engrossa o som, às vezes com o timbre oco de um flanger. Entre 60 e 150 milissegundos você tem o slapback: uma reflexão clara que soa como energia, e não como um evento separado, o som de toda voz de rockabilly gravada no Sun Studio. A partir de uns 200 milissegundos as repetições ficam totalmente separadas e rítmicas, e agora o tempo de delay precisa combinar com a música.</p>
<p>Para isso, parta do andamento. Um tempo dura 60 dividido pelo BPM, em segundos: 500 milissegundos a 120 BPM. Ponha o delay nesse valor e as repetições caem no tempo; divida por dois e elas caem nos contratempos; use três quartos e você tem a colcheia pontuada, que faz o delay parecer puxar contra o groove em vez de reforçá-lo. Se não souber o andamento, use o <a href="/bpm-detector">detector de BPM</a>. A fala não tem andamento, então escolha um delay longo o bastante para a repetição cair numa pausa natural, e não embaixo da palavra seguinte.</p>
<h2>Como manter as repetições fora do caminho</h2>
<p>A mistura não é bem um controle de volume, é um controle de profundidade. Repetições com mistura alta empurram o original para trás, porque a audição usa a relação entre o som direto e o atrasado para julgar a distância. Se o efeito deve ser uma textura, e não o destaque, de 20 a 35 por cento põe as repetições claramente atrás da fonte.</p>
<p>Uma coisa a conferir antes de exportar: feedback alto com mistura alta acrescenta energia real, então um arquivo com picos logo abaixo do máximo pode distorcer quando as repetições se acumulam. Se o resultado soar áspero nas partes altas, baixe a fonte alguns decibéis com a <a href="/volume-booster">ferramenta de volume</a> antes, ponha o eco e normalize no fim com o <a href="/audio-normalizer">normalizador de áudio</a>.</p>`,
} satisfies ToolLocale<Ui>;
