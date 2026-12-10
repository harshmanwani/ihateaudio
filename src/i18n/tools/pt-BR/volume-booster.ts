import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/volume-booster.strings';

export default {
  slug: 'aumentar-volume-do-audio',
  name: 'Aumentar volume do áudio',
  title: 'Aumentar volume do áudio online grátis, MP3 e WAV',
  description:
    'Aumente o volume de um MP3 ou WAV em decibéis ou normalize pelo pico, com aviso de clipping. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Deixe um áudio mais alto e saiba antes se o ganho vai distorcer.',
  short: 'Aumente o volume de um áudio baixo em dB ou normalize o pico, sem distorção.',
  keywords: [
    'aumentar volume do áudio',
    'aumentar volume do audio',
    'aumentar volume mp3',
    'deixar áudio mais alto',
    'deixar audio mais alto',
    'amplificar áudio online',
    'amplificar audio',
    'aumentar som do audio',
  ],
  steps: [
    'Solte o arquivo baixo na página. Antes de você mexer em qualquer coisa, a ferramenta mede a amostra mais alta e mostra quanta margem ainda resta.',
    'Escolha um método: somar um número fixo de decibéis, ou normalizar para que o momento mais alto caia exatamente no nível que você escolher.',
    'Toque em reproduzir. O player toca a versão com o ganho aplicado, e não a original, então o que você ouve é o que vai baixar.',
    'Se o aviso de clipping aparecer, baixe o ganho na quantidade indicada ou mude para normalizar. Esse método mede antes e não tem como clipar.',
    'Escolha um formato de saída e baixe. O arquivo original no seu disco nunca é alterado.',
  ],
  faq: [
    {
      q: 'Quanto mais alto é +6 dB?',
      a: 'Exatamente o dobro da amplitude da onda, mas não o dobro do volume para o seu ouvido. O volume percebido dobra mais ou menos a cada 10 dB, então +6 dB é um aumento claro, não dramático. Se uma gravação mal se ouve, você normalmente precisa de +15 a +25 dB.',
    },
    {
      q: 'Por que a ferramenta avisa sobre clipping?',
      a: 'O áudio digital não consegue guardar um valor acima da escala cheia. Quando um ganho empurra amostras além desse ponto, elas são achatadas no teto, o que transforma ondas suaves em ondas quadradas e soa como estalo ou chiado. O aviso diz exatamente quantos decibéis você perderia, para você recuar essa quantidade.',
    },
    {
      q: 'Qual é a diferença entre aumentar e normalizar aqui?',
      a: 'Aumentar multiplica todas as amostras pelo mesmo valor fixo, seja qual for o conteúdo. Normalizar mede primeiro a amostra mais alta e aplica só o ganho necessário para levá-la ao alvo. Por isso nunca clipa, mas uma única batida solta pode limitar o nível da gravação inteira.',
    },
    {
      q: 'Continua baixo demais com o ganho no máximo. E agora?',
      a: 'Isso quer dizer que os picos já estão perto do teto, mesmo com o nível médio baixo. Uma voz que murmura e depois ri, por exemplo. O ganho não resolve isso, porque não sobra margem. Passe o áudio pelo compressor de voz para baixar os picos primeiro e depois aumente o volume.',
    },
    {
      q: 'Aumentar o volume também aumenta o chiado de fundo?',
      a: 'Sim, exatamente na mesma medida. O ganho é uma única multiplicação aplicada a tudo no arquivo, então a relação entre a voz e o chiado não muda nada. Se o ruído fica evidente depois do aumento, ele sempre esteve lá. Só estava abaixo da sua atenção.',
    },
    {
      q: 'Posso aumentar só um trecho do arquivo?',
      a: 'Nesta ferramenta, não. O ganho vale para o arquivo inteiro. Separe o trecho baixo com a ferramenta de cortar áudio, aumente aqui e junte de novo com a ferramenta de juntar áudios. Os links de sequência aparecem abaixo do botão de download, para você passar o arquivo direto para a próxima ferramenta.',
    },
    {
      q: 'Para qual alvo devo normalizar o pico?',
      a: 'Cerca de −1 dBFS é a escolha comum. Deixar um decibel de margem garante que, quando o arquivo for codificado em MP3 ou AAC depois, a reconstrução da onda pelo codificador ainda tenha para onde ir. A codificação com perdas pode empurrar os picos um pouco acima de onde estavam no original.',
    },
  ],
  ui: {
    suffix: 'mais-alto',
    title: 'Volume',
    titleHint: 'A prévia toca o áudio com o ganho, não o original.',
    method: 'Método',
    modeBoost: 'Aumentar em dB',
    modeNormalize: 'Normalizar pelo pico',
    boost: 'Ganho',
    boostAria: 'Ganho em decibéis',
    boostHint:
      'Valores negativos baixam o volume. +6 dB dobra a onda; +20 dB a multiplica por dez.',
    targetPeak: 'Pico alvo',
    targetAria: 'Pico alvo em dBFS',
    targetHint:
      'A amostra mais alta do arquivo vai exatamente para este nível. −1 dBFS deixa uma pequena margem para o codificador.',
    thisFile: 'Este arquivo',
    measuring: 'Medindo o nível de pico…',
    clipTitle: 'Este ganho vai clipar',
    meterNow: 'Agora',
    meterAfter: 'Depois',
    silence: 'silêncio',
    readout:
      'A amostra mais alta está em {level}, o que deixa {headroom} dB de margem antes de qualquer clipping.',
    noSignal: 'Este arquivo não tem sinal nenhum, então não há o que aumentar.',
    clipDetail:
      '{gain} coloca o pico mais alto em {level}, {over} dB acima do teto. Tudo o que passa de 0 dBFS é cortado em vez de guardado, então esses momentos vão estalar. Baixe o ganho para {safe} ou menos, ou mude para normalizar.',
  },
  prose: `<h2>O que um decibel acrescenta</h2>
<p>Esta página serve para aumentar o volume do áudio com um ganho que você escolhe. Se você precisa entregar o arquivo num nível de loudness (volume percebido) definido por uma plataforma, como Spotify ou um podcast, a ferramenta certa é <a href="/audio-normalizer">normalizar áudio</a>, que mede em LUFS.</p>
<p>Decibéis são uma proporção, não uma quantidade. Subir 6 dB dobra a amplitude da onda; subir 20 dB a multiplica por dez. O volume percebido anda bem mais devagar. Como regra geral, são precisos uns 10 dB para a maioria das pessoas dizer que um som ficou duas vezes mais alto. Então +3 dB é um ajuste discreto, +10 dB é uma mudança real de caráter, e se você precisa de +25 dB a gravação original estava quase em silêncio.</p>
<p>Níveis digitais são medidos em <strong>dBFS</strong>, decibéis em relação à escala cheia, e são sempre negativos ou zero. Zero não é um volume. É o teto, o maior número que o formato consegue guardar. Um arquivo cuja amostra mais alta marca −18 dBFS tem 18 dB de margem: você pode somar 18 dB antes de qualquer coisa encostar no teto, e cada decibel além disso começa a achatar o topo das ondas.</p>
<h2>Aumentar ou normalizar</h2>
<p>Somar uma quantidade fixa é fazer às cegas. Você manda a ferramenta multiplicar todas as amostras pelo mesmo número, e se isso termina bem depende só do que o arquivo já tinha. É a escolha certa quando você sabe o quanto falta, ou quando vários arquivos precisam do mesmo tratamento para manter os níveis na mesma relação entre si.</p>
<p>Normalizar mede antes. A ferramenta encontra a amostra mais alta, calcula a distância até o seu alvo e aplica exatamente esse ganho, nada mais. Não tem como clipar, porque a conta é feita em torno do pico. O ponto fraco é o inverso: um clique solto, uma cadeira arrastada ou uma porta batendo define o nível da gravação inteira, e todo o resto fica mais baixo do que precisava. Se um arquivo normalizado ainda soa fraco, encontre esse pico, corte ou abaixe, e normalize de novo.</p>
<h2>Quando mais ganho é a ferramenta errada</h2>
<p>O ganho não escolhe. Ele levanta a fala e o zumbido do ar-condicionado na mesma medida, então a relação entre os dois, que é o que importa de verdade, não muda. Uma gravação que soa baixa porque foi feita do outro lado da sala vira uma gravação mais alta de uma sala, não uma gravação mais próxima. Nenhum ganho desfaz a distância. Para o chiado, use a ferramenta de <a href="/noise-remover">remover ruído de fundo</a>.</p>
<p>O outro caso que o ganho não resolve é um arquivo com nível médio baixo mas picos já perto do teto: uma voz que cai para um murmúrio e depois ri. Não há margem para dar. Isso pede o <a href="/dynamic-compressor">compressor de voz</a> para baixar os picos antes que algum ganho sirva. E se o objetivo é um nível de entrega, e não simplesmente “mais alto”, normalize em LUFS, que mede o volume ao longo do programa inteiro em vez de olhar uma única amostra.</p>
<p>Todo o processamento acontece no seu navegador. O arquivo não é enviado para nenhum servidor, e o original no seu disco continua igual.</p>`,
} satisfies ToolLocale<Ui>;
