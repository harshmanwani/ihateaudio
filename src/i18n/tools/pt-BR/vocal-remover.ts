import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/vocal-remover.strings';

export default {
  slug: 'remover-voz-da-musica',
  name: 'Removedor de voz',
  title: 'Remover voz da música grátis: faça o instrumental',
  description:
    'Remova a voz de qualquer música com IA, direto no navegador, e baixe o instrumental. Grátis, sem cadastro e sem enviar a música para um servidor.',
  tagline: 'Tire a voz de uma música e fique com o instrumental, sem enviar nada para lugar nenhum.',
  short: 'Tire a voz da música com IA e baixe o instrumental para karaokê.',
  keywords: [
    'remover voz da música',
    'remover voz da musica',
    'tirar a voz da música',
    'tirar a voz da musica',
    'removedor de voz online',
    'tirar instrumental da música',
    'remover vocal',
    'karaokê',
    'instrumental',
  ],
  steps: [
    'Solte a música na página. Na primeira vez, a ferramenta baixa um modelo de IA de 64 MB, uma vez só, e guarda. Depois disso, funciona até com o wi-fi desligado.',
    'Clique em Separar a voz. O modelo de IA percorre a música em blocos e a barra de progresso conta esses blocos, então você vê quanto falta em vez de ficar adivinhando.',
    'Ouça antes de decidir. Você recebe as duas metades num pequeno mixer: toque as duas juntas, silencie a voz para conferir se ela sumiu mesmo ou só ficou mais baixa, ou ouça só a voz para saber exatamente o que foi tirado.',
    'Escolha um formato e baixe. Use WAV se o arquivo vai para um editor. MP3 serve bem se ele vai direto para um vídeo ou para uma noite de karaokê.',
  ],
  faq: [
    {
      q: 'Fica tão bom quanto nos sites pagos?',
      a: 'Usa a mesma categoria de modelo. Este é o UVR-MDX-NET-Inst_HQ_3, um dos melhores modelos de separação abertos, e muitos serviços pagos usam esse mesmo modelo sem dizer. Num teste controlado (um instrumental conhecido com uma voz conhecida mixada por cima), ele recuperou o acompanhamento com cerca de 14 dB de relação sinal-distorção, a faixa em que o ouvinte deixa de perceber que a voz foi removida. O que você não tem aqui é um data center, então leva minutos em vez de segundos.',
    },
    {
      q: 'Por que leva alguns minutos?',
      a: 'Porque roda no seu dispositivo, e não no nosso. O modelo faz mais ou menos um segundo de contas por segundo de áudio em cada núcleo do processador, então uma música de quatro minutos dá alguns minutos de trabalho. Um serviço pago parece mais rápido porque roda numa máquina com uma GPU grande e cobra por isso. Aqui você troca tempo por dinheiro e privacidade, e num notebook ligado na tomada é uma troca razoável.',
    },
    {
      q: 'Minha música é enviada para algum lugar?',
      a: 'Não. A única coisa que passa pela rede é o próprio modelo, vindo até você, e ele é servido pelo nosso domínio, não por terceiros. O áudio é decodificado, separado e codificado dentro da aba do navegador. Dá para provar: use a ferramenta uma vez para o modelo ficar guardado, desligue o wi-fi e rode de novo com outra música. Continua funcionando.',
    },
    {
      q: 'Ainda sobra um pouco de voz nas partes calmas.',
      a: 'Essa é a falha normal, e vale entender o motivo. O modelo trabalha sobre o espectrograma e decide, para cada momento e cada frequência, quanto pertence à voz. Quando a voz está sozinha sobre um arranjo simples, há pouco para escondê-la e a separação fica limpa. Quando ela está enterrada numa mixagem densa nas mesmas frequências (um refrão alto com várias camadas de guitarra), o modelo precisa adivinhar, e o que ele deixa costuma ser um fantasma fraco, não uma linha audível. O reverb é o caso mais difícil, porque a sala onde a voz foi gravada fica espalhada pela mixagem inteira.',
    },
    {
      q: 'Posso ficar com a voz em vez do instrumental?',
      a: 'Pode, e sem um segundo download. A ferramenta para extrair a voz da música usa este mesmo modelo e guarda a outra metade. Como o modelo prevê o instrumental diretamente, a voz sai como a diferença entre o original e o instrumental. Ela fica um pouco mais áspera do que uma voz prevista diretamente, mas serve bem como referência ou para um remix.',
    },
    {
      q: 'E os agudos?',
      a: 'Este modelo trabalha com a banda inteira, e por isso tem 64 MB em vez de 28. Muitos modelos de separação só olham as frequências abaixo de uns 15 kHz e jogam fora tudo o que está acima, o que deixa o instrumental abafado. Este guarda todas as faixas de frequência até o limite do arquivo, então pratos e brilho sobrevivem.',
    },
    {
      q: 'Apareceu um aviso de falta de memória.',
      a: 'Uma música longa precisa de muito espaço: o áudio fica guardado como números de 32 bits a 44,1 kHz, e a separação precisa do original, do resultado e dos espectrogramas de trabalho ao mesmo tempo. Um arquivo de uma hora pode pedir uns dois gigabytes. Feche outras abas ou corte antes o trecho de que você realmente precisa: separar um trecho de três minutos é mais rápido e muito mais leve do que separar um set de DJ.',
    },
    {
      q: 'Por que o arquivo ficou maior que o original?',
      a: 'Se você exportou em WAV, é porque o WAV não tem compressão. E há um bom motivo para evitar recodificar em MP3 aqui: o resultado da separação já tem pequenos artefatos, e a compressão com perdas vai pior justamente nesse tipo de conteúdo espalhado e parecido com ruído. Fique no WAV enquanto ainda estiver trabalhando e comprima uma vez só, no final.',
    },
  ],
  ui: {
    suffix: 'instrumental',
    title: 'Separação',
    hint: 'Roda no seu dispositivo. Conte com mais ou menos a duração da música, menos se o processador tiver núcleos sobrando.',
    aiWhat:
      'É um modelo de IA que aprendeu a distinguir uma voz cantando dos instrumentos por trás dela, e ele roda no seu dispositivo, não num servidor. É o mesmo que a ferramenta de extrair a voz usa.',
    aiSpeed:
      'A separação leva mais ou menos o tempo da própria música, então uma faixa de quatro minutos leva uns quatro minutos.',
    runLabel: 'Separar a voz',
    runBusy: 'Separando',
    runHint: 'Nada é baixado antes de você ouvir o resultado.',
    runDone: 'Separado. Ouça as duas metades abaixo e depois baixe.',
    settingUp: 'Preparando o estúdio de IA',
    starting: 'Iniciando o motor',
    separating: 'Separando',
    downloadingModel: 'Baixando o modelo de IA (uma vez só)',
    writing: 'Gravando o áudio',
    longTrack:
      'Este arquivo tem {duration}, então a separação vai demorar e precisa de bastante memória. Normalmente é melhor cortar antes só a parte de que você precisa.',
    stemMusic: 'Música',
    stemVocal: 'Voz',
  },
  prose: `<h2>O que a ferramenta faz de verdade</h2>
<p>Este removedor de voz tira a voz da música e deixa o instrumental, para karaokê, ensaio ou um vídeo. Se você quer o contrário, só a voz, use a ferramenta para <a href="/acapella-extractor">extrair a voz da música</a>. Se precisa de bateria, baixo e o resto em faixas separadas, use a ferramenta para <a href="/stem-splitter">separar instrumentos da música</a>.</p>
<p>Uma mixagem é uma soma. Depois que uma voz e uma guitarra foram somadas numa forma de onda só, nenhuma conta recupera os originais, porque infinitos pares dão o mesmo total. Então a separação não desfaz a mixagem: ela é um palpite, feito por um modelo de IA que viu milhares de músicas em que a mixagem e as partes separadas eram conhecidas, e que aprendeu como uma voz costuma aparecer quando é desenhada como uma imagem de frequência contra tempo.</p>
<p>Essa imagem é a chave de tudo. A música é cortada em janelas curtas que se sobrepõem, cada janela vira um espectro, e o resultado é uma imagem: o tempo num eixo, a altura no outro, o brilho mostrando a energia. Nessa imagem, uma nota cantada é uma pilha de linhas horizontais que ondulam juntas, uma batida de bateria é uma mancha vertical, uma nota de baixo é uma faixa grossa perto do fundo. O trabalho do modelo é olhar essa imagem e decidir, para cada ponto, que fração pertence à voz. Depois a imagem volta a ser som.</p>
<p>Por isso a qualidade da separação depende tanto da música e não só da ferramenta. Uma voz sozinha sobre um piano são duas coisas que quase não se sobrepõem na imagem, e qualquer modelo decente separa as duas com limpeza. Um refrão gritado sobre guitarras distorcidas são duas coisas ocupando os mesmos pixels, e o modelo precisa dividir uma energia que poderia ter vindo de qualquer uma delas. Quando ele erra, você ouve um som meio aguado, porque o erro fica espalhado em muitas frequências.</p>
<h2>Por que o velho truque de cancelamento de fase não é isto</h2>
<p>Existe um método bem mais antigo que ainda é recomendado: inverter um canal, somar com o outro, e tudo o que estiver exatamente no centro do estéreo se cancela. A voz costuma ficar no centro, então ela quase some. Não custa nada e é instantâneo.</p>
<p>Só que leva junto o baixo, o bumbo e a caixa, que também ficam no centro. O que sobra é o reverb e as guitarras, em mono, soando como um ensaio ouvido do outro lado da parede. O truque não separa nada: ele apaga o meio do estéreo e torce para que a voz fosse a única coisa lá. Um modelo que aprendeu como uma voz é consegue tirar uma voz centralizada e deixar o bumbo centralizado exatamente onde estava, e essa diferença é o ponto principal.</p>
<h2>Os limites, sem rodeios</h2>
<p>Reverb e delay são o problema mais difícil. Quando a voz é gravada numa sala ou recebe reverb, a energia dela se espalha no tempo e se mistura com a música toda. O modelo identifica a voz direta com limpeza e ainda assim deixa a cauda para trás. É por isso que uma voz pop muito produzida pode sumir e deixar um leve halo de si mesma.</p>
<p>Backing vocals são uma ambiguidade, não uma falha. Um modelo treinado para tirar a voz normalmente tira os vocais de apoio também, porque eles são vozes. Não há uma opção para manter as harmonias, porque o modelo nunca foi treinado para fazer essa distinção.</p>
<p>Arquivos muito comprimidos separam pior. Um MP3 de bitrate baixo já perdeu detalhes finos no codificador, e parte desses detalhes é exatamente o que o modelo usa para distinguir uma voz de um instrumento. Comece pela melhor cópia que você tiver: separar um arquivo de 96 kbps dá um resultado bem mais áspero do que a mesma música a 320 kbps.</p>`,
} satisfies ToolLocale<Ui>;
