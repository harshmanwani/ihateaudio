import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/tempo-changer.strings';

export default {
  slug: 'mudar-bpm',
  name: 'Mudar o BPM sem mudar o tom',
  title: 'Mudar BPM de música sem mudar o tom, online e grátis',
  description:
    'Mude o BPM de uma música e mantenha o tom exatamente onde está. Acelere ou desacelere sem distorcer, grátis e sem enviar o arquivo.',
  tagline: 'Acelere ou desacelere uma música sem tirar a voz e os instrumentos do tom.',
  short: 'Muda o andamento em porcentagem e mantém o tom original.',
  keywords: [
    'mudar bpm de música',
    'mudar bpm de musica',
    'mudar bpm online',
    'acelerar áudio sem distorcer',
    'acelerar audio sem distorcer',
    'mudar velocidade sem mudar o tom',
    'desacelerar música para estudar',
    'time stretch',
  ],
  steps: [
    'Solte a faixa na página. Ela é decodificada no seu computador, então um ensaio gravado ou uma mixagem ainda não lançada nunca sai da sua máquina.',
    'Defina o andamento como porcentagem do original. 100% é o original, 75% é três quartos da velocidade, 120% é um quinto mais rápido.',
    'Se você sabe o BPM da gravação, digite no campo BPM original. A ferramenta mostra quantas batidas por minuto você vai tocar de fato.',
    'Clique em Ouvir prévia do andamento para processar. O resultado aparece num player próprio abaixo dos controles. Esticar o tempo custa caro, então o cálculo roda só quando você pede.',
    'Baixe o resultado. Se você só precisa de um compasso difícil, corte o trecho antes com a ferramenta de cortar áudio.',
  ],
  faq: [
    {
      q: 'O tom muda se eu deixar a música mais lenta?',
      a: 'Não. Esse é o motivo de usar esta ferramenta, e não um controle de velocidade. O áudio é reconstruído a partir de janelas sobrepostas colocadas em novos intervalos, então cada nota mantém a frequência em que foi gravada. Uma música em Mi bemol continua em Mi bemol a 70%, e é isso que a torna útil para estudar.',
    },
    {
      q: 'Em que porcentagem devo estudar?',
      a: 'O conselho comum é usar o andamento mais rápido em que você consegue tocar o trecho sem erro, o que para a maioria das pessoas fica entre 60% e 75%. Suba uns 5% quando conseguir tocar limpo duas vezes seguidas. Pular direto de 60% para a velocidade original costuma trazer os mesmos erros de volta, porque o tempo dos músculos foi aprendido no andamento lento, e não adaptado a partir dele.',
    },
    {
      q: 'Até quanto posso desacelerar antes de soar estranho?',
      a: 'Até uns 70% a maioria dos áudios se mantém bem. Entre 50% e 70% começa a aparecer um leve borrão nos pratos e nas consoantes, porque o algoritmo repete mais janelas do que toca. Abaixo de 50% o efeito fica claro em tudo que tem ataque seco, mas um instrumento solo ou uma voz limpa aguentam mais do que uma mixagem cheia.',
    },
    {
      q: '200% quer dizer duas vezes mais rápido?',
      a: 'Sim. A porcentagem multiplica a taxa de reprodução: 200% corta a duração pela metade, 50% dobra. Uma música de três minutos a 80% dura três minutos e quarenta e cinco segundos, porque a duração é dividida pela porcentagem, e não multiplicada por ela.',
    },
    {
      q: 'Posso usar isto para casar duas músicas numa mixagem?',
      a: 'Sim, e é aqui que o campo de BPM ajuda. Descubra os dois andamentos com o detector de BPM, divida o alvo pela origem e use o resultado como porcentagem: uma faixa de 128 BPM levada para 124 BPM fica em 96,9%. O alinhamento dos tempos fortes ainda precisa ser feito depois, com a ferramenta de cortar áudio, mas o andamento se mantém a faixa inteira sem escorregar.',
    },
    {
      q: 'Por que o resultado às vezes soa meio “flanger”?',
      a: 'O esticamento funciona sobrepondo cópias do sinal. Quando duas cópias estão quase em fase, mas não exatamente, elas interferem de um jeito que varre o espectro. A busca de alinhamento remove a maior parte disso, procurando o ponto em que as formas de onda combinam melhor, mas não remove tudo em áudios com muitas notas ao mesmo tempo. Mudanças menores de andamento deixam menos interferência.',
    },
    {
      q: 'É o mesmo que mudar a velocidade com a preservação do tom ligada?',
      a: 'É o mesmo motor, apresentado de outro jeito. A ferramenta de mudar velocidade trabalha com multiplicadores e oferece os dois modos, com e sem o tom preso. Esta página trabalha em porcentagem, sempre preserva o tom e mostra o BPM, que é o número que músicos querem ver. Use a que combina com o jeito como você está pensando no problema.',
    },
  ],
  ui: {
    suffix: 'bpm',
    tempo: 'Andamento',
    tempoHint: 'O tom fica preso o tempo todo. Só o tempo se move.',
    tempoNum: 'Andamento em porcentagem do original',
    presets: 'Predefinições',
    presetPercent: '{n} por cento',
    presetOriginal: '100 por cento, o original',
    bpmLabel: 'BPM original (opcional)',
    bpmPlaceholder: 'ex.: 120',
    bpmEmpty: 'Digite o andamento original para ver em que BPM você vai tocar.',
    bpmBecomes: '{from} BPM vira {to} BPM.',
    newLength: 'Nova duração',
    lengthEmpty: 'Carregue um arquivo para ver a nova duração.',
    lengthUnchanged: 'Sem mudança, {time}.',
    lengthWas: 'Antes: {time}.',
    runLabel: 'Ouvir prévia do andamento',
    runBusy: 'Esticando',
    runHint:
      'Esticar o tempo é pesado, então o cálculo roda quando você pede, e não a cada movimento. O download funciona de qualquer jeito.',
    runDone: 'Pronto. A versão esticada tem um player próprio abaixo; o original continua acima.',
    previewLabel: 'Esticado',
    bandSpeech: 'a fala aguenta',
    bandMusic: 'seguro para música cheia',
    mapNow: 'Agora',
    mapAfter: 'Depois',
    mapStretch: 'Esticamento',
    mapQuality: 'qualidade',
    mapUnchanged: 'sem mudança',
    mapFlutter: 'atenção à ondulação aqui',
    mapClean: 'esticamento limpo',
  },
  prose: `<h2>Mudar o BPM de uma música para tocar junto</h2>
<p>Esta página muda o BPM e mantém o tom. Se você quer só acelerar ou desacelerar um áudio, com o tom subindo e descendo junto, use a ferramenta de <a href="/speed-changer">mudar a velocidade do áudio</a>. Se quer descobrir o BPM de uma música, use o <a href="/bpm-detector">detector de BPM</a>.</p>
<p>Tirar uma parte de ouvido a partir de uma gravação é um bom jeito de aprender, até o trecho ficar mais rápido do que as suas mãos. A solução óbvia, deixar a gravação mais lenta, antes queria dizer desacelerar a fita, e o tom caía junto. Um solo tocado a três quartos da velocidade numa fita chega cerca de cinco semitons abaixo. A digitação não bate mais com o que você ouve, o ouvido aprende os intervalos errados e você não consegue tocar junto num instrumento afinado.</p>
<p>Esticar o tempo preservando o tom resolve isso por completo. A gravação fica no tom original em qualquer andamento, então você pode guardar o metrônomo, tocar junto a 65% e subir conforme o trecho assenta. Tudo o que você aprende no andamento lento serve no andamento real, porque as notas nunca saíram do lugar.</p>
<p>A mesma coisa vale fora da sala de estudo. Uma trilha que precisa caber numa edição de vídeo pode ganhar ou perder alguns por cento sem ninguém ouvir que algo mudou. Dois takes gravados em dias diferentes, em andamentos um pouco diferentes, podem ser igualados. Uma amostra pode encaixar numa grade sem sair do acorde a que pertence.</p>
<h2>Como o esticamento é feito</h2>
<p>A técnica é a sobreposição com busca de semelhança, chamada de WSOLA. O áudio é cortado em janelas de cerca de 46 milissegundos, cada uma com fade in e fade out em formato de cosseno. Para desacelerar, as janelas são escritas mais afastadas do que foram lidas; para acelerar, mais próximas. Como cada janela ainda contém forma de onda real na frequência real, nada é transposto.</p>
<p>A dificuldade está nas emendas. Duas janelas coladas em fase aleatória se anulam ou se somam de um jeito que soa como um filtro passando pelo som. Por isso, antes de escrever cada janela, o algoritmo examina algumas posições de leitura próximas e escolhe aquela cuja forma de onda melhor continua o que já foi escrito. Essa busca é o motivo de o processamento levar um ou dois segundos, e é a diferença entre uma ferramenta de estudo que funciona e algo que soa como um CD riscado.</p>
<h2>Onde estão os limites</h2>
<p>Esticar é interpolar, e interpolação não inventa nada. Em mudanças moderadas, de uns 75% a 130%, há muito pouco a inventar e o resultado fica quase transparente. Indo além, o algoritmo precisa repetir ou descartar uma parte cada vez maior do material. Em sons longos isso não faz mal. Em ataques, faz: uma batida de caixa esticada por duas janelas chega duas vezes, de leve, e soa como algo mais macio, e não como uma batida dobrada.</p>
<p>Se você precisa de uma mudança muito grande e o tom não importa, use a ferramenta de mudar velocidade, porque uma reamostragem simples não tem artefatos em nenhuma razão. Se precisa mudar o tom e manter o tempo, use a ferramenta de <a href="/pitch-shifter">mudar o tom da música</a>. Esta página fica no meio: o tempo é o que precisa mudar, e o tom não pode sair do lugar.</p>`,
} satisfies ToolLocale<Ui>;
