import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/android-ringtone-maker.strings';

export default {
  slug: 'criar-toque-android',
  name: 'Criar toque para Android',
  title: 'Criar toque para Android online grátis: toque em MP3',
  description:
    'Crie um toque de celular para Android a partir de qualquer música e baixe em MP3, com o passo a passo para Samsung, Pixel e outros. Grátis e sem envio.',
  tagline: 'Transforme qualquer música num toque de celular em MP3 e veja onde configurar no seu Android.',
  short: 'Corta uma música e gera um toque em MP3 para qualquer Android.',
  keywords: [
    'criar toque para Android',
    'criar toque de celular online',
    'fazer toque de celular online',
    'transformar música em toque de celular',
    'transformar musica em toque de celular',
    'toque personalizado Android',
    'toque para android',
    'toque mp3',
  ],
  steps: [
    'Solte a faixa na página. O arquivo é decodificado pelo próprio navegador, então nada é enviado e não há fila de espera.',
    'Arraste as alças sobre o trecho que você quer. O Android não impõe limite de duração, mas uma ligação só toca por cerca de 25 segundos antes de cair na caixa postal, então o que passar disso nunca é ouvido.',
    'Toque a seleção com repetição e confira o primeiro segundo. É essa parte que precisa ser reconhecível de dentro do bolso.',
    'Ligue o fade out se o trecho terminar de forma brusca e clique em Baixar toque para salvar um MP3.',
    'Passe o MP3 para o celular e adicione o toque nas Configurações. O caminho exato no Samsung, no Pixel e em outros Android aparece embaixo da ferramenta depois que o arquivo é salvo.',
  ],
  faq: [
    {
      q: 'Existe limite de duração no Android?',
      a: 'Não. O Android aceita um arquivo de dez minutos como toque sem reclamar. O limite prático é que uma ligação não atendida toca por cerca de 25 a 30 segundos antes de ir para a caixa postal, então o fim simplesmente nunca é tocado. Qualquer coisa entre 15 e 30 segundos é uma boa meta.',
    },
    {
      q: 'Por que MP3 e não M4R?',
      a: 'O M4R é uma convenção só da Apple, e os seletores de toque do Android em geral nem mostram esse arquivo. O Android lê MP3, OGG, M4A, WAV e FLAC como toque, e o MP3 é o que funciona sem discussão em qualquer celular dos últimos quinze anos. Ele também é codificado na hora aqui, sem baixar nenhum conversor.',
    },
    {
      q: 'Copiei o arquivo para o celular, mas ele não aparece na lista de toques.',
      a: 'Há duas causas prováveis. Ou o sistema ainda não indexou o arquivo (reiniciar o celular força uma nova busca), ou o arquivo está numa pasta que o seletor não examina. A solução confiável é esquecer as pastas e usar o botão de mais, ou “Adicionar toque”, dentro do seletor de toques. Ele abre um navegador de arquivos e deixa você apontar para o arquivo onde quer que ele esteja, em geral em Downloads.',
    },
    {
      q: 'Como isso muda no Samsung e no Pixel?',
      a: 'Só nos nomes. Num Samsung com One UI o caminho é Configurações → Sons e vibração → Toque, depois o botão de mais no canto superior direito. Num Pixel é Configurações → Som e vibração → Toque do telefone → Meus sons, depois o botão de mais. Os dois abrem o mesmo seletor de arquivos do sistema por baixo.',
    },
    {
      q: 'Posso pôr um toque diferente para um contato?',
      a: 'Sim, e é a coisa mais útil que se pode fazer com um toque personalizado. Abra o app Contatos, escolha a pessoa, toque em Editar ou no menu de três pontos e depois em Definir toque. Toques por contato substituem o padrão e deixam você saber quem está ligando sem olhar.',
    },
    {
      q: 'Posso usar o mesmo arquivo para notificações ou alarmes?',
      a: 'Sim. O Android não marca um arquivo por finalidade, então um MP3 pode servir de toque, som de notificação e alarme. Para notificações, corte um trecho bem mais curto: de dois a quatro segundos está certo, e qualquer coisa mais longa irrita depois da décima mensagem do dia.',
    },
    {
      q: 'Num celular com dois chips, posso pôr um toque para cada chip?',
      a: 'Na maioria das versões do Android, sim. A opção de toque nas Configurações se divide em uma linha por chip quando os dois estão ativos, e cada linha aceita um arquivo próprio. Os passos para adicionar o arquivo são os mesmos.',
    },
  ],
  ui: {
    suffix: 'toque',
    action: 'Baixar toque',
    title: 'Toque',
    selectionHint: 'Arraste as alças ou digite os tempos exatos.',
    start: 'Início',
    end: 'Fim',
    length: 'Duração',
    lengthHint: 'Sem limite, mas uma ligação para de tocar depois de cerca de 25 segundos.',
    fadeOut: 'Fade out no fim',
    fadeLength: 'Duração do fade',
    fadeLengthAria: 'Duração do fade out em segundos',
    longNote:
      'Essa seleção é mais longa do que uma ligação toca. O Android aceita, mas a parte final só vai ser ouvida se alguém deixar o celular tocar até cair na caixa postal.',
    installHeading: 'Como definir o MP3 como toque',
    installGet:
      'Passe o arquivo para o celular. Se você baixou no próprio celular, ele já está em Downloads. A partir de um computador, use um cabo USB, o Google Drive, o Nearby Share ou mande por e-mail para você mesmo: qualquer coisa que deixe um arquivo de verdade no armazenamento, e não um link de streaming.',
    installOpen: 'Abra a configuração de toque do seu celular:',
    samsungLabel: 'Samsung (One UI):',
    samsungPath: 'Configurações → Sons e vibração → Toque.',
    pixelLabel: 'Pixel (Android puro):',
    pixelPath: 'Configurações → Som e vibração → Toque do telefone → Meus sons.',
    otherLabel: 'Xiaomi, OnePlus, Motorola e outros:',
    otherPath:
      'Configurações → Som (ou Som e vibração) → Toque. Os nomes mudam, a tela não.',
    installAdd:
      'Toque no botão de mais, em geral no canto superior direito no Samsung e no fim da lista no Pixel, e escolha o MP3 em Downloads. Este é o passo que importa: ele copia o arquivo para a biblioteca de toques do sistema, e é por isso que funciona mesmo quando o arquivo está numa pasta que o seletor nunca teria examinado.',
    installSave:
      'Selecione o novo toque e confirme com Salvar ou com o gesto de voltar. Ele passa a aparecer na lista para sempre, junto com os toques que vêm no celular.',
    installHint:
      'Só para um contato: Contatos → a pessoa → Editar ou o menu de três pontos → Definir toque. Para um som de notificação, o mesmo arquivo aparece em Configurações → Som → Som de notificação.',
  },
  prose: `<h2>O Android não liga para o nome do arquivo</h2>
<p>Esta página serve para criar toque para Android, ou qualquer toque de celular em MP3. Se o seu celular é um iPhone, use a ferramenta de <a href="/ringtone-maker">criar toque para iPhone</a>, que gera o M4R que o iOS exige.</p>
<p>Um toque de Android é só um arquivo de áudio. Não há contêiner especial, nem extensão reservada, nem nada parecido com o truque do M4R que o iPhone exige. O sistema lê MP3, OGG, M4A, WAV e FLAC como toque, e decide o que um arquivo é perguntando ao decodificador, e não lendo as três últimas letras do nome.</p>
<p>É por isso que esta página exporta MP3 simples e nada mais. Ele é codificado na hora no navegador, sem conversor para baixar, toca em qualquer versão do Android ainda em uso, e um trecho de 30 segundos a 192 kbps tem menos de um megabyte. Um toque sem perda não faria sentido: nenhum alto-falante de celular revela a diferença, e o arquivo seria vinte vezes maior para um som que você ouve do outro lado da sala.</p>
<h2>Quanto um toque deve durar</h2>
<p>Não há limite técnico, e é justamente por isso que as pessoas erram. A operadora manda uma ligação não atendida para a caixa postal depois de uns 25 segundos, e a maioria das pessoas chega ao celular em cinco. Um toque de 90 segundos não é um toque mais longo; é um toque de 25 segundos com um minuto de áudio que ninguém nunca ouviu pendurado no fim.</p>
<p>Corte algo entre 15 e 30 segundos e ponha a parte reconhecível primeiro. Refrões e riffs funcionam; introduções de clima e crescendos lentos não, porque a ligação é atendida antes de eles chegarem. Repita a seleção enquanto escuta e preste atenção na emenda. Um toque se repete até ser atendido, então a passagem do fim de volta ao começo é ouvida tantas vezes quanto o próprio trecho. Um fade out curto suaviza essa emenda e faz um corte qualquer soar intencional.</p>
<h2>Onde o Android guarda os toques, e por que isso mudou</h2>
<p>Versões antigas do Android esperavam os toques numa pasta <code>Ringtones</code> no armazenamento interno ou no cartão SD, e o sistema indexava o que encontrasse ali. Muitos tutoriais ainda mandam criar essa pasta. Em geral funciona, mas não é mais o mecanismo em que o sistema se apoia.</p>
<p>O Android 10 trouxe o armazenamento com escopo, que impediu os apps de navegar pelo sistema de arquivos inteiro e passou a escolha de toques para o seletor de arquivos do sistema. O botão de mais na lista de toques abre esse seletor, copia o seu arquivo para a biblioteca de toques do celular e o registra direito. É um toque a mais na tela e elimina toda dúvida sobre pastas, todo “por que meu arquivo não aparece” e toda espera pela indexação. Use esse botão mesmo que o truque da pasta funcionasse.</p>
<p>Uma consequência que vale saber: como o arquivo é copiado para a biblioteca de toques, apagar o original de Downloads depois não remove o toque. Pode limpar a pasta Downloads sem medo. Se quiser só cortar um trecho de música para outro uso, a ferramenta de <a href="/audio-trimmer">cortar áudio</a> exporta em vários formatos.</p>`,
} satisfies ToolLocale<Ui>;
