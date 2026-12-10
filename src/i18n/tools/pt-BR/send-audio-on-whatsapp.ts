import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-whatsapp.strings';

export default {
  slug: 'enviar-audio-grande-whatsapp',
  name: 'Enviar áudio grande no WhatsApp',
  title: 'Enviar áudio grande no WhatsApp dentro do limite de 16 MB',
  description:
    'Comprima áudio para o WhatsApp e faça arquivos longos caberem em 16 MB, ou divida em partes. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Faça uma gravação longa caber no limite de 16 MB do WhatsApp sem estragar o som.',
  short: 'Faça um áudio longo caber nos 16 MB do WhatsApp, em um arquivo ou em partes.',
  keywords: [
    'enviar áudio grande no WhatsApp',
    'enviar audio grande whatsapp',
    'comprimir áudio para WhatsApp',
    'como enviar áudio longo no WhatsApp',
    'comprimir áudio para 16 MB',
    'comprimir audio para 16mb',
    'limite de audio whatsapp',
    'audio muito grande whatsapp',
  ],
  steps: [
    'Solte a gravação na página. A duração e o tamanho real aparecem na hora, junto com a informação de que ela já está ou não abaixo dos 16 MB do WhatsApp.',
    'Confira a linha que diz se é fala ou música. Tudo o que vem depois depende disso, e se o palpite estiver errado, um toque corrige.',
    'Escolha um caminho. O que vem marcado é o que gera menos arquivos sem soar mal; os outros aparecem porque às vezes uma troca diferente é a certa.',
    'Toque em Ouvir antes para codificar quinze segundos exatamente com essas configurações e ouvir antes de processar o arquivo inteiro.',
    'Baixe e anexe no WhatsApp pela opção Áudio, e não Documento. Do contrário, ele chega como um cartão de arquivo, e não como algo que se toca para ouvir.',
  ],
  faq: [
    {
      q: 'O limite de áudio do WhatsApp ainda é 16 MB?',
      a: 'Sim. Ele não mudou e vale para tudo o que é enviado como mídia: fotos, vídeos e áudios, em todas as plataformas. O número de 2 GB que circula é real, mas pertence a outro caminho: é o limite de documentos, não de mídia. Nada que você envia como mensagem de áudio tocável pode passar de 16 MB.',
    },
    {
      q: 'Se documentos podem ter 2 GB, por que não mandar áudio sempre assim?',
      a: 'Você pode, e para um arquivo que você não quer comprimir de jeito nenhum essa é a resposta certa. O custo é como ele chega. Um documento aparece como um cartão com nome e tamanho; a pessoa toca, espera o download e abre no player que o celular escolher. Uma mensagem de áudio aparece na conversa com botão de reproduzir e barra de progresso. Para um trecho de dois minutos essa diferença é toda a experiência, e por isso esta página trata o documento como opção, não como padrão.',
    },
    {
      q: 'Isto transforma meu arquivo num áudio de voz de verdade?',
      a: 'Não, e nenhuma outra ferramenta transforma. O WhatsApp decide se algo é uma mensagem de voz pela forma como foi criado, não pelo conteúdo. Mensagens de voz são as gravadas com o botão do microfone, e o app as marca assim nesse momento. Um arquivo anexado chega como mensagem de áudio: toca na conversa com forma de onda, mas não tem o comportamento do ponto azul de um áudio gravado no app. Qualquer ferramenta que diga o contrário descreve um truque antigo que não funciona mais.',
    },
    {
      q: 'Por que ele quer dividir meu arquivo em vez de comprimir mais?',
      a: 'Porque a partir de certo ponto comprimir mais deixa de ser uma troca e passa a ser estrago. Um arquivo com perdas tem bitrate vezes duração, então uma gravação de três horas forçada abaixo de 16 MB fica em torno de 12 kbps, abaixo do ponto em que até a fala se mantém. Os caminhos com divisão codificam num bitrate que ainda soa como o original e aceitam mais arquivos como preço. Quando um único arquivo é possível com um bitrate decente, é isso que a página recomenda.',
    },
    {
      q: 'Um arquivo Opus vai tocar para quem eu enviar?',
      a: 'Sim. O Opus não é uma escolha estranha aqui: é o codec que o WhatsApp já usa em todas as mensagens de voz do app, e a especificação de mídia dele lista OGG/Opus explicitamente. Por isso ele é oferecido: a 32 kbps em mono, ele é tão compreensível quanto um MP3 com três vezes o tamanho, o que muitas vezes é a diferença entre um arquivo e três. Se você prefere não depender dele, toda lista de caminhos tem uma opção em MP3, que também não precisa baixar conversor.',
    },
    {
      q: 'Ele achou que meu arquivo era música, mas é um podcast. Isso importa?',
      a: 'Importa muito, e por isso o palpite aparece em vez de ser aplicado em silêncio. Música fica em estéreo e com um piso de bitrate bem mais alto, então uma gravação falada lida como música gera um arquivo maior, mais partes, ou as duas coisas. Tocar na correção refaz todo o plano. O erro contrário é o mais grave, então quando a evidência é ambígua a página pende para música de propósito: errar desse lado custa tamanho, e errar do outro custa uma gravação com som oco.',
    },
    {
      q: 'O WhatsApp comprime de novo depois que eu envio?',
      a: 'Não para arquivos de áudio. Fotos e vídeos são codificados de novo no caminho, e é por isso que uma foto enviada pelo WhatsApp chega mais borrada que a original. Anexos de áudio passam como estão, então a pessoa recebe exatamente o arquivo que você fez aqui, byte por byte. Isso também significa que não há uma segunda perda de qualidade para levar em conta.',
    },
  ],
  ui: {
    suffix: 'enviar',
    action: 'Fazer caber',
    dropTitle: 'Solte o arquivo que o WhatsApp recusou',
    dropHint: 'qualquer tamanho. Ele é lido no seu aparelho, não é enviado',
  },
  prose: `<h2>De onde vêm os 16 megabytes</h2>
<p>Esta página é para enviar áudio grande no WhatsApp: ela calcula como fazer uma gravação caber em 16 MB. Se você só quer reduzir o tamanho de um áudio para qualquer outro destino, use a ferramenta para <a href="/audio-compressor">comprimir áudio</a>.</p>
<p>O WhatsApp tem dois tetos completamente separados, e quase toda discussão sobre os limites dele vem de pessoas falando de tetos diferentes. Tudo o que é enviado como <em>mídia</em>, ou seja, uma foto, um vídeo ou um arquivo de áudio anexado pelo botão de áudio, tem limite de 16 MB. Tudo o que é enviado como <em>documento</em> pode ter até 2 GB. Mesmo app, mesma conversa, mesmo arquivo, duas respostas diferentes dependendo do menu de anexo que você usou.</p>
<p>Esse limite é antigo, e sobreviveu porque não tem a ver com armazenamento. O WhatsApp entrega para celulares em redes que ainda são pagas por dados e lentas em boa parte do mundo, e 16 MB é mais ou menos o que dá para mandar a um aparelho sem que a transferência vire um evento. É uma decisão de entrega, não uma limitação técnica, e é também por isso que ele não subiu como o limite de documentos subiu.</p>
<p>Na prática, o limite equivale a uns dezessete minutos de áudio estéreo comum a 128 kbps. Dá para uma música e não chega nem perto de uma aula, um culto, uma entrevista ou qualquer outra coisa que as pessoas tentam mandar de verdade. A conta não perdoa, porque o tamanho de um arquivo com perdas é o bitrate multiplicado pela duração: corte o bitrate pela metade e os bytes caem pela metade, sem nenhuma esperteza possível no meio.</p>
<h2>Por que fala e música são tratadas de jeitos tão diferentes</h2>
<p>O maior fator é o tipo de gravação. A fala ocupa uma faixa estreita de frequências, tem pausas longas e quase nada de útil na imagem estéreo, o que permite ao codificador descrevê-la com pouquíssimos bits. A música não tem nada disso. Ela é larga, densa, contínua, e muitas vezes depende da posição no estéreo para que os instrumentos continuem distinguíveis.</p>
<p>Por isso juntar os canais em mono vale a pena para um áudio de voz e prejudica uma música. O mono não deixa um arquivo com perdas menor, porque bitrate vezes duração continua sendo a conta toda, mas permite ao codificador gastar cada bit num canal só, em vez de dividir entre dois. Em bitrates baixos isso quase dobra a qualidade sem custo. Numa música, a mesma operação pode fazer instrumentos sumirem onde os dois canais se cancelam.</p>
<p>O efeito prático é uma grande diferença no que cabe. Fala codificada em Opus mono continua limpa até cerca de 32 kbps, o que coloca mais ou menos uma hora dentro dos 16 MB do WhatsApp. Música precisa de algo perto de 96 kbps para deixar de soar comprimida, o que coloca o mesmo limite em uns vinte minutos. Dividir só se torna necessário depois desses pontos, e nesse caso é a resposta honesta: três arquivos que soam bem são melhores que um que soa mal. Se preferir dividir à mão, use <a href="/audio-splitter">dividir áudio em partes</a>.</p>
<p>Tudo isso acontece no seu navegador. O arquivo é lido no seu aparelho e não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
