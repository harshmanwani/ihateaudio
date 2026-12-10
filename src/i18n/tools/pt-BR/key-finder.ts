import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/key-finder.strings';

export default {
  slug: 'descobrir-tom-da-musica',
  name: 'Descobrir o tom da música',
  title: 'Descobrir tom da música online: qual o tom e Camelot',
  description:
    'Descubra o tom de qualquer música no navegador, com o código Camelot e o grau de confiança. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Solte uma música e veja em que tom ela está, com o código Camelot para mixagem harmônica.',
  short: 'Descubra qual o tom da música, com código Camelot e grau de confiança.',
  keywords: [
    'descobrir tom da música',
    'descobrir tom da musica',
    'qual o tom da música',
    'qual o tom da musica',
    'tom da música online',
    'detector de tom',
    'detector de tonalidade',
    'tonalidade da música',
    'camelot',
  ],
  steps: [
    'Solte a música na página. Nada é enviado e não há nada para baixar antes: isto é aritmética comum, não um modelo de IA, então começa a trabalhar na hora.',
    'Leia o tom. Você recebe o nome que os músicos usam, o código Camelot que os programas de DJ pedem e um valor de confiança.',
    'Confira o segundo colocado quando a confiança for baixa. Algumas músicas ficam de fato entre duas leituras, e a ferramenta diz isso em vez de escolher uma e soar segura.',
    'Olhe o gráfico de notas embaixo se algo parecer estranho. Ele mostra em quais notas a música realmente passa o tempo, e isso costuma explicar a resposta na hora.',
  ],
  faq: [
    {
      q: 'Como ele descobre o tom?',
      a: 'Em dois passos. Primeiro, ele dobra a música inteira sobre as doze notas da escala, sem ligar para a oitava de cada uma, e isso dá um perfil de quanto tempo a música passa em cada nota. Depois, compara esse perfil com as vinte e quatro tonalidades possíveis, usando perfis de referência de um experimento de audição bem conhecido: as pessoas ouviam uma tonalidade e davam nota para o quanto cada nota combinava com ela. A tonalidade cujo perfil mais se parece com o da sua música vence.',
    },
    {
      q: 'Por que ele diz que a confiança é baixa?',
      a: 'Porque os dois primeiros candidatos tiveram quase a mesma pontuação, e isso é uma característica real da música, não uma falha. O caso mais comum é um par de relativos maior e menor, como Dó maior e Lá menor, que têm exatamente as mesmas sete notas. Nada no perfil de notas separa os dois. Só o ponto onde a música repousa faz isso, e um histograma de notas não enxerga esse ponto. Com confiança baixa, olhe o segundo colocado e use os ouvidos.',
    },
    {
      q: 'Para que serve o código Camelot?',
      a: 'É a notação que os programas de DJ usam para facilitar a mixagem harmônica. As tonalidades ficam numa roda numerada de 1 a 12, com A para menor e B para maior, organizadas para que vizinhas soem bem juntas: o mesmo número com a outra letra, ou um passo para cada lado da roda. Assim, 8A combina com 8B, 7A e 9A. Ele traz exatamente a mesma informação que o nome do tom, num formato que você usa sem precisar pensar.',
    },
    {
      q: 'Ele errou o tom.',
      a: 'As causas comuns valem a pena conhecer. Uma música que muda de tom no meio recebe uma resposta só para o arquivo todo, e essa resposta é uma mistura dos dois tons. Música muito percussiva, com pouco conteúdo tonal, dá pouco material para a análise. E uma peça num modo em vez de uma escala maior ou menor simples (dórico, mixolídio, muito folk e muito jazz) aparece como a tonalidade maior ou menor que tem as mesmas notas, porque essas são as únicas vinte e quatro respostas possíveis.',
    },
    {
      q: 'O andamento interfere?',
      a: 'Não, e o arranjo também não. A análise só olha quais alturas aparecem e por quanto tempo, então uma balada lenta e um remix rápido da mesma música dão o mesmo tom. Se você também quer o andamento, o detector de BPM é a ferramenta ao lado desta.',
    },
    {
      q: 'Posso confiar nisto para mixar um set?',
      a: 'Para a maior parte da música eletrônica e pop, sim, e o valor de confiança avisa quando vale conferir. O cuidado maior é com músicas que mudam de tom, músicas modais e faixas que são quase só bateria. Uma escuta rápida contra um tom de referência resolve, e o gráfico de notas geralmente mostra o que confundiu a análise.',
    },
  ],
  ui: {
    suffix: 'tom',
    title: 'Tom',
    hint: 'Medido a partir das notas da gravação. Nada é enviado e não há modelo para baixar.',
    key: 'Tom',
    camelot: 'Camelot',
    confidence: 'Confiança',
    notesInTrack: 'Notas nesta faixa',
    listening: 'Ouvindo em quais notas a faixa passa mais tempo.',
    finding: 'Procurando o tom',
    close:
      'Este foi por pouco. {name} teve uma pontuação quase igual. Se os dois forem relativos, eles têm exatamente as mesmas notas, e só o ponto onde a música repousa separa um do outro.',
    next: 'O segundo mais próximo foi {name}.',
    noteTitle: '{note}: {pct}% da nota mais forte',
    wheelCaption:
      '{code} combina com {relative}, {down} e {up}. O anel externo é maior, o anel interno é menor, e a célula tracejada é o segundo colocado.',
    keyName: '{note} {mode}',
    major: 'maior',
    minor: 'menor',
    notes: ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'],
    flats: ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'],
  },
  prose: `<h2>O que é, na prática, o tom de uma música</h2>
<p>Esta ferramenta descobre o tom da música, ou seja, a tonalidade em que ela foi escrita. Ela não altera o áudio: para subir ou descer a altura de um arquivo, use a ferramenta para <a href="/pitch-shifter">mudar o tom do áudio</a>. E para saber o andamento, use o <a href="/bpm-detector">detector de BPM</a>.</p>
<p>A tonalidade não é uma propriedade de um som isolado. É um padrão de expectativa que se forma com o tempo. Quando uma música volta sempre para a mesma nota, e os acordes em volta sempre se resolvem nela, quem ouve passa a sentir essa nota como a casa. Todo o resto é ouvido em relação a ela: algumas notas soam estáveis, outras pedem movimento, outras soam claramente de fora.</p>
<p>Por isso a detecção de tom funciona contando, e não procurando algo específico. Uma música em Ré maior passa mais tempo em Ré, Fá♯ e Lá do que em qualquer outra nota. Não porque o compositor decidiu assim, mas porque é isso que significa estar em Ré maior. Some em quais notas a gravação se demora e a forma da tonalidade aparece no total.</p>
<h2>Por que tons relativos são ambíguos de verdade</h2>
<p>Dó maior e Lá menor usam exatamente as mesmas sete notas. Não notas parecidas: as mesmas. Um método que conta quantas vezes cada nota aparece não tem como separar os dois, porque não há nada diferente para contar.</p>
<p>O que separa os dois é onde a música repousa: em que acorde ela começa, em qual termina, qual soa como chegada. Isso é questão de estrutura e de tempo, não de quais notas aparecem, e é por isso que uma confiança baixa aqui é honesta e não uma desculpa. Os perfis de referência ajudam, porque os ouvintes dão pesos diferentes à tônica e à terça em maior e em menor. Mas em música que fica entre os dois a margem é pequena, e a ferramenta mostra isso.</p>
<h2>Como conseguir uma leitura confiável</h2>
<p>Analise um trecho em vez da música inteira quando ela modula. Uma música que começa em Mi menor e sobe para Fá♯ menor no último refrão não tem um tom único, e a média dos dois dá uma resposta que não pertence a nenhum. Corte um trecho só com a ferramenta para <a href="/audio-trimmer">cortar áudio</a> e analise de novo.</p>
<p>Se a faixa é quase toda percussão, use a parte com mais conteúdo tonal. Bateria é ruído de banda larga e contribui de forma quase igual para todas as notas, o que achata o perfil e deixa menos informação para a comparação.</p>
<p>Numa faixa com voz forte sobre um arranjo simples, pode ajudar passar a música antes pelo <a href="/vocal-remover">removedor de voz</a> e analisar só o instrumental. Uma voz principal desliza entre as alturas muito mais do que um instrumento, e esse deslizar aparece no perfil como energia em notas que ninguém tocou.</p>`,
} satisfies ToolLocale<Ui>;
