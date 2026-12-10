import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/reverb-adder.strings';

export default {
  slug: 'adicionar-reverb',
  name: 'Adicionar reverb',
  title: 'Adicionar reverb em áudio online grátis: sala a catedral',
  description:
    'Adicione reverb em áudio: sala, estúdio, hall ou catedral, com decaimento, mistura e pré-delay ajustáveis. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Coloque qualquer gravação numa sala, num hall ou numa catedral, direto no navegador.',
  short: 'Põe reverb de sala, hall ou catedral em qualquer arquivo de áudio.',
  keywords: [
    'adicionar reverb em áudio',
    'adicionar reverb em audio',
    'colocar reverb no áudio',
    'colocar reverb no audio',
    'efeito reverb online',
    'adicionar reverb online',
    'reverberação',
  ],
  steps: [
    'Solte um arquivo de áudio na página. Ele é decodificado pelo seu navegador e fica no seu computador; nada é enviado.',
    'Escolha um espaço. Sala pequena e Estúdio deixam o som próximo e presente; Hall, Catedral e Cânion o empurram para trás e seguram a cauda por mais tempo.',
    'Toque o resultado abaixo dos controles para ouvir o reverb no arquivo inteiro e ajuste Decaimento, Mistura e Pré-delay até o som original ainda se destacar.',
    'Escolha um formato e clique em Baixar. O arquivo exportado fica um pouco mais longo que o original, porque a cauda é gravada inteira em vez de ser cortada.',
  ],
  faq: [
    {
      q: 'O que o pré-delay muda de fato?',
      a: 'É o intervalo entre o som direto chegar até você e a primeira reflexão chegar logo atrás. A audição junta tudo o que acontece nos primeiros 30 milissegundos, mais ou menos, num único evento. Um pré-delay nessa faixa deixa a palavra terminar antes de a sala responder. Com zero, as reflexões começam em cima das consoantes, e é isso que embola a voz num espaço grande.',
    },
    {
      q: 'Por que o arquivo baixado é mais longo que o original?',
      a: 'Porque a cauda precisa caber em algum lugar. Um hall de 2,5 segundos acrescenta cerca de 2,5 segundos depois da última amostra do original, e o Cânion acrescenta oito. Cortar o arquivo na duração original terminaria o reverb de forma abrupta, o que soa muito pior do que alguns segundos a mais de silêncio.',
    },
    {
      q: 'É um reverb de convolução de verdade?',
      a: 'Sim, no sentido de que o áudio passa por convolução com uma resposta ao impulso, em vez de simular profundidade com uma rede de atrasos. A resposta ao impulso é gerada aqui (ruído que decai e escurece em direção à cauda), e não gravada num prédio real. Isso troca o caráter de uma sala famosa específica por um controle de decaimento que vai de 0,2 a 8 segundos sem saltos.',
    },
    {
      q: 'Quanta mistura é demais?',
      a: 'Para fala, 15 a 25 por cento costumam bastar; para um instrumento solo dá para ir até 40. Um teste confiável: ouça uma vez e pergunte o que chamou sua atenção primeiro. Se você notou o reverb antes da interpretação, está alto demais. Baixar um terço quase sempre soa melhor no dia seguinte.',
    },
    {
      q: 'Posso usar isto para tirar o reverb de uma gravação feita numa sala?',
      a: 'Não. Esta ferramenta só acrescenta reverb. Remover é um problema inverso difícil de verdade (as reflexões estão misturadas nas mesmas amostras do som direto), e as ferramentas que tentam fazer isso são modelos de aprendizado de máquina que exigem muito mais processamento do que uma aba do navegador. Gravar de novo, mais perto do microfone, ganha de qualquer processamento.',
    },
    {
      q: 'Meu arquivo é mono. O reverb fica estéreo mesmo assim?',
      a: 'A resposta ao impulso tem dois canais descorrelacionados, então a cauda se espalha pelo estéreo mesmo a partir de uma fonte mono. Mas a exportação mantém o número de canais da entrada: um arquivo mono gera um arquivo mono, e essa abertura se perde. Converta para estéreo antes se quiser a largura.',
    },
    {
      q: 'Devo pôr o reverb antes ou depois da compressão?',
      a: 'Depois, em quase todos os casos. Um compressor colocado depois do reverb reage à cauda como se fosse sinal e levanta a sala nos intervalos entre as frases, que é o som de uma locução mal processada. Nivele e comprima a gravação seca primeiro, depois coloque-a num espaço.',
    },
  ],
  ui: {
    suffix: 'reverb',
    space: 'Espaço',
    spaceHint: 'A cauda é a forma que estes três controles desenham.',
    tailReaches: 'A cauda chega a',
    room: 'Sala',
    roomSmall: 'Sala pequena, 0,6 s, próxima e seca',
    roomStudio: 'Estúdio, 1,2 s, um pouco de ar',
    roomHall: 'Hall, 2,5 s, palco de concerto',
    roomCathedral: 'Catedral, 5 s, pedra e espaço',
    roomCanyon: 'Cânion, 8 s, enorme',
    roomCustom: 'Personalizado',
    decay: 'Decaimento',
    decayNum: 'Decaimento em segundos',
    mix: 'Mistura',
    mixNum: 'Porcentagem de sinal com efeito',
    preDelay: 'Pré-delay',
    preDelayNum: 'Pré-delay em milissegundos',
    tailNote: 'A exportação vai durar cerca de {n} segundos além do fim do original, para a cauda não ser cortada.',
    mapDry: 'seco',
    verdictWet:
      'Acima de uns 60% de efeito, o som original deixa de comandar e o resultado soa como um efeito, e não como um espaço.',
    verdictPreDelay:
      'Um pré-delay longo afasta o som original da cauda, e é assim que uma voz continua clara num espaço grande.',
    verdictLong:
      'Um decaimento tão longo é coisa de catedral. Bom para um pad, difícil para qualquer coisa com palavras.',
    verdictDefault:
      'O intervalo antes da cauda é o pré-delay; a forma sombreada é o que um único golpe deixa para trás.',
  },
  prose: `<h2>O que um reverb de convolução faz</h2>
<p>Esta ferramenta serve para adicionar reverb em áudio com controle sobre a sala. Se você quer o estilo de música lenta com reverb das redes sociais, use o <a href="/slowed-reverb">criador de slowed + reverb</a>, que desacelera e põe reverb de uma vez. Para repetições bem separadas, e não um espaço, use a ferramenta de <a href="/echo-adder">adicionar eco ao áudio</a>.</p>
<p>Uma sala não acrescenta um efeito a um som. Ela acrescenta milhares de cópias dele. Cada superfície devolve o som alguns milissegundos depois, essas reflexões batem em outras superfícies, e numa fração de segundo você está ouvindo uma massa densa de cópias atrasadas e filtradas chegando de todas as direções ao mesmo tempo. Uma resposta ao impulso registra tudo isso num arquivo: dispare um estalo curto num espaço, grave o que volta, e você tem o comportamento completo da sala anotado.</p>
<p>A convolução é a operação que aplica esse comportamento a um áudio novo, amostra por amostra. Aqui a resposta ao impulso é gerada, e não gravada num prédio real: ruído numa curva de decaimento, escurecido aos poucos em direção à cauda, para que as reflexões tardias percam os agudos como acontece quando o ar e os tecidos absorvem as frequências altas num espaço real. Ela não reproduz a assinatura exata de uma sala famosa, mas faz algo que uma amostra fixa não faz: o decaimento é um controle contínuo, então você pode ficar entre uma escadaria e uma catedral.</p>
<h2>Decaimento, mistura e pré-delay</h2>
<p>O <strong>decaimento</strong> é quanto tempo a cauda leva para sumir, perto do número RT60 que os acústicos usam para descrever um prédio. Um estúdio tratado fica bem abaixo de um segundo. Uma sala de concerto fica perto de dois. Uma catedral de pedra passa de cinco, e é por isso, em boa parte, que a música coral escrita para esses lugares anda tão devagar. Qualquer coisa mais rápida vira um acorde que nunca se resolve.</p>
<p>A <strong>mistura</strong> é o equilíbrio entre o sinal original e o sinal com reverb. É o controle que a maioria das pessoas exagera. Acima de uns 40 por cento, o som direto deixa de ser o mais alto do arquivo, e o resultado soa como “gravado na sala ao lado”, e não como “gravado numa sala bonita”.</p>
<p>O <strong>pré-delay</strong> decide se um espaço grande soa impressionante ou incompreensível. É o intervalo entre o som direto chegar aos seus ouvidos e a primeira reflexão vir atrás dele. Por causa do efeito de precedência, a audição junta tudo o que chega nos primeiros 30 milissegundos, mais ou menos, num único evento e o localiza de onde veio o primeiro som. Dê ao reverb de 20 a 40 milissegundos de vantagem e a palavra termina antes de o prédio responder. A cauda cresce atrás da voz, e não em cima dela, e as consoantes sobrevivem. Com pré-delay zero, as reflexões começam no mesmo instante da palavra e borram justamente os ataques que carregam o sentido.</p>
<h2>Quando o reverb é a solução errada</h2>
<p>O reverb acrescenta espaço; ele não consegue tirar. Se uma gravação já soa fechada ou distante porque foi feita numa sala vazia, mais reverb só aprofunda o problema. Isso é trabalho para o <a href="/equalizer">equalizador de áudio</a> ou para a posição do microfone, e nenhum processamento ganha de chegar mais perto da fonte.</p>
<p>A ordem também importa. Comprimir depois do reverb trata a cauda como sinal e a levanta em cada intervalo entre as frases, que é o som típico de uma locução processada demais. Nivele e comprima o arquivo seco primeiro, depois coloque-o num espaço e exporte uma vez só.</p>`,
} satisfies ToolLocale<Ui>;
