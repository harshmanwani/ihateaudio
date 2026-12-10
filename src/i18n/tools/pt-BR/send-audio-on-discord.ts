import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-discord.strings';

export default {
  slug: 'enviar-audio-discord',
  name: 'Enviar áudio no Discord',
  title: 'Enviar áudio no Discord dentro do limite de 10 MB',
  description:
    'Faça um áudio caber no limite de 10 MB do Discord, ou no do seu Nitro ou servidor, sem estragar a mixagem. Grátis e sem enviar o arquivo.',
  tagline: 'Faça sua faixa caber no limite de envio do Discord e continuar soando como você mixou.',
  short: 'Faça um áudio caber no limite do Discord, com ou sem Nitro, em um arquivo ou em partes.',
  keywords: [
    'enviar áudio no Discord',
    'enviar audio no discord',
    'limite de áudio no Discord',
    'limite audio discord',
    'arquivo grande no Discord',
    'limite de 10 MB do Discord',
    'arquivo muito grande discord',
  ],
  steps: [
    'Defina primeiro o seu limite real. É a única configuração que esta página não descobre sozinha, porque depende do seu plano Nitro e do servidor em que você vai postar.',
    'Solte a faixa na página. A duração e o tamanho real aparecem na hora, comparados com o limite que você escolheu.',
    'Dê uma olhada na linha que diz se é fala ou música. Uma faixa produzida e uma gravação de voz têm pisos de bitrate bem diferentes, e corrigir um palpite errado leva um toque.',
    'Escolha um caminho e, se quiser conferir, use Ouvir antes para escutar quinze segundos com essas configurações antes de processar tudo.',
    'Baixe e arraste o resultado para o canal. Tudo o que o Discord consegue reproduzir aparece com um player na própria conversa, e não como um anexo simples.',
  ],
  faq: [
    {
      q: 'Qual é o limite de envio do Discord hoje?',
      a: 'Dez megabytes numa conta grátis. Foi 8 MB por anos, subiu por pouco tempo para 25 MB e caiu para 10 MB em setembro de 2024, e por isso tanta dica sobre ele está desatualizada. O Nitro Basic sobe o limite para 50 MB e o Nitro completo para 500 MB. É o limite mais apertado entre as grandes plataformas, e por isso uma faixa de cinco minutos num bitrate normal não passa.',
    },
    {
      q: 'Por que o limite parece diferente em cada servidor?',
      a: 'Porque duas coisas separadas aumentam o limite, e elas não funcionam do mesmo jeito. O Nitro é seu e vai com você para qualquer servidor. Os impulsos (boosts) são do servidor e valem para todo mundo que posta nele, pagando ou não. O nível 2 sobe o servidor para 50 MB e o nível 3 para 100 MB. Então o mesmo arquivo pode subir num canal e ser recusado no seguinte, e o número que vale é o maior dos dois onde você está postando.',
    },
    {
      q: 'Por que não usar um serviço de arquivos e colar um link?',
      a: 'Para um arquivo de projeto grande, essa é mesmo a melhor resposta. Para áudio, geralmente não, porque um link é algo em que as pessoas precisam decidir clicar, enquanto um arquivo enviado ganha um player que elas tocam sem sair da conversa. Num canal em que você mostra um trabalho em andamento e espera reações, essa diferença é quase tudo. Vale a pena usar link quando o arquivo é grande de verdade e a alternativa é destruir a qualidade.',
    },
    {
      q: 'Qual formato devo enviar para pedir opinião sobre uma mixagem?',
      a: 'O que passar pelo limite com o maior bitrate, e para música isso costuma ser Opus. Entre 96 e 128 kbps ele aguenta bem o suficiente para as decisões de mixagem continuarem audíveis, enquanto um MP3 do mesmo tamanho fica claramente mais abafado nos agudos. O que você deve evitar é enviar algo tão espremido que as pessoas comentem os defeitos da compressão em vez da sua mixagem, que é justamente o problema que esta página tenta evitar.',
    },
    {
      q: 'O Discord codifica de novo o que eu envio?',
      a: 'Não. Diferente das imagens e vídeos, um anexo de áudio é guardado e servido exatamente com os bytes que você enviou, e o player da conversa toca esse arquivo. O que você faz aqui é o que todos no canal ouvem, sem uma segunda perda de qualidade.',
    },
    {
      q: 'A opção em partes me dá quatro arquivos. Isso é mesmo melhor?',
      a: 'Às vezes, e a página mostra as duas opções para você julgar. Quatro arquivos num bitrate que soa bem são a melhor resposta para algo que as pessoas vão ouvir com atenção: um set, um podcast, uma gravação longa. Um arquivo único bem espremido é melhor quando o objetivo é uma referência rápida que só precisa ser audível. A lista de caminhos é ordenada pelo menor número de arquivos, mas um arquivo único mais grosseiro sempre aparece também, porque “bom o bastante agora” é uma vontade legítima.',
    },
  ],
  ui: {
    suffix: 'enviar',
    action: 'Fazer caber',
    dropTitle: 'Solte o arquivo que o Discord recusou',
    dropHint: 'qualquer tamanho. Ele é lido no seu aparelho, não é enviado',
  },
  prose: `<h2>O limite mais apertado, e o mais confuso</h2>
<p>Esta página serve para enviar áudio no Discord: ela calcula como fazer uma faixa caber no seu limite real de envio. Para reduzir um arquivo sem pensar num destino específico, use a ferramenta para <a href="/audio-compressor">comprimir áudio</a>.</p>
<p>O limite de envio do Discord é incomum por dois motivos. Ele é pequeno de verdade, já que dez megabytes numa conta grátis são menos de um terço do que o Gmail permite e bem menos que os dezesseis do WhatsApp. E ele é o único que muda conforme o lugar onde você está. O mesmo arquivo, da mesma conta, pode subir num servidor e falhar no seguinte.</p>
<p>Isso acontece porque duas coisas independentes aumentam o teto. O Nitro pertence à conta: o Basic leva você a 50 MB e o Nitro completo a 500 MB, em qualquer lugar. Os impulsos pertencem ao servidor: no nível 2 o limite passa a 50 MB para todo mundo que posta ali, e no nível 3 passa a 100 MB, inclusive para quem nunca pagou nada ao Discord. Seu limite efetivo é o maior dos dois, e por isso o seletor no topo desta página é a primeira coisa a ajustar. Todo o resto é conta em cima desse número.</p>
<p>A história explica a confusão. O limite grátis foi 8 MB por anos, depois subiu por pouco tempo para 25 MB e caiu para 10 MB em setembro de 2024. A maior parte das dicas na internet foi escrita numa dessas fases anteriores, então é comum encontrar um guia confiante citando um número que já não vale.</p>
<h2>O que cabe em dez megabytes</h2>
<p>A 128 kbps, que a maioria das pessoas considera normal, 10 MB são uns dez minutos de áudio. Uma faixa sozinha geralmente cabe. Um set de DJ, um episódio de podcast, a gravação de um ensaio ou um take longo não cabem, e nenhum ajuste muda isso, porque o tamanho de um arquivo com perdas é o bitrate multiplicado pela duração e mais nada.</p>
<p>O que muda é quanta qualidade cada bit compra. É aqui que a escolha do codec deixa de ser detalhe: Opus a 96 kbps fica mais perto do transparente que MP3 a 160, e para fala a diferença é ainda maior. Numa plataforma tão apertada, escolher o codec melhor muitas vezes é a diferença entre um arquivo limpo e três comprometidos. A troca é que o Opus precisa baixar um conversor uma vez antes de funcionar, e por isso toda lista de caminhos aqui também tem uma opção em MP3 que funciona na hora.</p>
<p>Para música, há um piso que vale respeitar. Abaixo de uns 96 kbps, os defeitos da compressão deixam de ser sutis e passam a ser o assunto dos comentários, e se você está postando uma mixagem para receber opinião, opinião sobre o seu codificador não serve para nada. Quando a conta diz que um arquivo único ficaria abaixo desse piso, esta página recomenda dividir. Vários arquivos que soam como o seu trabalho valem mais que um que não soa.</p>
<p>O arquivo é lido no seu navegador e não é enviado para nenhum servidor. Só o resultado final vai para o Discord, quando você mesmo o envia.</p>`,
} satisfies ToolLocale<Ui>;
