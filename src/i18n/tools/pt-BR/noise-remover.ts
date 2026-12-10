import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/noise-remover.strings';

export default {
  slug: 'remover-ruido',
  name: 'Remover ruído de fundo',
  title: 'Remover ruído de áudio online grátis: ruído de fundo',
  description:
    'Remova ruído de fundo de gravações de voz com IA, direto no navegador: ventilador, ar-condicionado, chiado. Grátis, sem cadastro e sem enviar nada.',
  tagline: 'Tire o chiado e o zumbido de fundo de uma gravação de voz em segundos, sem enviar o arquivo.',
  short: 'Tire chiado, zumbido e ruído de fundo de gravações de voz com IA.',
  keywords: [
    'remover ruído de áudio',
    'remover ruido de audio',
    'remover ruído de fundo',
    'remover ruido de fundo de audio',
    'tirar ruído do áudio',
    'tirar ruido do audio',
    'reduzir ruído de áudio online',
    'redução de ruído',
    'tirar chiado do áudio',
  ],
  steps: [
    'Solte a gravação na página. Não há modelo para baixar nesta ferramenta: ele é pequeno o bastante para vir junto com o site, então começa a trabalhar na hora.',
    'Clique em Limpar a gravação. O arquivo inteiro é processado umas oitenta vezes mais rápido que o tempo real, então até uma entrevista longa fica pronta em segundos, não em minutos.',
    'Ouça e compare. A versão limpa aparece no próprio player embaixo dos controles, com o original ainda no player de cima, então você pode tocar um contra o outro e ouvir exatamente o que saiu. Força total nem sempre é o melhor: numa gravação em que a sala faz parte do clima, deixar um pouco do original soa mais natural.',
    'Baixe quando estiver bom. Se o áudio vai depois para uma transcrição, passe por aqui primeiro: o reconhecimento de fala fica bem mais preciso sem o chiado.',
  ],
  faq: [
    {
      q: 'Que tipo de ruído ele remove?',
      a: 'Ruído de fundo constante: ar-condicionado, ventilador de computador, zumbido de trânsito pela janela, chiado de fita, o barulho geral de uma sala. Ele é muito bom com tudo o que é contínuo e não muda. Funciona bem pior com barulhos repentinos (uma porta batendo, uma tosse, uma cadeira arrastando), porque eles parecem parte da fala para um modelo treinado para separar voz de fundo constante.',
    },
    {
      q: 'Por que aqui não há nada para baixar, se as outras ferramentas de IA precisam de 40 ou 64 MB?',
      a: 'Porque este modelo é minúsculo. O RNNoise tem uns 150 KB, menos que a maioria das fotos, e vem com o site como qualquer outro arquivo. Ele consegue isso sendo específico: faz um trabalho só, com fala, numa só taxa de amostragem, e foi criado numa época em que rodar um modelo de IA num celular exigia deixá-lo pequeno. Os modelos de separação são grandes porque fazem algo muito mais difícil.',
    },
    {
      q: 'A voz ficou fina ou com som de debaixo d’água.',
      a: 'Baixe a força. O modelo decide, banda por banda e momento a momento, quanto do que ouve é voz, e onde não tem certeza ele atenua. Numa gravação em que o ruído e a voz se sobrepõem muito, ele tira um pouco da voz junto com o ruído, e o resultado é esse som oco e processado. Misturar de volta 20 ou 30 por cento do original costuma devolver o corpo da voz sem trazer o ruído de volta.',
    },
    {
      q: 'Ele tira a música de fundo de uma fala?',
      a: 'Não muito bem, e é outro problema. Ele foi treinado para separar voz de ruído constante, e música não é nem constante nem ruído. Se houver música por baixo do diálogo, o removedor de voz faz um trabalho muito melhor, porque separar uma voz de um arranjo é exatamente aquilo para que ele foi feito.',
    },
    {
      q: 'Funciona com canto?',
      a: 'Pior do que com fala. O RNNoise foi treinado com fala, então aprendeu como uma voz falando aparece, e notas cantadas longas às vezes são tratadas como ruído tonal e atenuadas. Para música, use as ferramentas de separação.',
    },
    {
      q: 'Por que o arquivo volta com outra qualidade?',
      a: 'Não deveria, mas há uma pequena ida e volta inevitável: o modelo trabalha a 48 kHz, então uma gravação de 44,1 kHz é reamostrada para cima, processada e reamostrada de volta. As duas conversões usam o reamostrador do próprio navegador, com um filtro adequado, então a perda fica muito abaixo do audível. Mas o arquivo não é idêntico bit a bit nos trechos em que nada foi removido.',
    },
  ],
  ui: {
    suffix: 'limpo',
    action: 'Baixar o áudio limpo',
    title: 'Limpeza',
    hint: 'Um redutor de ruído com IA, rodando no seu dispositivo. Nada para baixar antes.',
    strength: 'Força',
    strengthAria: 'Força da limpeza em porcentagem',
    strengthHint:
      'A força total tira o máximo de ruído. Diminuir mistura de volta um pouco do original, o que soa mais natural quando a sala faz parte da gravação.',
    runLabel: 'Limpar a gravação',
    runBusy: 'Limpando',
    runHint:
      'Leva segundos. Ouça antes de baixar e mude a força se a voz ficar fina.',
    runDone:
      'Limpo. O resultado tem o próprio player abaixo. Compare com o original acima e depois baixe.',
    cleaning: 'Limpando',
    resultLabel: 'Limpo',
    reportNothing:
      'Quase nada foi removido, o que normalmente quer dizer que a gravação já estava limpa ou que o ruído não é do tipo constante que esta ferramenta trata.',
    reportRemoved:
      'O resultado ficou cerca de {db} dB mais baixo no total, que é o ruído que saiu. Se a voz ficou fina, diminua a força e rode de novo.',
  },
  prose: `<h2>Como um modelo de 150 KB consegue fazer isto</h2>
<p>Esta ferramenta remove ruído de fundo constante de gravações de voz: chiado, zumbido, ventilador, ar-condicionado. Ela não corta trechos do áudio: para apagar as pausas, use a ferramenta para <a href="/silence-remover">remover silêncio do áudio</a>. E para tirar música de trás de uma fala, use o <a href="/vocal-remover">removedor de voz</a>.</p>
<p>A maior parte da redução de ruído funciona por subtração: mede o ruído num trecho sem fala e subtrai esse perfil da gravação inteira. Funciona, e tem uma falha famosa: o artefato chamado ruído musical, um brilho de pequenos tons onde a subtração deixou sobras desiguais.</p>
<p>O RNNoise faz outra coisa. Ele divide o sinal em umas duas dezenas de bandas de frequência e, a cada quadro de 10 milissegundos, pergunta a um pequeno modelo recorrente quanto de cada banda é voz. A resposta é um ganho por banda, aplicado de forma suave. Como o modelo carrega um estado de um quadro para o outro, ele sabe se está no meio de uma palavra ou numa pausa, e essa é a informação que um perfil de ruído fixo não tem.</p>
<p>Ele é pequeno porque só precisa produzir essas duas dezenas de ganhos, em vez de reconstruir uma forma de onda, e porque foi feito para rodar em tempo real em hardware modesto. É essa limitação que permite que ele venha dentro de uma página da web, em vez de depender de um download.</p>
<h2>Onde ele ajuda mais</h2>
<p>Entrevistas e mensagens de voz gravadas em salas comuns são o melhor caso. Também tudo o que você pretende transcrever: o reconhecimento de fala piora rápido com ruído de fundo, e limpar antes melhora a transcrição de forma mensurável. Depois de limpar, passe o arquivo pela ferramenta para <a href="/audio-transcriber">transcrever áudio</a>.</p>
<p>Ele também combina bem com a remoção de silêncio. Limpar primeiro e depois remover o silêncio dá um resultado melhor do que o contrário, porque o detector de silêncio procura trechos abaixo de um nível, e é muito mais fácil achá-los depois que o ruído de fundo baixou.</p>
<h2>Quando não usar</h2>
<p>Em tudo o que tem o fundo como conteúdo. Ambiência gravada de propósito, uma sala ao vivo cujo som você queria, uma gravação de campo: esta ferramenta vai tirar exatamente aquilo que você foi buscar.</p>
<p>Em música, como já foi dito: ela foi treinada com fala e trata notas longas com desconfiança. E em tudo o que você possa precisar como prova, em que a gravação deve ficar como foi captada, e não como soa melhor.</p>
<h2>Como tirar o melhor resultado</h2>
<p>Comece com a força no máximo e ouça. Se a voz ficar oca ou metálica, diminua a força aos poucos até o corpo voltar, mesmo que um pouco do ruído volte junto. Um leve ruído de sala incomoda muito menos o ouvinte do que uma voz processada demais.</p>
<p>Se a gravação estiver muito baixa, limpe primeiro e depois use a ferramenta para <a href="/volume-booster">aumentar o volume</a>. Assim o ganho é aplicado a uma gravação que já está sem o ruído.</p>`,
} satisfies ToolLocale<Ui>;
