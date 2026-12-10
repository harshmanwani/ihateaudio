import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-normalizer.strings';

export default {
  slug: 'normalizar-audio',
  name: 'Normalizar áudio',
  title: 'Normalizar áudio online grátis em LUFS para Spotify',
  description:
    'Normalize áudio em LUFS para Spotify, YouTube, podcasts ou EBU R128, com teto de true peak. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Leve qualquer arquivo ao nível de loudness que a plataforma espera, sem mexer na dinâmica.',
  short: 'Normalize um áudio para −14 LUFS, −16 LUFS ou o alvo que você precisar.',
  keywords: [
    'normalizar áudio',
    'normalizar audio',
    'normalizar volume mp3',
    'normalizar áudio online grátis',
    'normalizar áudio em LUFS',
    'normalizar volume spotify',
    'normalizar audio online',
    'lufs spotify',
  ],
  steps: [
    'Solte o arquivo na página. Ele é medido na hora com o algoritmo ITU-R BS.1770-4, e o painel mostra o loudness integrado, a faixa de loudness e o true peak.',
    'Escolha a plataforma para a qual você vai entregar, ou defina um alvo em LUFS à mão se estiver seguindo uma especificação própria.',
    'Deixe o teto de true peak em −1 dBTP, a não ser que tenha um motivo. Ele protege contra picos entre amostras que só aparecem depois que o arquivo é codificado.',
    'Leia a linha de resumo. Ela informa o ganho exato que vai ser aplicado e avisa com clareza quando o teto impede de chegar ao alvo.',
    'Clique em Baixar normalizado. Normalizar aplica um único ganho fixo ao arquivo inteiro, então o equilíbrio e a dinâmica da gravação ficam intactos.',
  ],
  faq: [
    {
      q: 'O que o LUFS mede?',
      a: 'O loudness (volume percebido) médio do programa inteiro, ponderado para se parecer com a audição humana, e não com a tensão elétrica bruta. O sinal passa por um filtro de ponderação K, é dividido em blocos de 400 ms que se sobrepõem, e os blocos silenciosos são descartados para que pausas e fade outs não puxem o número para baixo. O resultado é um único número que acompanha o quanto algo soa alto.',
    },
    {
      q: 'Qual alvo devo usar?',
      a: 'Música para Spotify, Apple Music, YouTube, Amazon Music ou Tidal pede −14 LUFS. Podcasts pedem −16 LUFS. Transmissão sob a EBU R128 pede −23 LUFS. Se você não tem certeza e o arquivo vai para a internet, −14 LUFS com teto de −1 dBTP é o padrão seguro.',
    },
    {
      q: 'O que acontece se eu entregar algo mais alto que o alvo?',
      a: 'A plataforma abaixa. Todo serviço grande mede o arquivo quando ele chega e aplica um ganho fixo na reprodução, então um master a −8 LUFS toca exatamente no mesmo volume que um a −14 LUFS. A única diferença é que você sacrificou faixa dinâmica para chegar a −8 e não recebeu nada em troca.',
    },
    {
      q: 'Por que a ferramenta aplicou menos ganho do que o alvo pedia?',
      a: 'Porque o teto de true peak chegou antes. Levar um arquivo baixo mas cheio de picos a −14 LUFS pode empurrar os picos acima de 0 dBTP, então o ganho é limitado ao que mantém o arquivo abaixo do teto, e o resumo diz onde ele realmente ficou. Se você precisa do ganho todo, comprima ou limite os picos primeiro e normalize depois.',
    },
    {
      q: 'O que é true peak, e por que ele é maior que o pico que meu editor mostra?',
      a: 'O seu editor geralmente mostra o pico de amostra: o maior valor guardado. O true peak estima a onda entre as amostras, que um conversor digital-analógico reconstrói e que pode subir acima de todas as amostras usadas para construí-la. Esta ferramenta faz sobreamostragem de quatro vezes para encontrá-lo, e por isso um arquivo que parece seguro a −0,2 dBFS pode marcar +0,3 dBTP.',
    },
    {
      q: 'Normalizar muda a dinâmica da minha gravação?',
      a: 'Não. A normalização de loudness é uma única multiplicação aplicada igualmente a todas as amostras, então a diferença entre os momentos mais altos e mais baixos continua exatamente a mesma. O que muda a dinâmica é a compressão, que é outra ferramenta. A faixa de loudness que o painel mostra antes continua igual depois.',
    },
    {
      q: 'É a mesma medição que as plataformas usam?',
      a: 'É o mesmo padrão: ITU-R BS.1770-4, com ponderação K, blocos de 400 ms com 75 por cento de sobreposição, e os dois limiares, o absoluto de −70 LUFS e o relativo de −10 LU. As leituras devem ficar a poucos décimos de LU de qualquer medidor que siga a norma. O true peak aqui usa sobreamostragem de 4×, enquanto alguns medidores usam 8×, então esse valor pode variar um ou dois décimos.',
    },
  ],
  ui: {
    suffix: 'normalizado',
    action: 'Baixar normalizado',
    title: 'Medido',
    titleHint: 'ITU-R BS.1770-4, o mesmo algoritmo que as plataformas usam.',
    tableCaption: 'Medições de loudness do arquivo carregado',
    colMeasurement: 'Medição',
    colValue: 'Valor',
    colMeaning: 'O que ela diz',
    integrated: 'Loudness integrado',
    integratedMeaning: 'O quanto o arquivo inteiro soa alto',
    range: 'Faixa de loudness',
    rangeMeaning: 'O quanto o nível varia ao longo dele',
    truePeak: 'True peak',
    truePeakMeaning: 'O ponto mais alto depois da reconstrução',
    samplePeak: 'Pico de amostra',
    samplePeakMeaning: 'O maior valor de fato guardado',
    platform: 'Plataforma',
    presetSpotify: 'Spotify, −14 LUFS',
    presetApple: 'Apple Music, −14 LUFS',
    presetYoutube: 'YouTube, −14 LUFS',
    presetAmazon: 'Amazon Music, −14 LUFS',
    presetTidal: 'Tidal, −14 LUFS',
    presetPodcast: 'Podcasts, Apple e Spotify, −16 LUFS',
    presetAes: 'Recomendação AES para streaming, −16 LUFS',
    presetEbu: 'Transmissão, EBU R128, −23 LUFS',
    presetCustom: 'Alvo personalizado',
    platformHint: 'Escolher uma plataforma define o alvo e o teto de pico dela.',
    targetLoudness: 'Loudness alvo',
    targetAria: 'Loudness alvo em LUFS',
    ceiling: 'Teto de true peak',
    ceilingAria: 'Teto de true peak em dBTP',
    ceilingHint: 'O ganho para aqui, mesmo que o alvo não seja alcançado.',
    planTitle: 'O que vai ser aplicado',
    waiting: 'Esperando um arquivo.',
    limitedTitle: 'O teto de pico limitou o ganho',
    markBroadcast: 'Transmissão',
    markPodcast: 'Podcast',
    markStreaming: 'Streaming',
    axisLoudness: 'Loudness',
    axisTruePeak: 'True peak',
    axisCeiling: 'teto',
    short: 'faltam {n} LU',
    measuringLoudness: 'Medindo o loudness',
    measuringPlan: 'Medindo o arquivo. O ganho é calculado a partir disso.',
    silent: 'Este arquivo está em silêncio, então não há o que normalizar.',
    plan:
      '{gain} de ganho, levando o arquivo a {level} com true peak de {peak}. A faixa de loudness de {range} LU não muda: é um único ganho fixo, não compressão.',
    limitedDetail:
      'Chegar a {target} exige {wanted}, o que colocaria o true peak em {peak}, acima do seu teto. Só {applied} é aplicado, então o arquivo termina {short} LU abaixo do alvo. Para conseguir o resto, comprima ou limite os picos primeiro e normalize de novo.',
  },
  prose: `<h2>O que o loudness integrado mede</h2>
<p>Normalizar áudio, aqui, é levar o arquivo inteiro a um nível de loudness (volume percebido) medido em LUFS. Se você só quer deixar um arquivo mais alto em alguns decibéis, use <a href="/volume-booster">aumentar volume do áudio</a>. Se quer apenas medir, sem alterar nada, use o <a href="/loudness-meter">medidor de LUFS</a>.</p>
<p>LUFS quer dizer Loudness Units relative to Full Scale, e o valor que esta ferramenta mostra é <strong>integrado</strong>: um único número para o programa inteiro, da primeira à última amostra. Ele vem do algoritmo ITU-R BS.1770-4, que faz três coisas que um medidor de nível comum não faz. Aplica a ponderação K, um par de filtros que corta o grave profundo e realça a região de presença, porque um ronco de 40 Hz e uma voz em 3 kHz com o mesmo nível elétrico soam muito diferentes para uma pessoa. Trabalha em blocos de 400 milissegundos que se sobrepõem, em vez de instante a instante. E descarta: blocos abaixo de −70 LUFS saem da conta, e depois saem também os blocos mais de 10 LU abaixo da média do que sobrou, para que as pausas entre frases e o fade final não puxem o número para baixo.</p>
<p>Esse descarte é o motivo de o loudness integrado acompanhar o que as pessoas dizem ouvir, e de ter substituído a normalização por pico em todo lugar que importa. Um medidor de pico descreve uma amostra, o instante mais alto num arquivo de quarenta milhões, e não diz nada sobre o resto. Duas faixas podem ter pico em −0,1 dBFS, uma sendo um master pop muito limitado e a outra um piano solo, e ainda assim soar 12 LU diferentes. Quando os serviços começaram a tocar material de milhares de fontes em sequência, igualar picos deixou de ser útil.</p>
<h2>Por que entregar mais alto que o alvo não ganha nada</h2>
<p>Toda plataforma grande mede o arquivo quando ele chega e aplica um ganho fixo na reprodução para que ele caia no alvo dela. Entregue um master a −8 LUFS a um serviço que mira −14 e ele não vai tocar 6 dB mais alto que os outros; vai tocar a −14, com 6 dB de atenuação. Tudo aquilo de que você abriu mão para chegar a −8, os transientes que o limitador tirou, a faixa dinâmica que a compressão apagou, foi embora e não comprou nada. Sobra uma versão mais achatada e cansativa da sua própria mixagem, tocando no mesmo volume da versão que você não espremeu.</p>
<p>O contrário é mais seguro do que a maioria imagina. As plataformas também sobem material baixo, embora várias se recusem a subir uma faixa quando isso empurraria o true peak acima do teto delas. É exatamente o caso que esta ferramenta informa: quando o teto interrompe o ganho, o arquivo fica abaixo do alvo de propósito, e a plataforma termina o trabalho na reprodução.</p>
<h2>True peak e pico de amostra</h2>
<p>Um arquivo digital guarda amostras, não uma onda. A onda é o que um conversor reconstrói entre essas amostras no caminho para o alto-falante, e essa reconstrução pode passar da amostra mais alta usada para construí-la. Um arquivo cujo maior valor guardado marca −0,2 dBFS pode chegar a +0,4 dBTP na reprodução, e um codificador com perdas empurra ainda mais, porque MP3 e AAC não decodificam exatamente as amostras que receberam. Esta ferramenta faz sobreamostragem de quatro vezes para estimar o pico entre amostras. Manter o teto em −1 dBTP custa um decibel que ninguém vai ouvir e evita a distorção que, de outro modo, só aparece depois da codificação, no player de outra pessoa. Tudo acontece no seu navegador, sem enviar o arquivo.</p>`,
} satisfies ToolLocale<Ui>;
