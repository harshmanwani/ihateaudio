import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/loudness-meter.strings';

export default {
  slug: 'medidor-de-lufs',
  name: 'Medidor de LUFS',
  title: 'Medidor de LUFS online grátis: loudness e true peak',
  description:
    'Meça o loudness integrado em LUFS, o true peak e a faixa de loudness no navegador. Grátis, sem cadastro e sem enviar o arquivo para nenhum servidor.',
  tagline: 'Veja quantos LUFS seu arquivo tem e o que Spotify, YouTube e Apple vão fazer com ele.',
  short: 'Meça LUFS, true peak e faixa de loudness e compare com cada plataforma.',
  keywords: [
    'medidor de LUFS',
    'medidor de lufs online',
    'medir LUFS online',
    'medir lufs',
    'loudness meter',
    'lufs spotify',
    'lufs youtube',
    'true peak',
  ],
  steps: [
    'Solte o arquivo na página. A medição começa sozinha assim que o áudio é decodificado e leva um ou dois segundos para uma música inteira.',
    'Leia primeiro o loudness integrado. Esse número em LUFS é o que toda plataforma de streaming compara com a própria meta, e é ele que decide se o seu arquivo vai ser abaixado.',
    'Confira o true peak. Se ele passar de -1 dBTP, o arquivo pode distorcer quando for codificado em MP3 ou AAC, mesmo que nunca tenha distorcido no seu editor.',
    'Compare a tabela com a plataforma onde você vai publicar e use o normalizador de áudio para levar o arquivo até essa meta, mantendo o pico abaixo do limite.',
  ],
  faq: [
    {
      q: 'O que é LUFS, e por que não usar dB simplesmente?',
      a: 'LUFS é o loudness (volume percebido) ponderado pelo jeito que a audição humana funciona, medido como média do programa inteiro, com o silêncio descartado para que as pausas não puxem a leitura para baixo. Uma leitura de pico em dB só diz a altura da amostra mais alta, e isso tem pouca relação com o quanto algo soa alto. Dois arquivos podem ter o mesmo pico de 0 dBFS e uma diferença de 12 LUFS.',
    },
    {
      q: 'Por que minha DAW mostra um número um pouco diferente?',
      a: 'Quase sempre por causa do gate ou de uma janela de medição diferente. Este medidor segue a ITU-R BS.1770-4 com os dois gates (o absoluto em -70 LUFS e o relativo 10 LU abaixo da média sem gate), que é o que Spotify, YouTube e as hospedagens de podcast usam. Um medidor sem o gate relativo lê mais baixo em material com trechos silenciosos. Diferenças abaixo de uns 0,3 LU são normais e não têm importância.',
    },
    {
      q: 'O true peak está mais alto que o pico de amostra. É um erro?',
      a: 'Não, e esse é justamente o motivo de o true peak existir. O áudio digital guarda amostras separadas, mas a reprodução reconstrói uma curva contínua que passa por elas, e essa curva pode subir acima de todas as amostras. Este medidor faz sobreamostragem de quatro vezes para estimar o pico reconstruído. Um arquivo com pico de amostra de 0,0 dBFS e true peak de +0,8 dBTP vai distorcer em alguns aparelhos.',
    },
    {
      q: 'O que é a faixa de loudness (loudness range) e quanto a minha deveria ter?',
      a: 'A faixa de loudness, em LU, é a distância entre as partes baixas e altas do programa, medida do percentil 10 ao 95 de blocos de três segundos. Não existe valor certo, só valores errados para um contexto: um master de pop atual fica em torno de 3 a 6 LU, um podcast em torno de 5 a 8, gravações de orquestra acima de 15. Um podcast com faixa de 18 LU é impossível de ouvir no carro.',
    },
    {
      q: 'Mais alto é melhor?',
      a: 'Não desde que a normalização virou padrão. Se você masteriza quatro decibéis acima da meta, a plataforma abaixa o arquivo quatro decibéis na reprodução, e tudo o que você conseguiu foi esmagar a dinâmica sem ganhar nada em volume percebido. O que vale evitar é ficar muito abaixo da meta no YouTube, que abaixa arquivos altos mas nunca sobe os baixos.',
    },
    {
      q: 'Ele mede o arquivo inteiro ou só uma parte?',
      a: 'O arquivo inteiro, que é o que loudness integrado significa. Blocos mais baixos que os gates ficam fora da média, então um silêncio longo no começo ou um fade out no fim não distorcem o resultado. A faixa de loudness e os dois picos também são medidos no arquivo inteiro.',
    },
    {
      q: 'Meu arquivo aparece como silencioso ou sem número.',
      a: 'Isso acontece quando todos os blocos de 400 ms ficam abaixo do gate absoluto de -70 LUFS. O arquivo é realmente silencioso ou tão baixo que não dá para distinguir do silêncio. Olhe a forma de onda acima da leitura. Se ela estiver reta, o que falhou foi a gravação, não a medição.',
    },
  ],
  ui: {
    suffix: 'medido',
    integratedLabel: 'Loudness integrado',
    integratedNote: 'Média com gate em todo o arquivo',
    rangeLabel: 'Faixa de loudness',
    rangeNote: 'Distância entre os trechos baixos e altos',
    truePeakLabel: 'True peak',
    truePeakNote: 'Pico reconstruído, sobreamostragem de 4x',
    samplePeakLabel: 'Pico de amostra',
    samplePeakNote: 'A maior amostra do arquivo',
    ebuName: 'EBU R128 (rádio e TV)',
    overTime: 'Loudness ao longo do tempo',
    momentary: 'Momentâneo',
    integrated: 'Integrado',
    peakTitle: 'O true peak está acima de -1 dBTP',
    platform: 'Plataforma',
    target: 'Meta',
    difference: 'Diferença',
    whatHappens: 'O que acontece com o seu arquivo',
    waiting: 'Esperando uma medição',
    linksBefore: 'Para levar o arquivo a qualquer uma dessas metas mantendo o true peak abaixo do limite, use o',
    normalizerLink: 'normalizador de áudio',
    linksMiddle:
      '. Ele aplica a mesma medição BS.1770 no sentido inverso. A referência completa, com os limites de pico e o que cada serviço faz com arquivos fora da meta, está na página',
    targetsLink: 'Metas de loudness',
    linksAfter: 'do site.',
    verdictNone: 'Nada mensurável neste arquivo.',
    verdictOn: 'Na meta. Nada para mudar.',
    verdictLoud: '{lu} LU alto demais. A normalização na reprodução vai abaixar o arquivo nessa medida.',
    verdictQuiet: '{lu} LU mais baixo que a meta. Alguns serviços sobem o volume, outros não.',
    markSpotify: 'Spotify, YouTube',
    markApple: 'Apple, podcasts',
    markEbu: 'EBU R128',
    measuringLoudness: 'Medindo o loudness',
    peakBody:
      'A forma de onda reconstruída chega a {peak} dBTP, acima do limite de -1 dBTP que toda plataforma de streaming pede. Ela pode sobreviver como WAV e ainda assim distorcer depois de codificada em MP3 ou AAC. Normalizar com um limite de pico resolve.',
    captionFlat:
      'O nível quase não se move (faixa de {lu} LU), então o valor integrado descreve o arquivo inteiro. Isso é típico de uma faixa masterizada ou muito comprimida.',
    captionWide:
      'O nível varia muito (faixa de {lu} LU). O valor integrado é uma média de trechos bem diferentes, então normalizar para uma meta ainda vai deixar as partes altas e baixas muito distantes.',
    captionMid:
      'Uma faixa de {lu} LU: algum movimento entre os trechos, o que é normal em música que não foi achatada.',
  },
  prose: `<h2>O que o loudness integrado mede de verdade</h2>
<p>Este medidor de LUFS só mede: ele não muda nada no arquivo. Para ajustar o volume até uma meta, use o <a href="/audio-normalizer">normalizador de áudio</a>, que usa a mesma medição. As metas de cada serviço estão na página de <a href="/loudness-targets">metas de loudness</a>.</p>
<p>Medidores de pico respondem a uma pergunta que ninguém faz. Saber que a maior amostra de um arquivo chegou a -0,1 dBFS diz quase nada sobre o quanto ele soa alto, porque o loudness depende da energia ao longo do tempo e de quais frequências carregam essa energia. Uma faixa cheia de grave e outra brilhante podem ter o mesmo pico e uma diferença de quatro decibéis para o ouvido.</p>
<p>A ITU-R BS.1770 resolve isso em três etapas. Primeiro aplica a ponderação K: um filtro de agudos que imita o efeito da cabeça humana num campo sonoro, seguido de um passa-altas que descarta ronco, que não contribui para o volume percebido. Depois mede a energia média quadrática em blocos de 400 milissegundos com 75 por cento de sobreposição. Por fim aplica os gates: blocos abaixo de -70 LUFS saem como silêncio, e blocos mais de 10 LU abaixo da média do que sobrou também saem.</p>
<p>Esse segundo gate é o que as pessoas esquecem quando programam o próprio medidor. Sem ele, uma faixa com estrofes longas e baixas lê muito mais baixo do que soa, e normalizar pelo valor sem gate deixa os trechos altos desconfortáveis. O resultado com gate é o que Spotify, YouTube, Apple e as hospedagens de podcast calculam, e por isso é o que esta página mostra.</p>
<h2>Dois picos, e a distância entre eles</h2>
<p>O pico de amostra é o maior valor absoluto guardado no arquivo. O true peak é uma estimativa do maior valor que o sinal atinge depois que um conversor reconstrói a forma de onda contínua que passa por essas amostras, e essa curva pode ultrapassar todas elas. A sobreamostragem de quatro vezes, usada aqui, pega a maior parte da diferença.</p>
<p>Essa distância importa porque é dela que vem a distorção sem explicação. Um master que mostra exatamente 0,0 dBFS no editor pode medir +0,9 dBTP, distorcer no conversor de um celular e distorcer mais ainda depois que um codificador MP3 ou AAC mexe na forma de onda. A compressão com perdas não preserva picos. Ela preserva o som, e a saída decodificada muitas vezes passa da entrada em meio decibel ou mais. Por isso toda meta de plataforma pede um limite abaixo de zero, normalmente -1 dBTP, e esse limite é uma proteção, não um capricho.</p>
<h2>Como ler a tabela de comparação</h2>
<p>A coluna de diferença é o seu loudness medido menos a meta da plataforma. Um número positivo quer dizer que o arquivo está mais alto do que a plataforma quer, e a normalização na reprodução vai abaixá-lo nessa medida. Nada se estraga quando isso acontece. Mas se você comprimiu muito para chegar a esse nível, abriu mão de dinâmica e não recebeu nada em troca.</p>
<p>Um número negativo quer dizer que o arquivo está mais baixo que a meta. O que acontece depois depende do serviço. O Spotify sobe faixas baixas, mas só para quem usa a opção “Alto”. O YouTube nunca sobe nada, então ficar abaixo da meta lá custa volume de verdade em relação ao resto da plataforma. Com até meio decibel para mais ou para menos, não há nada para corrigir nem diferença audível para ganhar.</p>`,
} satisfies ToolLocale<Ui>;
