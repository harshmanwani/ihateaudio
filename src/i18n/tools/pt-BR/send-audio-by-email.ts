import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-by-email.strings';

export default {
  slug: 'enviar-audio-por-email',
  name: 'Enviar áudio por e-mail',
  title: 'Enviar áudio por email sem estourar o limite do Gmail',
  description:
    'Faça um áudio grande caber como anexo no Gmail, no Outlook ou num e-mail corporativo. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Faça uma gravação caber como anexo e chegar de verdade na caixa de entrada.',
  short: 'Faça um áudio caber como anexo de e-mail, já contando o limite real do Gmail e do Outlook.',
  keywords: [
    'enviar áudio por email',
    'enviar audio por email',
    'enviar áudio grande por email',
    'como enviar arquivo de áudio grande por email',
    'limite de anexo do Gmail',
    'anexo muito grande gmail',
    'enviar audio por e-mail',
  ],
  steps: [
    'Escolha qual limite você está enfrentando de verdade. O seu provedor limita o que você envia, mas o do destinatário limita o que chega, e o menor dos dois é o que decide.',
    'Solte a gravação na página. O limite mostrado é o real, já ajustado pela codificação extra que faz um limite de 25 MB se comportar como um de 18 MB.',
    'Confira se ele leu o arquivo como fala ou música. Uma gravação de voz aguenta muito mais compressão que uma mixagem, e corrigir um palpite errado leva um toque.',
    'Escolha um caminho e, se o arquivo for importante, use Ouvir antes para conferir quinze segundos com essas configurações.',
    'Baixe e anexe. Se o resultado tiver várias partes, envie cada uma num e-mail separado. Uma única mensagem com todas volta a passar do limite.',
  ],
  faq: [
    {
      q: 'Por que um arquivo de 25 MB é grande demais para um limite de 25 MB?',
      a: 'Porque anexos não são enviados como bytes brutos. O e-mail foi feito para levar texto, então tudo que é binário é convertido em texto com base64 antes de sair, e essa conversão aumenta o tamanho em cerca de um terço. Um arquivo de 25 MB vira uns 33 MB de mensagem, acima do limite em que parecia caber. O teto prático do Gmail fica perto de 18 MB, e é com esse número que esta página trabalha.',
    },
    {
      q: 'O limite que importa é o meu ou o do destinatário?',
      a: 'Os dois, e vale o menor. O seu provedor decide se a mensagem sai; o do destinatário decide se ela chega. O Gmail permite 25 MB na saída e 50 MB na entrada, o Outlook permite 20 MB, e servidores de e-mail de empresas muitas vezes estão em 10 MB sem avisar ninguém. Se você não sabe para onde vai, a opção de e-mail de trabalho é a suposição segura. Uma mensagem que volta depois que você já seguiu em frente é pior que uma um pouco menor do que precisava.',
    },
    {
      q: 'O Gmail oferece enviar pelo Drive. Por que não aceitar?',
      a: 'Muitas vezes você deve aceitar. Mas isso transforma o que você envia de um arquivo numa permissão, e permissões expiram, são revogadas e falham para pessoas de fora da sua organização ou que leem no celular. Um link do Drive também não funciona quando é encaminhado para alguém a quem você nunca deu acesso. Quando a pessoa precisa do áudio em si, seja um cliente, um editor, alguém que vai transcrever ou abrir em outro programa, um anexo que simplesmente chega é mais confiável.',
    },
    {
      q: 'Devo compactar em ZIP antes?',
      a: 'Não ajuda. O ZIP funciona achando repetições, e um MP3, M4A ou Opus já teve toda a redundância espremida pelo codificador. Compactar um desses costuma economizar menos de dois por cento, e o arquivo ZIP ainda é convertido em base64 na saída, então o acréscimo volta do mesmo jeito. A única coisa que reduz de verdade um áudio já comprimido é codificar de novo ou encurtar.',
    },
    {
      q: 'Qual formato é mais seguro para alguém que eu não conheço?',
      a: 'MP3. Ele não é o mais eficiente, porque o M4A é melhor no mesmo tamanho e o Opus é melhor ainda, mas é o único que você pode anexar sem se perguntar o que o destinatário tem instalado. Esta página oferece M4A e MP3 para e-mail e deixa o Opus de fora de propósito, porque um anexo é aberto pelo que estiver no computador da outra pessoa, e .opus ainda é o formato com mais chance de não abrir num notebook de trabalho.',
    },
    {
      q: 'Ele dividiu minha gravação em três arquivos. Posso anexar todos num e-mail só?',
      a: 'Na mesma mensagem, não. O limite vale para a mensagem inteira, então três partes de 17 MB num e-mail formam uma mensagem de 51 MB que volta exatamente como o original voltaria. Envie em três mensagens, numeradas como os nomes dos arquivos. As partes são cortadas em pausas naturais, e não em intervalos exatos de relógio, então cada uma começa e termina num ponto que faz sentido.',
    },
  ],
  ui: {
    suffix: 'enviar',
    action: 'Fazer caber',
    dropTitle: 'Solte o anexo que voltou',
    dropHint: 'qualquer tamanho. Ele é lido no seu aparelho, não é enviado',
  },
  prose: `<h2>O terço que desaparece</h2>
<p>Esta página serve para enviar áudio por e-mail: ela calcula como fazer uma gravação caber como anexo. Para reduzir um arquivo sem pensar num destino específico, use a ferramenta para <a href="/audio-compressor">comprimir áudio</a>.</p>
<p>Os limites de anexo de e-mail são os únicos da internet que enganam você, e fazem isso por um motivo que tem quase cinquenta anos. O e-mail foi feito para levar texto, mais exatamente ASCII de sete bits, e por baixo ele nunca deixou de ser isso. Tudo o que não é texto precisa ser traduzido em texto antes de viajar, e o esquema usado para isso, o base64, representa cada três bytes do seu arquivo com quatro caracteres.</p>
<p>São 33% a mais, antes dos cabeçalhos. Então um áudio de 25 MB sai da sua caixa como uns 33 MB de mensagem e é recusado por um servidor que aceitaria 25 sem problema. O limite nunca mentiu sobre o número; ele estava medindo a mensagem, e você estava medindo o arquivo. O teto real por trás dos 25 MB do Gmail é cerca de 18 MB de áudio, e por trás dos 20 MB do Outlook fica perto de 14.</p>
<p>Esta página trabalha com o número real e não com o anunciado, e por isso o limite que ela mostra é menor do que o seu provedor informa. É a mesma conta que todos os outros destinos daqui usam, com um multiplicador a mais.</p>
<h2>Dois limites, e um que você não vê</h2>
<p>A outra armadilha é que enviar um e-mail envolve duas regras, não uma. O seu provedor decide se a mensagem pode sair. O provedor do destinatário decide se ela pode chegar. As duas são definidas de forma independente, e você só consegue ver uma.</p>
<p>O Gmail e o Outlook são generosos para os padrões atuais. Servidores de e-mail de empresas muitas vezes não são. Um limite de entrada de 10 MB é comum e aplicado em silêncio, então a primeira notícia que você tem é uma mensagem de erro horas depois, ou nada. Se você está enviando para o endereço de uma empresa que não administra, supor 10 MB custa um arquivo um pouco menor e garante uma mensagem que chega.</p>
<p>No caso do áudio, isso dói menos do que parece, porque a fala comprime muito bem. Uma hora de entrevista ou ditado cabe em 18 MB num bitrate perfeitamente compreensível, e muitas vezes em 10 MB. Música é o caso difícil: precisa de várias vezes mais bitrate para deixar de soar degradada, então uma mixagem completa muitas vezes não cabe como anexo sem dividir ou sem aceitar perda real de qualidade. Quando isso acontece, um link é mesmo a melhor resposta, e vale dizer isso em vez de fingir o contrário.</p>
<p>Se a gravação tem silêncios longos, tirar essas pausas com o <a href="/silence-remover">removedor de silêncio</a> antes pode evitar a divisão. O arquivo é lido no seu navegador e não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
