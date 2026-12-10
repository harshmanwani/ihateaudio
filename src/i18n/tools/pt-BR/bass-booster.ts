import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bass-booster.strings';

export default {
  slug: 'aumentar-grave',
  name: 'Aumentar o grave',
  title: 'Aumentar grave da música online grátis: bass boost',
  description:
    'Aumente o grave de uma música ou MP3 com um filtro shelf e controle de nível contra distorção. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Dê mais peso ao grave de qualquer faixa e ouça o resultado antes de baixar.',
  short: 'Aumente o grave de uma música com um filtro shelf e ouça antes de baixar.',
  keywords: [
    'aumentar grave da música',
    'aumentar grave da musica',
    'bass boost',
    'bass boosted',
    'aumentar grave mp3',
    'aumentar grave da música online',
    'reforçar grave',
    'mais grave na musica',
  ],
  steps: [
    'Solte a faixa na página. A forma de onda é redesenhada com o grave aumentado e o player toca essa versão, então você ouve o resultado, e não a fonte.',
    'Ajuste a quantidade. Uns 6 dB são um reforço firme e evidente; acima de 10 dB você está criando um efeito, e não fazendo uma correção.',
    'Mova a frequência de corte para decidir quanto dos médios graves entra junto: mais baixa para só o subgrave, mais alta para corpo e calor.',
    'Deixe a opção de nível ligada, a não ser que você queira cuidar do pico por conta própria. Aumentar uma faixa de frequências aumenta o arquivo inteiro, e esse excesso precisa ir para algum lugar.',
    'Escolha um formato e baixe. O arquivo no seu disco nunca é alterado.',
  ],
  faq: [
    {
      q: 'Por que o grave soa pior no celular depois de aumentar?',
      a: 'Porque o alto-falante de um celular não consegue mover ar suficiente para reproduzir 60 Hz. Mandar um grave reforçado para ele leva o alto-falante ao limite mecânico, e o que volta é distorção harmônica espalhada pelos médios: um chiado em cima da voz. O grave não fica mais alto, só está forçando o alto-falante.',
    },
    {
      q: 'O que a frequência de corte muda?',
      a: 'Ela define onde o shelf começa a subir. Tudo abaixo do corte recebe o reforço inteiro; a transição acima dele é gradual, então um shelf em 100 Hz ainda acrescenta alguns decibéis em 150 Hz. Cortes mais baixos mantêm o reforço no subgrave; cortes mais altos trazem os médios graves, que soam como corpo e calor.',
    },
    {
      q: 'Isto consegue criar um grave que nunca foi gravado?',
      a: 'Não. Um filtro só amplifica o que já está no sinal. Se a gravação foi feita num celular com um filtro passa-alta embutido, não há nada abaixo de 100 Hz para subir, e aumentar o shelf só amplifica ruído. Reforçar uma faixa vazia produz um vazio mais alto.',
    },
    {
      q: 'Quanto reforço é demais?',
      a: 'Em caixas de som de faixa completa ou fones, de 3 a 6 dB é um ajuste musical e 12 dB é um efeito proposital. Em alto-falantes de notebook e celular, qualquer coisa acima de uns 4 dB abaixo de 100 Hz costuma piorar em vez de melhorar. Um reforço menor num corte mais alto faz mais pela sensação de peso.',
    },
    {
      q: 'Meu arquivo distorce depois do reforço, mesmo em caixas boas. Por quê?',
      a: 'Somar ganho a uma faixa de frequências soma ganho ao arquivo. Uma faixa que já tem pico perto da escala cheia não tem espaço para mais 9 dB, então os picos são cortados na exportação. Com a opção de nível ligada, o arquivo inteiro é reduzido depois do shelf, o que mantém a mudança de timbre e descarta só o nível que não daria para guardar de qualquer jeito.',
    },
    {
      q: 'Por que um shelf, e não uma banda comum de equalizador?',
      a: 'Uma banda de pico é uma elevação centrada numa frequência, com uma queda dos dois lados. É uma ferramenta de correção. “Mais grave” quer dizer que tudo abaixo de um ponto deve ficar maior, e é exatamente isso que um low shelf faz: ganho total abaixo do corte, plano até o fim. Se você quer controle por banda, o equalizador tem oito.',
    },
    {
      q: 'Funciona no som do carro ou num subwoofer?',
      a: 'Sim, e é lá que reforços profundos fazem sentido. Sistemas com um woofer de verdade reproduzem o que você está acrescentando, então um shelf entre 60 e 80 Hz faz o que você espera. Só lembre que a maioria dos sistemas de carro e de celular já aplica o próprio ajuste de grave, então você pode estar somando dois reforços.',
    },
  ],
  ui: {
    suffix: 'grave',
    title: 'Low shelf',
    titleHint: 'A área sombreada é o que sobe, e o quanto sobe.',
    amount: 'Quantidade',
    amountAria: 'Quantidade de reforço do grave em decibéis',
    amountHint: 'De 3 a 6 dB é um ajuste. 12 dB é um efeito.',
    corner: 'Frequência de corte',
    cornerAria: 'Frequência de corte em hertz',
    cornerHint:
      '60 a 80 Hz só para o subgrave, 100 Hz para peso em geral, 150 a 250 Hz para corpo, e também embolamento.',
    level: 'Nível',
    fit: 'Trazer o arquivo de volta a −1 dBFS depois do reforço',
    loudTitle: 'É shelf demais',
    loudDetail:
      '{amount} abaixo de {corner} Hz é mais do que um celular, um notebook ou uma caixinha Bluetooth consegue reproduzir. Esses alto-falantes respondem a um reforço que não acompanham com distorção espalhada pelos médios, e a faixa acaba soando trêmula em vez de mais profunda. Em fones, no som do carro ou em qualquer coisa com um woofer de verdade, tudo bem. Ouça no aparelho que as pessoas vão usar.',
  },
  prose: `<h2>Um shelf, não uma elevação</h2>
<p>Esta página serve para aumentar o grave da música com um único controle bem escolhido. Se você quer mexer no grave, nos médios e nos agudos ao mesmo tempo, o <a href="/equalizer">equalizador de áudio</a> tem oito bandas.</p>
<p>A maioria dos controles chamados de “bass boost” é um filtro de pico: uma elevação centrada numa frequência que diminui dos dois lados. É uma forma útil para corrigir uma ressonância específica, mas não é o que alguém quer dizer quando fala que uma faixa precisa de mais grave. A pessoa quer que tudo lá embaixo fique maior (bumbo, linha de baixo, ambiente, subgrave), e não uma lombada em 80 Hz com uma queda de cada lado.</p>
<p>Um low shelf faz isso. Abaixo da frequência de corte, o ganho chega à quantidade que você pediu e fica plano até o fim; acima dela, o ganho volta a zero. O corte não é uma parede, é o meio de uma transição gradual, então um shelf em 100 Hz ainda contribui com alguns decibéis em 150 Hz e um pouco em 250 Hz. Subir o corte traz mais dos médios graves, o que soa como peso e calor. Descer o corte prende o reforço ao material mais profundo, o que soa como subgrave sem engrossar a voz.</p>
<h2>Por que alto-falantes pequenos pioram em vez de ganhar grave</h2>
<p>Um celular, um notebook, uma caixinha Bluetooth de bolso: nenhum deles move ar suficiente para produzir 60 Hz num nível útil. Mandar um grave reforçado para eles não deixa o grave mais alto, porque o alto-falante não consegue reproduzi-lo. O que acontece é que ele chega ao limite mecânico, e o resultado audível é distorção harmônica espalhada pelos médios, um zumbido ou chiado logo em cima da voz. A faixa soa pior e não fica mais profunda.</p>
<p>Então ouça o reforço no aparelho que as pessoas vão usar. Se for alto-falante de celular, +3 dB em 150 Hz fazem muito mais pela sensação de peso do que +12 dB em 60 Hz, porque o shelf mais alto cai numa faixa que o alto-falante reproduz, e o ouvido deduz a fundamental que falta a partir dos harmônicos. Em fones, no som do carro ou em qualquer coisa com um woofer de verdade, o reforço profundo faz o que você espera e esse aviso não se aplica.</p>
<h2>Margem, e de onde vem a distorção de verdade</h2>
<p>Somar ganho a uma faixa de frequências soma ganho ao arquivo. Uma faixa com pico em −1 dBFS antes de um shelf de +9 dB vai tentar chegar perto de +8 dBFS depois, e nenhum formato de áudio guarda isso: o topo das ondas é achatado na exportação, uma distorção muito mais feia do que qualquer uma que um alto-falante produza. É para isso que serve a opção de nível. Depois do shelf, o arquivo inteiro é reduzido para que a amostra mais alta fique em −1 dBFS, o que mantém a mudança de timbre e descarta só o nível que nunca daria para guardar.</p>
<p>Desligue essa opção só se você pretende ajustar o nível depois, com a ferramenta para <a href="/volume-booster">aumentar volume do áudio</a> ou para <a href="/audio-normalizer">normalizar áudio</a>. O processamento acontece no seu navegador, e o arquivo não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
