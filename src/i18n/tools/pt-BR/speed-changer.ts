import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/speed-changer.strings';

export default {
  slug: 'mudar-velocidade-do-audio',
  name: 'Mudar a velocidade do áudio',
  title: 'Mudar velocidade do áudio online: acelerar ou desacelerar',
  description:
    'Acelere ou desacelere um áudio de 0,25x a 4x, mudando ou mantendo o tom original. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Acelere ou desacelere qualquer gravação e escolha se o tom acompanha ou não.',
  short: 'Acelere ou desacelere um áudio, com ou sem mudança de tom.',
  keywords: [
    'mudar velocidade do áudio',
    'mudar velocidade do audio',
    'acelerar áudio',
    'acelerar audio',
    'desacelerar áudio',
    'desacelerar audio online',
    'aumentar velocidade do áudio online',
    'diminuir velocidade do audio',
  ],
  steps: [
    'Solte um arquivo de áudio na página ou clique para escolher. O arquivo é decodificado pelo seu navegador e nunca sai do seu aparelho.',
    'Ajuste a velocidade com o controle deslizante ou toque numa predefinição. A nova duração muda enquanto você mexe, então dá para mirar uma duração exata.',
    'Decida o que acontece com o tom. Com “Manter o tom original” desligado, a gravação inteira sobe ou desce como um disco tocado na rotação errada; com a opção ligada, o tom fica onde está.',
    'Ouça o resultado abaixo dos controles. Mudanças de velocidade simples têm prévia na hora; o modo que mantém o tom é processado quando você baixa, porque exige muito mais cálculo.',
    'Escolha um formato e clique em Baixar. O nome do arquivo registra a velocidade escolhida, então 1,5x é salvo como musica-1-5x.mp3.',
  ],
  faq: [
    {
      q: 'O que “Manter o tom original” muda de fato?',
      a: 'Com a opção desligada, a ferramenta faz uma reamostragem: lê as mesmas amostras numa taxa diferente, então todas as frequências do arquivo mudam na mesma proporção. Com a opção ligada, ela faz um esticamento de tempo: corta o áudio em janelas de 46 ms que se sobrepõem e as remonta com um novo espaçamento, então o número de ciclos por segundo nunca muda. Mesma velocidade, dois sons completamente diferentes.',
    },
    {
      q: 'Por que a voz fica fina, de esquilo, quando eu acelero?',
      a: 'Porque uma mudança de velocidade simples multiplica todas as frequências pelo fator de velocidade. A 1,5x, uma voz de 200 Hz vai para 300 Hz, um salto de uns sete semitons, e os formantes da voz (as ressonâncias que fazem uma voz soar como saída de uma garganta de tamanho humano) sobem junto. O ouvido interpreta isso como uma cabeça menor. Ligar a opção de manter o tom deixa os formantes onde estão.',
    },
    {
      q: 'Até onde posso mudar a velocidade antes de soar mal?',
      a: 'A mudança simples continua limpa em qualquer proporção; só soa mais aguda ou mais grave. O esticamento com o tom mantido é o mais sensível. A fala aguenta mais ou menos de 0,6x a 1,8x sem problema. Música densa com transientes fortes começa a ganhar um leve tremido acima de uns 1,4x ou abaixo de uns 0,75x, porque a sobreposição precisa reutilizar ou descartar mais material nessas proporções.',
    },
    {
      q: 'Mudar a velocidade muda o tamanho do arquivo?',
      a: 'Muda com a nova duração, e não com o número da velocidade. A 2x o arquivo fica com mais ou menos metade da duração e metade do tamanho no mesmo bitrate; a 0,5x ele dobra. A estimativa na barra de exportação usa a duração original, então trate-a como aproximada até o arquivo ficar pronto.',
    },
    {
      q: 'Consigo fazer um trecho ter uma duração exata?',
      a: 'Sim, com uma conta. Divida a duração atual pela duração que você quer e use o resultado como velocidade. Uma gravação de 3:20 que precisa caber em 3:00 pede 200 / 180, cerca de 1,11x. Digite o valor no campo numérico em vez de arrastar, e confira a nova duração mostrada abaixo do controle.',
    },
    {
      q: 'Por que o modo que mantém o tom demora mais?',
      a: 'A reamostragem é uma única passada de interpolação sobre as amostras. O esticamento de tempo faz uma busca de semelhança para cada janela de saída, comparando milhares de posições possíveis para achar a que continua a onda de forma mais suave. É isso que impede o resultado de soar metálico, e custa talvez um ou dois segundos por minuto de áudio estéreo.',
    },
    {
      q: 'Posso usar isto num vídeo?',
      a: 'Não diretamente; esta página trabalha só com áudio. Passe o vídeo antes pela ferramenta de extrair áudio de vídeo, mude a velocidade aqui e junte de novo no seu editor. Lembre que um áudio acelerado não vai mais bater com a imagem, a não ser que o vídeo seja ajustado pelo mesmo fator.',
    },
  ],
  ui: {
    suffix: 'velocidade',
    speed: 'Velocidade',
    speedHint: '1x é o original. Abaixo de 1 é mais lento, acima de 1 é mais rápido.',
    playbackSpeed: 'Velocidade de reprodução',
    playbackSpeedNum: 'Multiplicador da velocidade de reprodução',
    presets: 'Predefinições',
    presetHalf: 'Metade da velocidade',
    presetThreeQuarter: 'Três quartos da velocidade',
    presetOriginal: 'Velocidade original',
    presetOneQuarter: 'Uma vez e um quarto a velocidade',
    presetOneHalf: 'Uma vez e meia a velocidade',
    presetDouble: 'Dobro da velocidade',
    pitch: 'Tom',
    keepPitch: 'Manter o tom original',
    pitchOff: 'Desligado: o tom sobe e desce com a velocidade, como num disco.',
    pitchOn: 'Ligado: o tom é mantido. Processado ao baixar, sem prévia.',
    newLength: 'Nova duração',
    lengthEmpty: 'Carregue um arquivo para ver a nova duração.',
    lengthUnchanged: 'Sem mudança, {time}.',
    lengthWas: 'Antes: {time}.',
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
    noChange: 'sem mudança',
    intervalUp: '{interval} acima',
    intervalDown: '{interval} abaixo',
    octavesUp: '{n} oitavas acima',
    octavesDown: '{n} oitavas abaixo',
    semitones: '{n} semitons',
    mapNow: 'Agora',
    mapAfter: 'Depois',
    mapSame: 'igual',
    mapOctave: '{n} oit.',
    mapHeld: 'mantido',
    mapWouldHaveBeen: 'seria {pitch}',
  },
  prose: `<h2>Duas formas diferentes de mudar a velocidade</h2>
<p>Esta página serve para mudar a velocidade do áudio: acelerar ou desacelerar uma gravação inteira. Se você quer mudar o BPM de uma música sem mexer no tom, a ferramenta feita para isso é <a href="/tempo-changer">mudar o BPM sem mudar o tom</a>, que usa o mesmo motor de esticamento expresso em porcentagem.</p>
<p>Um controle de velocidade parece uma configuração só, mas por baixo há duas operações sem relação entre si, e elas soam completamente diferentes.</p>
<p>A primeira é a <strong>reamostragem</strong>. As amostras são lidas numa taxa diferente daquela em que foram gravadas, exatamente como tocar a 45 rpm um disco feito para 33. Tudo no arquivo se move junto: a 2x, todas as frequências dobram, o que é uma subida de exatamente uma oitava. A 1,5x, o tom sobe cerca de sete semitons, uma quinta justa. Nada é inventado ou jogado fora, então o resultado é matematicamente limpo em qualquer proporção. Ele só soa como outra gravação.</p>
<p>A segunda é o <strong>esticamento de tempo</strong>. O áudio é cortado em janelas de cerca de 46 milissegundos que se sobrepõem e é remontado com um novo espaçamento: mais juntas para acelerar, mais afastadas para desacelerar. Como cada janela ainda contém a onda original na frequência original, o tom não se move. A parte difícil é juntar as janelas: encostadas na fase errada, elas fazem um chiado áspero em cada emenda. A solução é procurar, numa pequena faixa em volta de cada posição, o ponto em que a onda melhor continua o que já foi escrito, e é por isso que esse modo exige cálculo de verdade, e não uma única passada.</p>
<h2>Qual modo você quer</h2>
<p>Deixe a opção de manter o tom <em>desligada</em> quando a mudança de tom é o objetivo: áudio acelerado para memes, edições slowed, efeitos de voz grossa ou fina, design de som em que você quer um impacto mais grave. Também é a escolha honesta para qualquer coisa curta e percussiva, porque não há defeito de esticamento com que se preocupar. Para os efeitos prontos, veja o <a href="/nightcore-maker">criador de nightcore</a> e o <a href="/slowed-reverb">criador de slowed + reverb</a>.</p>
<p>Deixe a opção <em>ligada</em> para tudo o que você vai ouvir para entender: aulas, podcasts, audiolivros, entrevistas que você está transcrevendo, ou um playback para tocar junto. Fala a 1,4x com o tom mantido fica confortável para a maioria das pessoas depois de um minuto de adaptação. A mesma 1,4x com reamostragem é compreensível, mas cansa, porque o cérebro fica corrigindo ao mesmo tempo uma voz que foi para o registro errado.</p>
<h2>Como escolher um número</h2>
<p>Para fala, 1,25x quase não custa nada; a maioria dos ouvintes deixa de perceber em uma frase. 1,5x exige atenção, mas funciona para material conhecido. Acima de 2x a compreensão cai rápido, porque as consoantes ficam mais curtas do que o ouvido precisa para distingui-las. No sentido contrário, 0,75x é a configuração comum para transcrever uma gravação pouco clara, e 0,5x é mais ou menos o limite em que a fala ainda soa natural antes de virar uma fala arrastada.</p>
<p>Para música, lembre que metade da velocidade desce o tom uma oitava inteira e o dobro sobe uma. Se você quer uma mudança menor que isso com o tempo intacto, use <a href="/pitch-shifter">mudar o tom da música</a>. O arquivo é processado no seu navegador e não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
