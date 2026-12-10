import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-reverser.strings';

export default {
  slug: 'audio-ao-contrario',
  name: 'Áudio ao contrário',
  title: 'Áudio ao contrário online: som de trás para a frente',
  description:
    'Coloque um áudio ao contrário, inteiro ou só um trecho, e ouça na hora. Sem perda de qualidade, grátis, no navegador e sem enviar o arquivo.',
  tagline: 'Toque qualquer som de trás para a frente, inteiro ou só um trecho.',
  short: 'Inverta um áudio no tempo, o arquivo inteiro ou só a parte que você escolher.',
  keywords: [
    'áudio ao contrário',
    'audio ao contrario',
    'colocar áudio ao contrário',
    'colocar audio ao contrario',
    'áudio reverso online',
    'audio reverso',
    'inversor de áudio',
    'música ao contrário',
    'reproduzir áudio ao contrário',
  ],
  steps: [
    'Solte o arquivo na página. Ele é decodificado e invertido na própria aba. Nada é enviado e nenhum codificador é baixado.',
    'Para inverter o arquivo inteiro, não mexa na seleção: por padrão ela cobre o arquivo todo.',
    'Para inverter só um trecho, arraste sobre a forma de onda para selecionar. As alças também respondem às setas do teclado, um vigésimo de segundo por vez.',
    'A versão invertida aparece num player próprio abaixo dos controles. Ouça ali, escolha um formato e clique em Baixar áudio invertido.',
  ],
  faq: [
    {
      q: 'Inverter o áudio perde qualidade?',
      a: 'Nenhuma. A inversão escreve os mesmos valores de amostra na ordem oposta. Sem filtro, sem reamostragem, sem interpolação. O pico, o nível RMS e o conteúdo de frequências do resultado são idênticos aos do original. A única questão de qualidade é o formato em que você exporta, e isso valeria para qualquer edição.',
    },
    {
      q: 'Se eu inverter duas vezes, volto ao original?',
      a: 'Exatamente, desde que fique sem perdas. Inverta para WAV ou FLAC, inverta esse arquivo de novo, e as amostras batem com o original bit a bit. Passando por MP3 nas duas vezes, o áudio soa igual mas acumula duas gerações de codificação, então o arquivo não fica idêntico, mesmo com a inversão perfeita.',
    },
    {
      q: 'Por que áudio ao contrário tem aquele som que cresce e chia?',
      a: 'Porque quase todo som real é assimétrico no tempo. Uma nota de piano ou uma batida de bateria começa com um ataque seco e some devagar. De trás para a frente, vira um crescendo lento que para de repente. O reverb reforça isso: a cauda que vinha depois do som agora chega antes, então você ouve a sala antes de ouvir o que causou o som. É todo o segredo dos pratos invertidos usados como subida.',
    },
    {
      q: 'Tocar uma música ao contrário revela uma mensagem escondida?',
      a: 'Revela exatamente o que está na gravação, tocado de trás para a frente. Quando um produtor gravou algo invertido de propósito, você ouve com clareza. O que as pessoas costumam achar, na verdade, é que a fala normal, invertida, solta sílabas que o cérebro monta nas palavras que já esperava ouvir. O mesmo efeito que faz a gente ver rostos nas nuvens.',
    },
    {
      q: 'Os canais esquerdo e direito são trocados?',
      a: 'Não. Cada canal é invertido no tempo de forma independente, então o que estava mixado à esquerda continua à esquerda. Se você quer mesmo trocar os canais, essa é outra operação, e ela fica nas ferramentas de estéreo.',
    },
    {
      q: 'Consigo inverter o áudio de um vídeo?',
      a: 'Extraia antes a trilha com a ferramenta de extrair áudio de vídeo e depois inverta o áudio que ela entregar. Esta ferramenta só gera arquivos de áudio. Ela não coloca o áudio invertido de volta no vídeo e não inverte a imagem.',
    },
  ],
  ui: {
    suffix: 'invertido',
    action: 'Baixar áudio invertido',
    dropHint: 'a inversão é instantânea depois que carrega',
    range: 'Trecho',
    rangeHint: 'Arraste sobre a forma de onda para inverter só uma parte do arquivo.',
    scopeInitial: 'Invertendo o arquivo inteiro.',
    scopeWhole: 'Invertendo o arquivo inteiro, {duration}.',
    scopePart: 'Invertendo de {start} a {end}. O resto toca normalmente.',
  },
  prose: `<h2>O que acontece quando você coloca um áudio ao contrário</h2>
<p>Um arquivo de áudio é uma lista de números: dezenas de milhares por segundo em cada canal, cada um dizendo onde o cone do alto-falante deve estar naquele instante. Inverter é ler essa lista do fim para o começo e gravar de volta. A última amostra vira a primeira, e nada mais muda. Nenhum valor é alterado, tirado da média, filtrado ou interpolado. Por isso a operação é sem perdas de verdade e termina quase na hora, mesmo num arquivo longo. Se o que você procura é trocar o lado esquerdo pelo direito, ou juntar os dois canais, use a ferramenta de <a href="/stereo-to-mono">converter estéreo para mono</a>.</p>
<p>Como os valores das amostras não mudam, toda medida que você tirar do arquivo dá o mesmo resultado: mesmo pico, mesmo RMS, mesmo loudness, mesmo espectro. Um analisador de frequências não consegue distinguir os dois, porque a transformada de Fourier de um sinal e a do sinal invertido têm magnitudes idênticas. Tudo o que torna o áudio invertido reconhecível está na ordem, não no conteúdo.</p>
<h2>Por que o som é tão inconfundível</h2>
<p>Os sons reais não são simétricos no tempo. Uma corda percutida, um violão dedilhado, uma caixa, uma consoante: quase tudo começa de repente e morre aos poucos. De trás para a frente, o envelope se inverte e vira uma subida lenta a partir do nada até um corte súbito. O ouvido usa o formato do ataque como uma das principais pistas para reconhecer um instrumento, então inverter esse ataque deixa estranho até um som conhecido, com a altura e o timbre intactos.</p>
<p>O reverb aumenta muito o efeito. Numa gravação normal, a resposta da sala vem atrás do som que a causou. Invertida, essa cauda chega primeiro, então você ouve uma onda crescente de ambiente e só depois a coisa que fez o som. É uma ordem que nunca acontece no mundo físico. Produtores usam isso de propósito há sessenta anos: inverta um prato e você tem a subida clássica antes do refrão, inverta um acorde de piano e você tem o som de algo chegando.</p>
<h2>Inverter só um trecho</h2>
<p>Quando a seleção cobre só parte do arquivo, o áudio fora dela é copiado sem mudança e só o trecho selecionado é invertido. Isso cria duas emendas, e emendas são onde nascem os cliques: em cada borda, o sinal que era contínuo agora pula de um valor para outro numa única amostra. Uma mistura de potência constante de cinco milissegundos é aplicada em cada emenda para tirar esse salto. É curta demais para soar como crossfade e longa o bastante para impedir o clique, e deixa o resultado cerca de um centésimo de segundo mais curto que o original.</p>
<p>Uma dica prática: um trecho invertido dentro de um áudio normal soa como um efeito evidente, não como uma edição que dá para esconder. Se você quer que pareça intencional, coloque as bordas onde a música já muda, no começo de um compasso, numa batida, no espaço entre duas palavras, e não no meio de uma nota longa. Para marcar esses pontos com precisão antes, você pode <a href="/audio-trimmer">cortar o áudio</a> e depois <a href="/audio-joiner">juntar os áudios</a> de novo.</p>`,
} satisfies ToolLocale<Ui>;
