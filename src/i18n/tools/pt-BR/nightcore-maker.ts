import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/nightcore-maker.strings';

export default {
  slug: 'nightcore-online',
  name: 'Criador de nightcore',
  title: 'Nightcore online grátis: transforme músicas em nightcore',
  description:
    'Faça nightcore online com qualquer música: mais rápida e mais aguda, com intensidade ajustável e prévia na hora. Grátis, sem cadastro e sem envio.',
  tagline: 'Acelere qualquer música e deixe a voz mais aguda, no som clássico do nightcore.',
  short: 'Acelera a música e sobe o tom junto, no estilo nightcore.',
  keywords: [
    'nightcore online',
    'como fazer nightcore',
    'nightcore maker',
    'música nightcore acelerada',
    'musica nightcore',
    'nightcore converter',
    'sped up',
  ],
  steps: [
    'Solte a música na página. Ela é decodificada na própria aba, então não há envio, nem fila, nem marca d’água no arquivo final.',
    'Deixe a taxa em 1,25x para o som clássico ou escolha Sutil ou Hiper. O painel mostra quanto o tom subiu e quanto a faixa vai durar.',
    'Toque o resultado abaixo dos controles. A prévia é o arquivo real: acelerar áudio é leve o bastante para ser processado enquanto você ajusta, então o que você ouve é o que vai baixar.',
    'Ajuste até a voz ficar onde você quer. Perto de 1,2x ela soa animada; em 1,4x já parece outra cantora.',
    'Baixe em MP3 e leve direto para o seu editor de vídeo.',
  ],
  faq: [
    {
      q: 'Nightcore é só uma música tocada mais rápido?',
      a: 'Basicamente, sim. Mas mais rápido no sentido de uma fita ou um disco girando acelerado, então o tom sobe junto com o andamento. É essa ligação que cria a voz brilhante e leve em que o estilo se apoia. Aumentar o andamento com o tom preso daria só uma versão apressada da original, e não nightcore.',
    },
    {
      q: 'Que taxa conta como nightcore de verdade?',
      a: 'A maioria das versões clássicas fica entre 1,2x e 1,3x, que é onde esta ferramenta começa. Abaixo de uns 1,15x soa como erro de reprodução, e não como um estilo. Acima de 1,4x a voz fica fina e o grave some, o que algumas pessoas querem e a maioria não.',
    },
    {
      q: 'Por que a voz ficou mais aguda se eu só mudei a velocidade?',
      a: 'Porque o tom é só a frequência com que a forma de onda se repete por segundo. Leia as mesmas amostras 25% mais rápido e cada ciclo termina 25% antes, então cada frequência da gravação sobe na mesma razão. Uma taxa de 1,25x dá cerca de 3,9 semitons (quase uma terça maior) para todas as partes ao mesmo tempo.',
    },
    {
      q: 'Qual a diferença para as versões “sped up” do streaming?',
      a: 'Tecnicamente, quase nenhuma. A maioria das versões sped up oficiais é a mesma mudança de velocidade e tom juntos, numa taxa mais leve, muitas vezes de 1,1x a 1,2x, mixada e masterizada depois. O nightcore é a versão mais antiga e mais extrema da mesma ideia, e traz junto as convenções visuais da sua cena: arte de anime, uma imagem parada, a faixa inteira em vez de um corte de quinze segundos.',
    },
    {
      q: 'Que tipo de música funciona melhor?',
      a: 'Tudo o que já tem um pulso firme de bumbo em todos os tempos: eurodance, trance, happy hardcore, a maior parte do pop das últimas duas décadas. O estilo nasceu dessa música, e os arranjos aguentam ser acelerados. Baladas lentas e músicas com baterista ao vivo costumam desmontar, porque o groove foi tocado por uma pessoa num andamento específico e não se adapta.',
    },
    {
      q: 'Acelerar uma faixa perde qualidade?',
      a: 'A mudança de velocidade em si não remove nada. É uma reamostragem direta, e nenhum detalhe é descartado. A única perda é a de sempre, ao decodificar um MP3 e codificar outro, que não se ouve numa única passagem a 192 kbps ou mais. Exporte em WAV se for continuar editando depois.',
    },
    {
      q: 'Como faço a versão contrária?',
      a: 'Desacelerar uma faixa e baixar o tom é o estilo slowed + reverb, que tem página própria aqui. Algumas pessoas chamam a versão só desacelerada de daycore. É a mesma operação com uma taxa abaixo de 1, e a ferramenta de slowed + reverb acrescenta o som de sala que costuma vir junto.',
    },
  ],
  ui: {
    suffix: 'nightcore',
    title: 'Taxa do nightcore',
    titleHint: 'Velocidade e tom se movem juntos: esse é o efeito.',
    rate: 'Taxa',
    rateNum: 'Multiplicador da taxa do nightcore',
    presets: 'Predefinições',
    presetSubtle: 'Sutil',
    presetClassic: 'Clássico',
    presetHyper: 'Hiper',
    pitchRise: 'Subida do tom',
    semitonesUp: '+{n} semitons',
    pitchHint: 'Doze semitons seriam uma oitava inteira.',
    newLength: 'Nova duração',
    lengthEmpty: 'Carregue uma faixa para ver a nova duração.',
    lengthWas: 'Antes: {time}.',
  },
  prose: `<h2>De onde veio o nightcore</h2>
<p>Esta página acelera a música e sobe o tom junto, que é o som do nightcore. Para o caminho contrário, mais lento e com reverb, use o <a href="/slowed-reverb">criador de slowed + reverb</a>. Para acelerar ou desacelerar com qualquer taxa, de 0,25x a 4x, use a ferramenta de <a href="/speed-changer">mudar a velocidade do áudio</a>.</p>
<p>O nome vem de uma dupla norueguesa. Em 2002, dois estudantes, Thomas S. Nilsen e Steffen Ojala Søderholm, criaram um projeto chamado Nightcore e lançaram faixas de eurodance aceleradas e com o tom mais alto. Era tanto um trabalho de escola quanto um lançamento. Os arquivos circularam, a ideia durou mais que o projeto, e no fim dos anos 2000 “nightcore” já não queria dizer a dupla, e sim o tratamento: pegar uma música, tocar cerca de um quarto mais rápido, deixar as vozes subirem e publicar com uma imagem parada.</p>
<p>Durante muito tempo no YouTube, isso foi uma das coisas mais populares que se podia postar. As convenções se firmaram (arte de anime, uma imagem fixa, a faixa inteira em vez de um trecho) e o som foi muito além do eurodance em que começou. A onda recente de versões “sped up” oficiais nos serviços de streaming é a mesma operação, com a intensidade mais baixa e um engenheiro de masterização envolvido.</p>
<h2>Por que acelerar sobe o tom</h2>
<p>Uma gravação é uma lista de amostras e uma taxa para ler essas amostras. Leia a lista mais rápido e cada ciclo da forma de onda termina antes, então cada frequência do arquivo sobe exatamente na mesma razão. Isso não é um efeito colateral a corrigir: é o que um disco tocado na rotação errada sempre fez, e é todo o som do nightcore.</p>
<p>A conta é simples. O tom é logarítmico, então a subida em semitons é doze vezes o logaritmo de base dois da taxa. A 1,15x são cerca de 2,4 semitons. A 1,25x são 3,9, um pouco menos que uma terça maior. A 1,4x são 5,8, quase uma quarta justa. Dobrar a velocidade daria uma oitava inteira, e por isso qualquer coisa acima de uns 1,5x deixa de soar como uma versão mais rápida da música e passa a soar como outra gravação.</p>
<p>A outra coisa que se move são os formantes, as ressonâncias fixas da garganta e da boca de quem canta, que dizem ao seu ouvido o tamanho da pessoa. Numa voz real eles não saem do lugar quando a nota muda. Aqui eles sobem com todo o resto, e o ouvido entende o resultado como uma cantora menor e mais jovem. Essa impressão explica boa parte do efeito do estilo, e é exatamente o que um esticamento que preserva o tom tiraria.</p>
<h2>Como escolher a taxa</h2>
<p>Comece em 1,25x. É o centro da tradição e funciona na maioria das músicas sem pensar muito. Desça para perto de 1,15x quando a voz já for aguda ou a música for muito cheia, porque as duas coisas deixam o efeito mais forte do que o número sugere. Suba para perto de 1,4x numa faixa que já era lenta, ou quando quiser que o resultado soe claramente processado.</p>
<p>Duas coisas dão errado em taxas altas. O grave fica fino, porque o bumbo e os sintetizadores graves sobem para uma faixa em que têm menos peso, e a percussão fica áspera conforme os pratos vão para o topo do espectro. Se uma faixa soa fina em 1,4x, volte para 1,3x e acrescente um pouco de grave com a ferramenta de <a href="/bass-booster">aumentar o grave</a>, em vez de brigar com isso aqui.</p>`,
} satisfies ToolLocale<Ui>;
