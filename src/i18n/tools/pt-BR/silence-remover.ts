import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/silence-remover.strings';

export default {
  slug: 'remover-silencio',
  name: 'Remover silêncio do áudio',
  title: 'Remover silêncio de áudio online: corte pausas grátis',
  description:
    'Remova o silêncio de áudio automaticamente: tire pausas longas de podcasts, aulas e entrevistas no navegador. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Tire as pausas longas de uma gravação e deixe só a fala.',
  short: 'Corte as pausas longas de podcasts, aulas e entrevistas de forma automática.',
  keywords: [
    'remover silêncio de áudio',
    'remover silencio de audio',
    'remover silêncio do áudio online',
    'cortar silêncio do áudio',
    'cortar silencio do audio online',
    'remover silêncio automático',
    'remover silencio audio automatico',
    'tirar pausas do áudio',
  ],
  steps: [
    'Solte a gravação na página. Ela é analisada ali mesmo, então uma entrevista de uma hora custa só o tempo de decodificar.',
    'Defina o limite, o nível abaixo do qual o áudio conta como silêncio. O resumo logo abaixo mostra na hora quantas pausas foram encontradas com essa configuração.',
    'Aumente a duração mínima da pausa até a ferramenta parar de cortar os respiros naturais entre as palavras, e aumente a margem até a fala parar de soar cortada nas emendas.',
    'Quando o resumo disser o que você espera, escolha um formato e clique em Baixar áudio sem pausas. O áudio que fica não é alterado: só as pausas somem.',
  ],
  faq: [
    {
      q: 'O que significa o número do limite?',
      a: 'É dBFS: decibéis relativos à escala máxima, em que 0 é o mais alto que um arquivo digital pode chegar e todo som real fica abaixo disso. Sua gravação tem um ruído de fundo (o nível da sala e do microfone quando ninguém está falando) e o limite precisa ficar acima dele. Uma sala silenciosa fica perto de -50 dBFS, um celular num café mais perto de -35.',
    },
    {
      q: 'Está cortando o começo das palavras. Como evito isso?',
      a: 'Aumente a margem. Consoantes como t, k e p começam quase sem energia antes do estouro, então um corte feito no instante exato em que o nível cruza o limite cai dentro da palavra. Uma margem de 0,08 segundo basta para a maioria das vozes. Use 0,15 para quem fala rápido ou microfones com muito chiado nos “s”.',
    },
    {
      q: 'Qual a diferença para um noise gate?',
      a: 'Um gate abaixa o volume nos trechos quietos mas mantém o tempo, então uma pausa de dois segundos continua com dois segundos, só que mais silenciosa. Esta ferramenta apaga a pausa, e o arquivo fica mais curto. Se você quer o silêncio mais baixo, e não removido, precisa de um gate, e não desta ferramenta.',
    },
    {
      q: 'Nada foi removido, mesmo com pausas óbvias.',
      a: 'Duas configurações precisam concordar para um trecho ser cortado: ele tem que ser mais baixo que o limite e durar pelo menos a pausa mínima. Se suas pausas têm um segundo e o mínimo é dois, nada se qualifica. Se o ruído da sala está em -40 e o limite em -50, também nada se qualifica. O resumo mostra qual das duas está falhando, porque informa o que foi encontrado antes de aplicar a margem.',
    },
    {
      q: 'Funciona com música?',
      a: 'Raramente, e quase nunca do jeito que você quer. Música tem cauda de reverb, um grave soando ou uma base sustentada que mantém o nível acima de qualquer limite razoável, então nada é detectado. Quando ela dispara (entre movimentos, ou numa gravação acústica bem esparsa) vai remover sem dó as pausas que o compositor escreveu. Para música, use a ferramenta de cortar áudio.',
    },
    {
      q: 'Remover o silêncio muda o tom ou a velocidade do que sobra?',
      a: 'Não. Nada é esticado nem reamostrado. O áudio que fica é copiado amostra por amostra, e os pedaços são emendados com um crossfade de cinco milissegundos, curto demais para ser ouvido e longo o bastante para as emendas não estalarem.',
    },
    {
      q: 'Isso tira o chiado de fundo?',
      a: 'Não. Chiado não é silêncio, é um sinal contínuo, e esta ferramenta só apaga tempo. O que ela faz é remover os trechos em que só se ouve o chiado, o que deixa uma gravação ruidosa com cara de mais limpa sem tocar no ruído. Para reduzir o chiado de verdade, use uma redução de ruído, ou um filtro passa-alta se o problema é um ronco grave.',
    },
  ],
  ui: {
    suffix: 'sem-pausas',
    action: 'Baixar áudio sem pausas',
    detection: 'Detecção',
    detectionHint: 'Um trecho só é cortado se for baixo o bastante e longo o bastante.',
    threshold: 'Conta como silêncio abaixo de',
    thresholdNum: 'Limite de silêncio em decibéis relativos à escala máxima',
    minGap: 'Duração mínima da pausa',
    minGapNum: 'Duração mínima da pausa em segundos',
    pad: 'Margem mantida de cada lado',
    padNum: 'Margem mantida de cada lado de uma pausa, em segundos',
    thresholdLine: '{threshold} dB: tudo abaixo desta linha é candidato',
    noneFound:
      'Nenhum trecho é ao mesmo tempo mais baixo que {threshold} dB e mais longo que {min} s. Suba o limite em direção a -20 dB ou diminua a pausa mínima.',
    gapsOne: '{n} pausa',
    gapsOther: '{n} pausas',
    allKept:
      'Detecção: {gaps}, mas a margem é larga o bastante para manter tudo. Diminua a margem para começar a remover tempo.',
    result:
      'Destacado na forma de onda: {gaps}. Saem cerca de {removed} ({share}% do arquivo) e ficam {left} de {total}.',
  },
  prose: `<h2>O que a ferramenta chama de silêncio</h2>
<p>Silêncio numa gravação quase nunca é silêncio. Até uma sala tratada tem ruído de fundo: o ruído próprio do microfone, o ar-condicionado, o trânsito do outro lado da parede. O trecho que você chama de “nada” ainda carrega sinal. Por isso o controle é um limite e não um interruptor. O arquivo é medido em janelas de 20 milissegundos, o nível RMS de cada janela é comparado com o seu número, e tudo o que fica abaixo vira candidato a remoção. Se você quer reduzir o chiado em vez de tirar pausas, a ferramenta certa é <a href="/noise-remover">remover ruído de fundo</a>.</p>
<p>Vinte milissegundos é uma escolha pensada. Janelas mais curtas tropeçariam nos momentos em que uma onda normal passa por zero, o que acontece centenas de vezes por segundo numa fala comum. Janelas mais longas borrariam uma respiração real e deixariam passar. Com 20 ms a medição acompanha o contorno do som, não cada ciclo, e é isso que o ouvinte escuta.</p>
<p>A segunda condição, a duração mínima da pausa, é o que separa uma pausa de um ritmo. Uma fala normal tem dezenas de silêncios de menos de 200 milissegundos por minuto, entre palavras e dentro das consoantes, e remover esses silêncios faz a pessoa soar como uma gravação tocada errado. Uma pausa mínima por volta de 0,4 segundo ignora o ritmo da fala e pega só as pausas que um ouvinte também notaria.</p>
<h2>Por que a margem importa mais do que parece</h2>
<p>Quando um trecho é removido, o corte é puxado para dentro pela margem nas duas pontas, então um pouco do silêncio fica. Isso não é gentileza, é a correção de um defeito específico. Consoantes como p, t, k e s começam com uma aproximação de pouquíssima energia antes do estouro, e um corte feito exatamente onde o nível cruza o limite fatia essa aproximação. Parece que a pessoa está sendo interrompida pela própria gravação.</p>
<p>A margem também protege a cadência natural da fala. Tirar cada milissegundo de silêncio produz alguém que nunca respira, e isso cansa o ouvinte muito antes de ele saber dizer por quê. Deixar de 80 a 150 milissegundos de cada lado mantém a sensação de pausa e tira a duração dela.</p>
<h2>Quando não usar</h2>
<p>Em tudo em que o silêncio faz parte do conteúdo. A música usa pausas como estrutura, e uma ferramenta que não distingue uma pausa escrita de um silêncio acidental achata a peça. Para música, prefira <a href="/audio-trimmer">cortar áudio</a> à mão. Gravações que servem de prova ou de registro de uma reunião não deveriam perder tempo nenhum. A edição fica invisível no resultado, e o problema é exatamente esse.</p>
<p>E se o objetivo é um arquivo menor, não um áudio mais enxuto, este é um caminho ineficiente. Tirar 90 segundos de silêncio de um episódio de 40 minutos economiza uns 3 por cento do arquivo. Baixar o bitrate ou converter para um formato mais eficiente com a ferramenta de <a href="/audio-compressor">comprimir áudio</a> economiza muito mais, e não muda a edição.</p>`,
} satisfies ToolLocale<Ui>;
