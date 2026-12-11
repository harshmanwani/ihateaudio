import type { HomeCopy } from './en';

export default {
  title: 'ihateaudio: ferramentas de áudio grátis no navegador',
  description:
    '49 ferramentas de áudio grátis que rodam no seu navegador. Corte, converta, junte e aumente o volume. Nada é enviado e não há cadastro.',
  crosspromo: 'Precisa editar vídeo? Experimente o {site}',
  h1: 'Editar áudio é um sofrimento. A gente deixa isso mais leve.',
  lede: '{n} ferramentas que rodam aqui mesmo, no seu navegador. Solte um arquivo e receba o resultado pronto. Sem envio, sem cadastro, tudo grátis.',
  claude: 'Usa o Claude? Adicione estas ferramentas como conector',
  searchPlaceholder: 'Buscar entre {n} ferramentas…',
  searchLabel: 'Buscar ferramentas',
  filterLabel: 'Filtrar ferramentas por categoria',
  all: 'Todas',
  searchEmpty: 'Nada encontrado. Tente “cortar”, “mp4 para mp3”, “aumentar volume” ou “toque”.',
  toolCount: '{n} ferramentas',
  itemListName: 'Ferramentas de áudio grátis no navegador',
  trust: {
    heading: 'Seu áudio nunca sai do seu aparelho.',
    lede: 'Todas as ferramentas daqui funcionam dentro do navegador, no seu próprio aparelho. Você não precisa acreditar só na nossa palavra. Conferir leva uns trinta segundos, e a gente prefere que você confira.',
    steps: [
      {
        title: 'Solte seu arquivo',
        body: 'Ele é lido direto do seu aparelho. Nada para transferir, nenhuma fila para esperar, nenhum limite de tamanho. Uma gravação de duas horas abre tão rápido quanto o seu aparelho consegue ler.',
      },
      {
        title: 'Faça o que precisa',
        body: 'Seu navegador tem há anos um motor de áudio completo, o mesmo que roda jogos na web e chamadas de vídeo. A gente só deu a ele um bom conjunto de botões. O trabalho é feito pelo seu aparelho, então nada fica esperando um servidor em algum lugar.',
      },
      {
        title: 'Baixe e pronto',
        body: 'O arquivo final é gerado pela mesma página e vai para os seus downloads. Feche a aba e qualquer rastro do seu áudio vai embora junto. O ciclo inteiro é esse.',
      },
    ],
    facts: [
      {
        title: 'Nenhum envio, e dá para conferir',
        body: 'Olhe a aba de rede enquanto trabalha. Nenhuma requisição leva o seu arquivo para lugar nenhum.',
      },
      {
        title: 'Funciona até no wi-fi do avião',
        body: 'Abra uma ferramenta, fique offline e continue trabalhando. Nenhum site que exige envio consegue fazer isso.',
      },
      {
        title: 'Nada para entrar',
        body: 'Aqui não existe conta nenhuma, então não há senha, perfil ou lista de e-mails que possa parar onde não deveria.',
      },
    ],
    cared: {
      title: 'Feito com cuidado',
      body: 'Passamos horas demais em detalhes como a precisão da forma de onda, para que você nunca precise pensar neles.',
      about: 'O que entrou nisso',
      and: 'e',
      privacy: 'o que fazemos com seus dados',
    },
  },
  faqHeading: 'Perguntas frequentes',
  faq: [
    {
      q: 'É grátis mesmo ou tem alguma pegadinha?',
      a: 'É grátis mesmo. Sem teste que expira, sem plano “pro” escondendo o que é bom, sem marca d’água no arquivo, sem limite diário e sem conta. Ninguém vai pedir seu e-mail. Não existe nada para fazer upgrade.',
    },
    {
      q: 'Meu arquivo é enviado para algum lugar?',
      a: 'Não. O navegador lê o arquivo direto do seu aparelho e faz todo o trabalho ali. Você também não precisa confiar na gente: abra a aba de rede enquanto edita, ou ative o modo avião depois que a página carregar. Tudo continua funcionando, porque nunca houve nada do outro lado.',
    },
    {
      q: 'Qual o tamanho máximo de arquivo?',
      a: 'Não definimos limite nenhum, porque não há envio para limitar. O teto real é o seu próprio aparelho: cerca de 40 minutos de áudio de uma vez no celular e algumas horas no notebook. Se o arquivo for grande demais, a ferramenta avisa logo no início, em vez de travar no meio.',
    },
    {
      q: 'Quais formatos funcionam?',
      a: 'MP3, WAV, M4A, AAC, OGG, Opus, FLAC e WebM abrem na hora. WMA, AIFF e outros formatos menos comuns passam pelo conversor, que baixa um decodificador mais completo na primeira vez que você precisa dele. Arquivos de vídeo também funcionam, se você só quer tirar o áudio deles.',
    },
    {
      q: 'Dá para usar no celular?',
      a: 'Sim, e o site foi feito para isso. Todos os controles têm tamanho de polegar, a forma de onda responde bem ao arrastar com o dedo, e os criadores de toque partem do princípio de que você está no celular em que quer o toque. Também dá para instalar na tela inicial, se você quiser.',
    },
    {
      q: 'Funciona offline?',
      a: 'Depois que a página carrega, sim. Use no avião, no wi-fi de hotel que mal funciona, onde for. A única exceção é o conversor de formatos, que precisa de um download na primeira vez que você pede algo fora do comum.',
    },
    {
      q: 'Por que eu deveria acreditar que nada é enviado?',
      a: 'Porque você confere isso em uns trinta segundos e não precisa acreditar na nossa palavra. Abra as ferramentas do navegador, olhe a aba de rede e edite um arquivo. Nada sai. Depois desligue o wi-fi e continue editando. Nenhum site que envia o seu áudio consegue fazer isso.',
    },
  ],
} satisfies HomeCopy;
