// Textos do site, nos três idiomas. O que muda com frequência está no começo.
export const site = {
  // true = mostra o aviso de construção e esconde o site do Google
  rascunho: false,
  // só números, com 55 e DDD (linha profissional); vazio esconde o botão
  whatsapp: '5521997505808',
};

// Links das páginas de agendamento no Google; vazio leva ao "como funciona"
export const agendas = {
  intencoes: 'https://cal.com/fernandaminh/mapa-das-intencoes',
  mapa: 'https://cal.com/fernandaminh/mapa-astral',
  transitos: 'https://cal.com/fernandaminh/transitos',
  infantil: 'https://cal.com/fernandaminh/mapa-infantil',
  mensal: '',
  theta: 'https://cal.com/fernandaminh/thetahealing',
  constelacao: 'https://cal.com/fernandaminh/constelacao',
};

// Mesmas agendas em inglês (usadas também no espanhol: o atendimento é em português ou inglês)
export const agendasEn: typeof agendas = {
  intencoes: 'https://cal.com/fernandaminh/map-of-intentions',
  mapa: 'https://cal.com/fernandaminh/birth-chart',
  transitos: 'https://cal.com/fernandaminh/transits-solar-return',
  infantil: 'https://cal.com/fernandaminh/childs-chart',
  mensal: '',
  theta: 'https://cal.com/fernandaminh/thetahealing-session',
  constelacao: 'https://cal.com/fernandaminh/family-constellation',
};

// Destaque da época (hoje: janeiro e fevereiro). false esconde.
export const mostrarDestaque = true;

export type Lingua = 'pt' | 'en' | 'es';
export type Pagina = 'capa' | 'astrologia' | 'theta' | 'constelacao';

export const rotas: Record<Lingua, Record<Pagina, string>> = {
  pt: { capa: '/', astrologia: '/astrologia/', theta: '/thetahealing/', constelacao: '/constelacao/' },
  en: { capa: '/en/', astrologia: '/en/astrology/', theta: '/en/thetahealing/', constelacao: '/en/family-constellation/' },
  es: { capa: '/es/', astrologia: '/es/astrologia/', theta: '/es/thetahealing/', constelacao: '/es/constelaciones/' },
};

interface Atendimento { id: keyof typeof agendas; nome: string; linha: string; texto: string; preco?: string; pedido?: string; itens?: string[]; }
interface Depoimento { texto: string; autora: string; }
interface Textos {
  html: string; titulo: string; descricao: string; construcao: string; rotulo: string; frase: string;
  nomes: Record<'astrologia' | 'theta' | 'constelacao' | 'sobre', string>;
  linhas: Record<'astrologia' | 'theta' | 'constelacao', string>;
  agendar: string; voltar: string; outros: string; dizem: string; duvidas: string; whats: string; pedir: string; ola: string; faixa: string;
  comoTitulo: string; passos: string[];
  astrologia: Atendimento[];
  destaque: { titulo: string; linha: string; itens: { nome: string; linha: string; id?: keyof typeof agendas; pedido?: string; mais?: string[]; itens?: string[]; fim?: string; preco?: string }[] };
  theta: { blocos: { titulo: string; texto: string }[]; outras: string; item: Atendimento };
  constelacao: { texto: string; item: Atendimento };
  sobre: string[];
  avisoSaude: string; faqTitulo: string; faq: { pergunta: string; resposta: string }[];
  // Publicar só com a autorização de quem escreveu (cliente sem nome).
  depoimentos: Record<'astrologia' | 'theta' | 'constelacao', Depoimento[]>;
}

export const textos: Record<Lingua, Textos> = {
  "pt": {
    "html": "pt-BR",
    "titulo": "Fernanda Falcão Minh · astrologia, ThetaHealing e constelação",
    "descricao": "Astrologia, ThetaHealing e constelação familiar, online.",
    "construcao": "site em construção · textos ainda em revisão",
    "rotulo": "astrologia e terapias integrativas",
    "frase": "Por onde você quer começar?",
    "nomes": {
      "astrologia": "Astrologia",
      "theta": "ThetaHealing®",
      "constelacao": "Constelação familiar",
      "sobre": "Quem é a Fernanda"
    },
    "linhas": {
      "astrologia": "quero me conhecer e entender o meu momento",
      "theta": "quero soltar crenças que me travam",
      "constelacao": "quero olhar para a minha história de família"
    },
    "agendar": "agendar",
    "voltar": "início",
    "outros": "outros caminhos",
    "dizem": "o que dizem",
    "duvidas": "dúvidas? me chama no WhatsApp",
    "whats": "falar no WhatsApp",
    "pedir": "eu quero",
    "faixa": "Em promoção até o fim de fevereiro: Marte retrógrado, Mapa das Intenções e Mini Leitura Anual",
    "ola": "Olá, Fê! Vim pelo seu site.",
    "comoTitulo": "como funciona",
    "passos": [
      "Você escolhe o atendimento e o horário que cabe na sua rotina.",
      "Depois de marcar, você recebe pelo WhatsApp a chave Pix e as orientações. O pagamento precisa ser enviado em até 24 horas; sem ele, o horário é liberado.",
      "Recebe a confirmação por e-mail, com o que precisa saber.",
      "No dia, a gente se encontra online: Zoom, Google Meet ou WhatsApp, como você preferir."
    ],
    "astrologia": [
      {
        "id": "mapa",
        "nome": "Mapa astral",
        "linha": "um guia de autoconhecimento",
        "texto": "Um retrato do céu no momento do seu nascimento, um verdadeiro guia da sua alma. Durante a consulta, você compreende seus talentos, desafios, motivações e até as lições que a vida te convida a aprender.",
        "itens": [
          "Autoconhecimento profundo: entenda quem você é além dos rótulos.",
          "Clareza para tomar decisões alinhadas com sua essência.",
          "Reconexão com seu propósito e missão de vida.",
          "Melhoria nos relacionamentos: compreenda suas formas de amar e se relacionar.",
          "Direcionamento em momentos de dúvida ou transição."
        ],
        "preco": "R$ 460"
      },
      {
        "id": "transitos",
        "nome": "Trânsitos e Revolução Solar",
        "linha": "o mapa do seu ano",
        "texto": "A energia do momento e o que este ciclo está pedindo de você.",
        "preco": "R$ 460"
      },
      {
        "id": "infantil",
        "nome": "Mapa infantil",
        "linha": "a criança pelo céu do dia em que nasceu",
        "texto": "Para mães e pais compreenderem a essência, os talentos e as necessidades de cada filho. Primeiro eu preparo e te envio o mapa; a conversa vem depois.",
        "preco": "R$ 380"
      },
      {
        "id": "mensal",
        "nome": "Mini leitura mensal",
        "linha": "o seu mês a partir do seu mapa",
        "texto": "Um áudio personalizado, de 8 a 12 minutos, de acordo com o seu mapa, destacando os trânsitos principais, oportunidades, desafios e pontos de atenção.",
        "preco": "R$ 77",
        "pedido": "Olá, Fê! Vim pelo seu site e quero a Mini Leitura Mensal. Minha data, hora e cidade de nascimento:"
      }
    ],
    "destaque": {
      "titulo": "Promoções 2027",
      "linha": "até o final de fevereiro",
      "itens": [
        {
          "id": "intencoes",
          "nome": "Mapa das Intenções · R$ 147",
          "linha": "um mapa com as suas metas para o ano, a partir de uma técnica de energia, e uma sessão de ThetaHealing® para liberar o que te impede de manifestar suas metas"
        },
        {
          "nome": "Mini Leitura Anual · R$ 147",
          "linha": "um áudio geral sobre a energia do ano de 2027 e um áudio personalizado de 8 a 12 minutos com os principais temas e tendências do seu ano, de acordo com o seu mapa astral",
          "pedido": "Olá, Fê! Vim pelo seu site e quero a Mini Leitura Anual. Minha data, hora e cidade de nascimento:"
        },
        {
          "nome": "Combo com os dois · R$ 247",
          "linha": "de R$ 294",
          "pedido": "Olá, Fê! Vim pelo seu site e quero o combo Mini Leitura Anual + Mapa das Intenções. Minha data, hora e cidade de nascimento:"
        },
        {
          "nome": "Marte retrógrado · R$ 47",
          "linha": "Marte fica retrógrado de 10 de janeiro a 1º de abril. Vai mexer com todo mundo, mas não no mesmo lugar.",
          "pedido": "Olá, Fê! Vim pelo seu site e quero o áudio de Marte retrógrado. Minha data, hora e cidade de nascimento:",
          "mais": [
            "Para uma pessoa, pega no trabalho. Para outra, no casamento, no dinheiro ou naquela raiva que ela engole faz tempo.",
            "E no seu mapa, onde ele vai passar? Eu te conto em um áudio só seu, de 7 a 10 minutos, gravado a partir do seu mapa:"
          ],
          "itens": [
            "qual área da sua vida Marte vai movimentar",
            "onde você está gastando energia à toa",
            "como usar melhor essa força até abril"
          ],
          "fim": "Não é previsão pronta. É a minha voz, falando do seu mapa, para você ouvir quantas vezes quiser.",
          "preco": "R$ 47 até 31/01. Depois, R$ 67 até 28/02"
        }
      ]
    },
    "theta": {
      "blocos": [
        {
          "titulo": "O que é",
          "texto": "Uma terapia de cura energética, em onda cerebral theta, que trabalha crenças inconscientes e padrões que se repetem e causam sofrimento."
        },
        {
          "titulo": "Como funciona",
          "texto": "Começa com uma conversa sobre o que incomoda você. Com testes cinesiológicos, buscamos a crença que limita e, em theta, ela dá lugar a uma que impulsiona. Não tem ligação com religião: basta estar disposto a se despedir do que já não serve."
        },
        {
          "titulo": "Para que pode ajudar",
          "texto": "Dinheiro, relacionamentos, autoestima, confiança, propósito, medo, raiva, culpa e mágoas do passado."
        }
      ],
      "outras": "Também trabalho com Cura Prânica e terapia multidimensional.",
      "item": {
        "id": "theta",
        "nome": "Sessão de ThetaHealing®",
        "linha": "reorganizar o que já não cabe em você",
        "texto": "Uma sessão individual, online.",
        "preco": "R$ 297"
      }
    },
    "constelacao": {
      "texto": "Padrões que se repetem, no dinheiro, nas relações, no corpo ou nas emoções, podem ser sinais de que algo no sistema familiar pede inclusão, ordem ou equilíbrio. A constelação devolve a cada um o que é seu, para você viver a sua própria vida.",
      "item": {
        "id": "constelacao",
        "nome": "Sessão de constelação familiar",
        "linha": "olhar a sua história com os olhos do sistema",
        "texto": "Online, individual ou em grupo.",
        "preco": "R$ 297"
      }
    },
    "sobre": [
      "Canceriana de essência acolhedora e com Gêmeos no Meio do Céu, uno a sensibilidade emocional com a comunicação clara e transformadora.",
      "Sou astróloga formada pela Escola Claudia Lisboa, terapeuta, Mind and Body coaching, consteladora familiar, e também trabalho com Cura Prânica e ThetaHealing®.",
      "Acredito que cada jornada, interna ou externa, é uma oportunidade de expansão.",
      "Casada, mãe e apaixonada por viajar. Se você sente o chamado para olhar mais fundo para si, será uma alegria caminhar ao seu lado."
    ],
    "depoimentos": {
      "astrologia": [
        {
          "texto": "Eu ainda fico chocada com a sua precisão! Na leitura você falou: \"Dia 29/11, você vai encontrar pessoas do seu passado que podem te trazer novas oportunidades\". Daí, alguns dias depois, fui convidada por ex-colegas para o almoço de final de ano no dia 29! E agora em janeiro fui chamada para trabalhar com eles novamente!",
          "autora": "cliente da mini leitura"
        },
        {
          "texto": "Sua mini leitura é sempre certeira!!!!",
          "autora": "cliente da mini leitura"
        },
        {
          "texto": "Desde a primeira vez que fiz meu mapa, fiquei encantada com a quantidade de informações sobre mim e sobre o que esperar do ano que estava por vir.",
          "autora": "cliente do mapa astral"
        },
        {
          "texto": "Quando percebi o tamanho da importância da astrologia, fiquei ainda mais encantada ao ver que o mapa dos meus 2 filhos trazia ainda mais detalhes sobre eles, o que me deu clareza para que nossa convivência melhore a cada dia!",
          "autora": "sobre o mapa infantil"
        },
        {
          "texto": "As previsões foram bem de acordo com o que estou vivendo no momento. Estava um pouco perdida e essas informações me ajudam a mudar a forma de estar no mundo e levar 2027.",
          "autora": "cliente da mini leitura do ano"
        },
        {
          "texto": "Como é gratificante chegar em dezembro e ver que eu consegui. Obrigada por ser essa luz na minha vida.",
          "autora": "cliente do Mapa das Intenções"
        }
      ],
      "theta": [
        {
          "texto": "Já fiz com a Fê leitura de mapa astral, ThetaHealing e constelação, e é tudo maravilhoso. A constelação e o ThetaHealing foram as últimas coisas que me deram a sensação de ter destravado a minha vida.",
          "autora": "cliente de ThetaHealing"
        },
        {
          "texto": "Quem tiver a oportunidade de fazer a sessão de ThetaHealing® com a Fernanda, faça! Ela captou todas as nuances a serem trabalhadas em pouquíssimo tempo de conversa e trouxe a limpeza e os downloads necessários para romper com todos os padrões que não me serviam mais no processo evolutivo. Gratidão por toda a leveza do processo e do resultado do atendimento.",
          "autora": "cliente de ThetaHealing"
        },
        {
          "texto": "Como posso agradecer esse momento, foi incrível a sessão de ThetaHealing® com a Fernanda. Super recomendo, pois a energia que fluiu foi fantástica, sensação de leveza e de que foi feita muita limpeza em todos os campos. Muito obrigada por essa ferramenta incrível que você conduziu perfeitamente.",
          "autora": "cliente de ThetaHealing"
        }
      ],
      "constelacao": [
        {
          "texto": "Já fiz com a Fê leitura de mapa astral, ThetaHealing e constelação, e é tudo maravilhoso. A constelação e o ThetaHealing foram as últimas coisas que me deram a sensação de ter destravado a minha vida.",
          "autora": "cliente de constelação"
        },
        {
          "texto": "Conheci a constelação familiar através da Fernanda, em um momento em que eu me sentia travada diante de tantas perguntas profundas sobre mim mesma. A constelação abriu caminhos internos e trouxe visibilidade para crenças e padrões que eu carregava há anos sem perceber. Foi como acender uma luz. Essa vivência me trouxe clareza, força e coragem para agir, tomar decisões e seguir com mais leveza e consciência.",
          "autora": "cliente de constelação"
        }
      ]
    },
    "avisoSaude": "Este atendimento não substitui acompanhamento médico ou psicológico.",
    "faqTitulo": "Dúvidas",
    "faq": [
      {
        "pergunta": "Para quem são as sessões?",
        "resposta": "Para todos aqueles que buscam autoconhecimento."
      },
      {
        "pergunta": "Como marco?",
        "resposta": "Escolha o atendimento e o horário no site. As mini leituras você pede pelo botão \"eu quero\"."
      },
      {
        "pergunta": "Como pago?",
        "resposta": "Depois de marcar, você recebe a chave Pix pelo WhatsApp. O pagamento é em até 24 horas, senão o horário é liberado. Fora do Brasil, PayPal."
      },
      {
        "pergunta": "Quanto tempo dura?",
        "resposta": "Cerca de 1 hora."
      },
      {
        "pergunta": "É online?",
        "resposta": "Sim, por Zoom, Google Meet ou WhatsApp, como você preferir."
      },
      {
        "pergunta": "Em que idiomas você atende?",
        "resposta": "Português e inglês."
      },
      {
        "pergunta": "O que preciso informar para o mapa?",
        "resposta": "Data, hora e local de nascimento (no mapa infantil, os da criança)."
      },
      {
        "pergunta": "A mini leitura precisa de horário?",
        "resposta": "Não, você recebe um áudio. O Mapa das Intenções precisa."
      },
      {
        "pergunta": "Com quanta antecedência marco?",
        "resposta": "Mapas, pelo menos 2 semanas. ThetaHealing e constelação, pelo menos 2 dias."
      },
      {
        "pergunta": "E se eu precisar remarcar?",
        "resposta": "Você pode remarcar até 3 vezes, sempre avisando pelo WhatsApp com pelo menos 48 horas de antecedência. Com menos de 48 horas, a sessão não pode mais ser remarcada."
      },
      {
        "pergunta": "ThetaHealing tem a ver com religião?",
        "resposta": "Não, basta estar aberto a se despedir do que já não serve."
      },
      {
        "pergunta": "A constelação pode ser em grupo?",
        "resposta": "Pode ser individual ou em grupo."
      }
    ]
  },
  "en": {
    "html": "en",
    "titulo": "Fernanda Falcão Minh · astrology, ThetaHealing and family constellation",
    "descricao": "Astrology, ThetaHealing and family constellation, online.",
    "construcao": "site under construction · texts still being reviewed",
    "rotulo": "astrology and integrative therapies",
    "frase": "Where would you like to begin?",
    "nomes": {
      "astrologia": "Astrology",
      "theta": "ThetaHealing®",
      "constelacao": "Family constellation",
      "sobre": "Who is Fernanda"
    },
    "linhas": {
      "astrologia": "I want to know myself and understand this moment",
      "theta": "I want to release the beliefs that hold me back",
      "constelacao": "I want to look at my family story"
    },
    "agendar": "book",
    "voltar": "home",
    "outros": "other paths",
    "dizem": "kind words",
    "duvidas": "questions? message me on WhatsApp",
    "whats": "chat on WhatsApp",
    "pedir": "I want it",
    "faixa": "On offer until the end of February: Mars retrograde, Map of Intentions and Annual Mini Reading",
    "ola": "Hi Fê! I found you through your website.",
    "comoTitulo": "how it works",
    "passos": [
      "Choose the session and the time that fit your routine.",
      "After booking, you receive the payment details and guidance on WhatsApp. Payment must be sent within 24 hours, otherwise the slot is released.",
      "You receive a confirmation by e-mail with what you need to know.",
      "On the day, we meet online: Zoom, Google Meet or WhatsApp, whichever you prefer."
    ],
    "astrologia": [
      {
        "id": "mapa",
        "nome": "Birth chart",
        "linha": "a guide to self-knowledge",
        "texto": "A picture of the sky at the moment you were born, a true guide for your soul. In the session you understand your gifts, challenges, motivations and even the lessons life invites you to learn.",
        "itens": [
          "Deep self-knowledge: understand who you are beyond labels.",
          "Clarity to make decisions aligned with your essence.",
          "Reconnection with your purpose and life mission.",
          "Better relationships: understand how you love and relate.",
          "Guidance in times of doubt or transition."
        ],
        "preco": "US$ 159 via PayPal"
      },
      {
        "id": "transitos",
        "nome": "Transits and Solar Return",
        "linha": "the map of your year",
        "texto": "The energy of the moment and what this cycle is asking of you.",
        "preco": "US$ 159 via PayPal"
      },
      {
        "id": "infantil",
        "nome": "Child’s chart",
        "linha": "your child through the sky of their birth day",
        "texto": "For parents to understand each child’s essence, talents and needs. I prepare and send you the chart first; we talk about it afterwards.",
        "preco": "US$ 159 via PayPal"
      },
      {
        "id": "mensal",
        "nome": "Monthly mini reading",
        "linha": "your month, read from your chart",
        "texto": "A personal audio, 8 to 12 minutes, based on your chart, highlighting the main transits, opportunities, challenges and points of attention.",
        "preco": "US$ 33 a month or US$ 82 for 3 months, via PayPal",
        "pedido": "Hi Fê! I found you through your website and I would like the Monthly Mini Reading. My date, time and city of birth:"
      }
    ],
    "destaque": {
      "titulo": "2027 offers",
      "linha": "until the end of February",
      "itens": [
        {
          "id": "intencoes",
          "nome": "Map of Intentions · US$ 37",
          "linha": "a map of your goals for the year, based on an energy technique, and a ThetaHealing® session to release what keeps you from manifesting them"
        },
        {
          "nome": "Annual Mini Reading · US$ 37",
          "linha": "a general audio about the energy of 2027 and a personal 8 to 12 minute audio with the main themes and trends of your year, based on your birth chart",
          "pedido": "Hi Fê! I found you through your website and I would like the Annual Mini Reading. My date, time and city of birth:"
        },
        {
          "nome": "Both together · US$ 67",
          "linha": "Annual Mini Reading and Map of Intentions",
          "pedido": "Hi Fê! I found you through your website and I would like the Annual Mini Reading + Map of Intentions combo. My date, time and city of birth:"
        },
        {
          "nome": "Mars retrograde · US$ 22",
          "linha": "Mars is retrograde from January 10 to April 1. It will stir everyone, but not in the same place.",
          "pedido": "Hi Fê! I found you through your website and I would like the Mars retrograde audio. My date, time and city of birth:",
          "mais": [
            "For one person it hits work. For another, marriage, money or that anger they have been swallowing for a long time.",
            "And in your chart, where will it pass? I will tell you in an audio just for you, 7 to 10 minutes, recorded from your chart:"
          ],
          "itens": [
            "which area of your life Mars will move",
            "where you are spending energy for nothing",
            "how to use that force better until April"
          ],
          "fim": "It is not a ready-made forecast. It is my voice, talking about your chart, for you to listen as many times as you like.",
          "preco": "US$ 22 via PayPal"
        }
      ]
    },
    "theta": {
      "blocos": [
        {
          "titulo": "What it is",
          "texto": "An energy healing therapy, in the theta brain wave, that works on unconscious beliefs and repeating patterns that cause suffering."
        },
        {
          "titulo": "How it works",
          "texto": "It starts with a conversation about what is bothering you. Through muscle testing we look for the limiting belief and, in theta, it gives way to one that moves you forward. It is not tied to any religion: you only need to be willing to let go of what no longer serves you."
        },
        {
          "titulo": "What it may help with",
          "texto": "Money, relationships, self-esteem, confidence, purpose, fear, anger, guilt and past hurts."
        }
      ],
      "outras": "I also work with Pranic Healing and multidimensional therapy.",
      "item": {
        "id": "theta",
        "nome": "ThetaHealing® session",
        "linha": "rearranging what no longer fits you",
        "texto": "A one-to-one session, online.",
        "preco": "US$ 120 via PayPal"
      }
    },
    "constelacao": {
      "texto": "Patterns that repeat, with money, relationships, the body or emotions, may be signs that something in the family system is asking for inclusion, order or balance. The constellation gives each person back what is theirs, so you can live your own life.",
      "item": {
        "id": "constelacao",
        "nome": "Family constellation session",
        "linha": "seeing your story through the eyes of the system",
        "texto": "Online, one-to-one or in a group.",
        "preco": "US$ 120 via PayPal"
      }
    },
    "sobre": [
      "A Cancerian with a welcoming essence and Gemini at the Midheaven, I bring together emotional sensitivity and clear, transforming communication.",
      "I am an astrologer trained at Escola Claudia Lisboa, a therapist, Mind and Body coach and family constellation facilitator, and I also work with Pranic Healing and ThetaHealing®.",
      "I believe every journey, inner or outer, is a chance to expand.",
      "Married, a mother and in love with travelling. If you feel called to look deeper into yourself, it will be a joy to walk beside you."
    ],
    "depoimentos": {
      "astrologia": [
        {
          "texto": "I am still amazed at how precise you are! In the reading you said: \"On November 29 you will meet people from your past who may bring you new opportunities\". A few days later, former colleagues invited me to the end-of-year lunch on the 29th! And now, in January, I have been invited to work with them again!",
          "autora": "mini reading client"
        },
        {
          "texto": "Your mini reading is always spot on!!!!",
          "autora": "mini reading client"
        },
        {
          "texto": "I received so much confirmation and validation surrounding who I am, my purpose, and my path. I cannot recommend her enough.",
          "autora": "natal chart and annual reading client"
        },
        {
          "texto": "When I realised how much astrology matters, I was even more delighted to see that my two children’s charts brought even more detail about them, which gave me the clarity for our life together to get better every day!",
          "autora": "on the child’s chart"
        },
        {
          "texto": "The forecasts matched what I am living right now. I was a bit lost, and this information is helping me change the way I show up in the world and go into 2027.",
          "autora": "annual mini reading client"
        },
        {
          "texto": "How rewarding it is to reach December and see that I made it. Thank you for being this light in my life.",
          "autora": "Map of Intentions client"
        }
      ],
      "theta": [
        {
          "texto": "I have had a birth chart reading, ThetaHealing and a constellation with Fê, and it is all wonderful. The constellation and ThetaHealing were the latest things that made me feel my life had been unlocked.",
          "autora": "ThetaHealing client"
        },
        {
          "texto": "If you have the chance to do a ThetaHealing® session with Fernanda, do it! She picked up everything that needed work after a very short conversation and brought the clearing and the downloads I needed to break all the patterns that no longer served me on my path. Grateful for how light the process and its result were.",
          "autora": "ThetaHealing client"
        },
        {
          "texto": "How can I thank you for this moment, the ThetaHealing® session with Fernanda was amazing. I highly recommend it: the energy that flowed was fantastic, a feeling of lightness and of deep cleansing on every level. Thank you so much for this incredible tool, which you guided perfectly.",
          "autora": "ThetaHealing client"
        }
      ],
      "constelacao": [
        {
          "texto": "I have had a birth chart reading, ThetaHealing and a constellation with Fê, and it is all wonderful. The constellation and ThetaHealing were the latest things that made me feel my life had been unlocked.",
          "autora": "constellation client"
        },
        {
          "texto": "I came to family constellation through Fernanda, at a time when I felt stuck in front of so many deep questions about myself. The constellation opened inner paths and made visible beliefs and patterns I had carried for years without noticing. It was like switching on a light. The experience gave me clarity, strength and courage to act, make decisions and move on with more lightness and awareness.",
          "autora": "constellation client"
        }
      ]
    },
    "avisoSaude": "This session does not replace medical or psychological care.",
    "faqTitulo": "Questions",
    "faq": [
      {
        "pergunta": "Who are the sessions for?",
        "resposta": "For everyone looking for self-knowledge."
      },
      {
        "pergunta": "How do I book?",
        "resposta": "Choose the session and the time on the site. Mini readings are ordered with the \"I want it\" button."
      },
      {
        "pergunta": "How do I pay?",
        "resposta": "After booking, you receive the payment details on WhatsApp. Payment is due within 24 hours, otherwise the slot is released. Outside Brazil, via PayPal."
      },
      {
        "pergunta": "How long does it take?",
        "resposta": "About 1 hour."
      },
      {
        "pergunta": "Is it online?",
        "resposta": "Yes, by Zoom, Google Meet or WhatsApp, whichever you prefer."
      },
      {
        "pergunta": "Which languages do you work in?",
        "resposta": "Portuguese and English."
      },
      {
        "pergunta": "What do I need to send for a chart?",
        "resposta": "Date, time and place of birth (for the child’s chart, the child’s)."
      },
      {
        "pergunta": "Does the mini reading need an appointment?",
        "resposta": "No, you receive an audio. The Map of Intentions does."
      },
      {
        "pergunta": "How far in advance should I book?",
        "resposta": "Charts, at least 2 weeks. ThetaHealing and constellation, at least 2 days."
      },
      {
        "pergunta": "What if I need to reschedule?",
        "resposta": "You can reschedule up to 3 times, always letting me know on WhatsApp at least 48 hours ahead. With less than 48 hours’ notice, the session can no longer be moved."
      },
      {
        "pergunta": "Is ThetaHealing related to religion?",
        "resposta": "No, you only need to be open to letting go of what no longer serves you."
      },
      {
        "pergunta": "Can the constellation be done in a group?",
        "resposta": "It can be one-to-one or in a group."
      }
    ]
  },
  "es": {
    "html": "es",
    "titulo": "Fernanda Falcão Minh · astrología, ThetaHealing y constelaciones familiares",
    "descricao": "Astrología, ThetaHealing y constelaciones familiares, en línea.",
    "construcao": "sitio en construcción · textos en revisión",
    "rotulo": "astrología y terapias integrativas",
    "frase": "¿Por dónde quieres empezar?",
    "nomes": {
      "astrologia": "Astrología",
      "theta": "ThetaHealing®",
      "constelacao": "Constelaciones familiares",
      "sobre": "Quién es Fernanda"
    },
    "linhas": {
      "astrologia": "quiero conocerme y entender mi momento",
      "theta": "quiero soltar creencias que me frenan",
      "constelacao": "quiero mirar la historia de mi familia"
    },
    "agendar": "reservar",
    "voltar": "inicio",
    "outros": "otros caminos",
    "dizem": "lo que dicen",
    "duvidas": "¿dudas? escríbeme por WhatsApp",
    "whats": "hablar por WhatsApp",
    "pedir": "lo quiero",
    "faixa": "En promoción hasta fines de febrero: Marte retrógrado, Mapa de las Intenciones y Mini Lectura Anual",
    "ola": "¡Hola, Fê! Vengo de tu sitio.",
    "comoTitulo": "cómo funciona",
    "passos": [
      "Eliges la sesión y el horario que encaje en tu rutina.",
      "Después de reservar, recibes por WhatsApp los datos de pago y las indicaciones. El pago debe enviarse en un plazo de 24 horas; sin él, el horario queda libre.",
      "Recibes la confirmación por correo, con lo que necesitas saber.",
      "El día de la sesión nos vemos en línea: Zoom, Google Meet o WhatsApp, como prefieras."
    ],
    "astrologia": [
      {
        "id": "mapa",
        "nome": "Carta astral",
        "linha": "una guía de autoconocimiento",
        "texto": "Un retrato del cielo en el momento de tu nacimiento, una verdadera guía de tu alma. En la consulta comprendes tus talentos, desafíos, motivaciones e incluso las lecciones que la vida te invita a aprender.",
        "itens": [
          "Autoconocimiento profundo: entiende quién eres más allá de las etiquetas.",
          "Claridad para tomar decisiones alineadas con tu esencia.",
          "Reconexión con tu propósito y misión de vida.",
          "Mejores relaciones: comprende tu forma de amar y relacionarte.",
          "Orientación en momentos de duda o transición."
        ],
        "preco": "US$ 159 por PayPal"
      },
      {
        "id": "transitos",
        "nome": "Tránsitos y Revolución Solar",
        "linha": "el mapa de tu año",
        "texto": "La energía del momento y lo que este ciclo te está pidiendo.",
        "preco": "US$ 159 por PayPal"
      },
      {
        "id": "infantil",
        "nome": "Carta infantil",
        "linha": "tu hijo a través del cielo del día en que nació",
        "texto": "Para que madres y padres comprendan la esencia, los talentos y las necesidades de cada hijo. Primero preparo y te envío la carta; después conversamos sobre ella.",
        "preco": "US$ 159 por PayPal"
      },
      {
        "id": "mensal",
        "nome": "Mini lectura mensual",
        "linha": "tu mes a partir de tu carta",
        "texto": "Un audio personalizado, de 8 a 12 minutos, de acuerdo con tu carta, que destaca los tránsitos principales, oportunidades, desafíos y puntos de atención.",
        "preco": "US$ 33 al mes o US$ 82 por 3 meses, por PayPal",
        "pedido": "¡Hola, Fê! Vengo de tu sitio y quiero la Mini Lectura Mensual. Mi fecha, hora y ciudad de nacimiento:"
      }
    ],
    "destaque": {
      "titulo": "Promociones 2027",
      "linha": "hasta finales de febrero",
      "itens": [
        {
          "id": "intencoes",
          "nome": "Mapa de las Intenciones · US$ 37",
          "linha": "un mapa con tus metas para el año, a partir de una técnica de energía, y una sesión de ThetaHealing® para liberar lo que te impide manifestarlas"
        },
        {
          "nome": "Mini Lectura Anual · US$ 37",
          "linha": "un audio general sobre la energía de 2027 y un audio personalizado de 8 a 12 minutos con los principales temas y tendencias de tu año, según tu carta astral",
          "pedido": "¡Hola, Fê! Vengo de tu sitio y quiero la Mini Lectura Anual. Mi fecha, hora y ciudad de nacimiento:"
        },
        {
          "nome": "Los dos juntos · US$ 67",
          "linha": "Mini Lectura Anual y Mapa de las Intenciones",
          "pedido": "¡Hola, Fê! Vengo de tu sitio y quiero el combo Mini Lectura Anual + Mapa de las Intenciones. Mi fecha, hora y ciudad de nacimiento:"
        },
        {
          "nome": "Marte retrógrado · US$ 22",
          "linha": "Marte está retrógrado del 10 de enero al 1 de abril. Va a mover a todo el mundo, pero no en el mismo lugar.",
          "pedido": "¡Hola, Fê! Vengo de tu sitio y quiero el audio de Marte retrógrado. Mi fecha, hora y ciudad de nacimiento:",
          "mais": [
            "A una persona le toca el trabajo. A otra, el matrimonio, el dinero o esa rabia que se traga desde hace tiempo.",
            "Y en tu carta, ¿por dónde va a pasar? Te lo cuento en un audio solo para ti, de 7 a 10 minutos, grabado a partir de tu carta:"
          ],
          "itens": [
            "qué área de tu vida va a mover Marte",
            "dónde estás gastando energía en vano",
            "cómo usar mejor esa fuerza hasta abril"
          ],
          "fim": "No es una predicción hecha. Es mi voz, hablando de tu carta, para que la escuches cuantas veces quieras.",
          "preco": "US$ 22 por PayPal"
        }
      ]
    },
    "theta": {
      "blocos": [
        {
          "titulo": "Qué es",
          "texto": "Una terapia de sanación energética, en onda cerebral theta, que trabaja creencias inconscientes y patrones que se repiten y causan sufrimiento."
        },
        {
          "titulo": "Cómo funciona",
          "texto": "Empieza con una conversación sobre lo que te incomoda. Con pruebas kinesiológicas buscamos la creencia que limita y, en theta, da lugar a una que impulsa. No tiene relación con ninguna religión: basta estar dispuesto a despedirse de lo que ya no sirve."
        },
        {
          "titulo": "En qué puede ayudar",
          "texto": "Dinero, relaciones, autoestima, confianza, propósito, miedo, rabia, culpa y heridas del pasado."
        }
      ],
      "outras": "También trabajo con Sanación Pránica y terapia multidimensional.",
      "item": {
        "id": "theta",
        "nome": "Sesión de ThetaHealing®",
        "linha": "reorganizar lo que ya no cabe en ti",
        "texto": "Una sesión individual, en línea.",
        "preco": "US$ 120 por PayPal"
      }
    },
    "constelacao": {
      "texto": "Los patrones que se repiten, en el dinero, las relaciones, el cuerpo o las emociones, pueden ser señales de que algo en el sistema familiar pide inclusión, orden o equilibrio. La constelación devuelve a cada uno lo que es suyo, para que vivas tu propia vida.",
      "item": {
        "id": "constelacao",
        "nome": "Sesión de constelaciones familiares",
        "linha": "mirar tu historia con los ojos del sistema",
        "texto": "En línea, individual o en grupo.",
        "preco": "US$ 120 por PayPal"
      }
    },
    "sobre": [
      "Canceriana de esencia acogedora y con Géminis en el Medio Cielo, uno la sensibilidad emocional con una comunicación clara y transformadora.",
      "Soy astróloga formada en la Escola Claudia Lisboa, terapeuta, coach Mind and Body y consteladora familiar, y también trabajo con Sanación Pránica y ThetaHealing®.",
      "Creo que cada viaje, interior o exterior, es una oportunidad de expansión.",
      "Casada, madre y apasionada por viajar. Si sientes el llamado a mirarte más a fondo, será una alegría acompañarte."
    ],
    "depoimentos": {
      "astrologia": [
        {
          "texto": "¡Todavía me sorprende tu precisión! En la lectura dijiste: \"El 29/11 vas a encontrar personas de tu pasado que pueden traerte nuevas oportunidades\". Unos días después, antiguos colegas me invitaron al almuerzo de fin de año el día 29. ¡Y ahora, en enero, me llamaron para trabajar con ellos otra vez!",
          "autora": "cliente de la mini lectura"
        },
        {
          "texto": "¡Tu mini lectura siempre acierta!!!!",
          "autora": "cliente de la mini lectura"
        },
        {
          "texto": "Las previsiones coincidieron con lo que estoy viviendo ahora. Estaba un poco perdida y esta información me ayuda a cambiar mi forma de estar en el mundo y encarar 2027.",
          "autora": "cliente de la mini lectura del año"
        },
        {
          "texto": "Cuando me di cuenta de la importancia de la astrología, me encantó todavía más ver que las cartas de mis 2 hijos traían aún más detalles sobre ellos, lo que me dio claridad para que nuestra convivencia mejore cada día.",
          "autora": "sobre la carta infantil"
        },
        {
          "texto": "Qué gratificante es llegar a diciembre y ver que lo logré. Gracias por ser esta luz en mi vida.",
          "autora": "cliente del Mapa de las Intenciones"
        }
      ],
      "theta": [
        {
          "texto": "Hice con Fê lectura de carta astral, ThetaHealing y constelación, y todo es maravilloso. La constelación y el ThetaHealing fueron lo último que me dio la sensación de haber destrabado mi vida.",
          "autora": "cliente de ThetaHealing"
        },
        {
          "texto": "Si tienes la oportunidad de hacer una sesión de ThetaHealing® con Fernanda, ¡hazla! Captó todos los matices que había que trabajar en muy poco tiempo de conversación y trajo la limpieza y los downloads necesarios para romper con todos los patrones que ya no me servían en mi camino. Gratitud por la ligereza del proceso y del resultado.",
          "autora": "cliente de ThetaHealing"
        },
        {
          "texto": "¿Cómo agradecer este momento? La sesión de ThetaHealing® con Fernanda fue increíble. La recomiendo muchísimo: la energía que fluyó fue fantástica, sensación de ligereza y de mucha limpieza en todos los campos. Muchas gracias por esta herramienta increíble que condujiste perfectamente.",
          "autora": "cliente de ThetaHealing"
        }
      ],
      "constelacao": [
        {
          "texto": "Hice con Fê lectura de carta astral, ThetaHealing y constelación, y todo es maravilloso. La constelación y el ThetaHealing fueron lo último que me dio la sensación de haber destrabado mi vida.",
          "autora": "cliente de constelaciones"
        },
        {
          "texto": "Conocí las constelaciones familiares a través de Fernanda, en un momento en que me sentía trabada ante tantas preguntas profundas sobre mí misma. La constelación abrió caminos internos y dio visibilidad a creencias y patrones que cargaba desde hacía años sin darme cuenta. Fue como encender una luz. La experiencia me dio claridad, fuerza y valor para actuar, tomar decisiones y seguir con más ligereza y conciencia.",
          "autora": "cliente de constelaciones"
        }
      ]
    },
    "avisoSaude": "Esta sesión no sustituye el acompañamiento médico o psicológico.",
    "faqTitulo": "Dudas",
    "faq": [
      {
        "pergunta": "¿Para quién son las sesiones?",
        "resposta": "Para todas las personas que buscan autoconocimiento."
      },
      {
        "pergunta": "¿Cómo reservo?",
        "resposta": "Elige la sesión y el horario en el sitio. Las mini lecturas se piden con el botón \"lo quiero\"."
      },
      {
        "pergunta": "¿Cómo pago?",
        "resposta": "Después de reservar, recibes por WhatsApp los datos de pago. El pago debe hacerse en un plazo de 24 horas; sin él, el horario queda libre. Fuera de Brasil, PayPal."
      },
      {
        "pergunta": "¿Cuánto dura?",
        "resposta": "Alrededor de 1 hora."
      },
      {
        "pergunta": "¿Es en línea?",
        "resposta": "Sí, por Zoom, Google Meet o WhatsApp, como prefieras."
      },
      {
        "pergunta": "¿En qué idiomas atiendes?",
        "resposta": "Las sesiones son en portugués o inglés."
      },
      {
        "pergunta": "¿Qué necesito enviar para la carta?",
        "resposta": "Fecha, hora y lugar de nacimiento (en la carta infantil, los del niño o la niña)."
      },
      {
        "pergunta": "¿La mini lectura necesita horario?",
        "resposta": "No, recibes un audio. El Mapa de las Intenciones sí."
      },
      {
        "pergunta": "¿Con cuánta antelación reservo?",
        "resposta": "Cartas, al menos 2 semanas. ThetaHealing y constelaciones, al menos 2 días."
      },
      {
        "pergunta": "¿Y si necesito cambiar la fecha?",
        "resposta": "Puedes cambiarla hasta 3 veces, siempre avisando por WhatsApp con al menos 48 horas de antelación. Con menos de 48 horas, ya no es posible cambiarla."
      },
      {
        "pergunta": "¿ThetaHealing tiene que ver con religión?",
        "resposta": "No, basta estar abierto a despedirse de lo que ya no sirve."
      },
      {
        "pergunta": "¿La constelación puede ser en grupo?",
        "resposta": "Puede ser individual o en grupo."
      }
    ]
  }
};

// Guias pré-sessão (só por link direto) e textos da página de links.
export const prefixoGuia: Record<Lingua, string> = { pt: '/guia/', en: '/en/guide/', es: '/es/guia/' };
export const rotaLinks: Record<Lingua, string> = { pt: '/links/', en: '/en/links/', es: '/es/links/' };
interface Guias { prep: string; links: string; site: string; ambiente: string; comum: string[]; ab: string; g: Record<string, [string, string[]]>; }
export const guias: Record<Lingua, Guias> = {
  "pt": {
    "prep": "guia pré-sessão",
    "links": "links",
    "site": "conhecer o site",
    "ambiente": "Como chegar",
    "comum": [
      "Escolha um lugar silencioso, onde você não seja interrompida.",
      "Teste a internet, o som e a câmera alguns minutos antes.",
      "Tenha água e papel e caneta por perto.",
      "Se precisar remarcar, avise com antecedência."
    ],
    "ab": "Seu horário está reservado. Este guia é para você aproveitar o encontro por inteiro.",
    "g": {
      "mapa-astral": [
        "Mapa astral",
        [
          "Envie antes a sua data, hora e cidade de nascimento.",
          "Se puder, confira a hora na certidão de nascimento.",
          "Anote as perguntas e os temas que você quer olhar."
        ]
      ],
      "revolucao-solar": [
        "Trânsitos e Revolução Solar",
        [
          "Envie antes a sua data, hora e cidade de nascimento.",
          "Diga em que cidade você pretende passar o próximo aniversário.",
          "Pense no que mudou no último ano e no que você quer para o próximo."
        ]
      ],
      "mapa-infantil": [
        "Mapa infantil",
        [
          "Envie antes a data, a hora e a cidade de nascimento da criança.",
          "Anote o que você mais quer compreender sobre ela.",
          "Se possível, faça o encontro sem a criança por perto."
        ]
      ],
      "thetahealing": [
        "ThetaHealing®",
        [
          "Pense em uma questão que você quer trabalhar.",
          "Não precisa estudar nem ter religião: só abertura.",
          "Depois da sessão, reserve alguns minutos de calma."
        ]
      ],
      "constelacao": [
        "Constelação familiar",
        [
          "Defina em uma frase o que você quer olhar.",
          "Reúna o que souber da história da família: perdas, separações, quem ficou de fora.",
          "Não precisa descobrir tudo: o que você já sabe basta.",
          "Depois, evite contar a constelação para muita gente nos primeiros dias."
        ]
      ],
      "mini-leitura": [
        "Mini leitura",
        [
          "Envie a sua data, hora e cidade de nascimento.",
          "Diga se há um tema que você quer ouvir primeiro.",
          "Ouça com calma, de preferência anotando as datas."
        ]
      ]
    }
  },
  "en": {
    "prep": "pre-session guide",
    "links": "links",
    "site": "visit the website",
    "ambiente": "How to arrive",
    "comum": [
      "Choose a quiet place where you will not be interrupted.",
      "Check your internet, sound and camera a few minutes before.",
      "Keep water, paper and a pen nearby.",
      "If you need to reschedule, let me know in advance."
    ],
    "ab": "Your time is booked. This guide helps you make the most of our meeting.",
    "g": {
      "mapa-astral": [
        "Birth chart",
        [
          "Send your date, time and city of birth beforehand.",
          "If you can, check the time on your birth certificate.",
          "Write down the questions and themes you want to look at."
        ]
      ],
      "revolucao-solar": [
        "Transits and Solar Return",
        [
          "Send your date, time and city of birth beforehand.",
          "Tell me the city where you plan to spend your next birthday.",
          "Think about what changed last year and what you want for the next."
        ]
      ],
      "mapa-infantil": [
        "Child’s chart",
        [
          "Send the child’s date, time and city of birth beforehand.",
          "Write down what you most want to understand about them.",
          "If possible, have the meeting without the child around."
        ]
      ],
      "thetahealing": [
        "ThetaHealing®",
        [
          "Think of one issue you want to work on.",
          "No study or religion needed: just openness.",
          "Keep a few quiet minutes after the session."
        ]
      ],
      "constelacao": [
        "Family constellation",
        [
          "Put in one sentence what you want to look at.",
          "Gather what you know of your family story: losses, separations, who was left out.",
          "You do not need to find out everything: what you already know is enough.",
          "Afterwards, avoid telling many people about it in the first days."
        ]
      ],
      "mini-leitura": [
        "Mini reading",
        [
          "Send your date, time and city of birth.",
          "Tell me if there is a theme you want to hear first.",
          "Listen calmly, ideally noting down the dates."
        ]
      ]
    }
  },
  "es": {
    "prep": "guía previa a la sesión",
    "links": "enlaces",
    "site": "visitar el sitio",
    "ambiente": "Cómo llegar",
    "comum": [
      "Elige un lugar tranquilo, donde nadie te interrumpa.",
      "Prueba internet, sonido y cámara unos minutos antes.",
      "Ten agua, papel y bolígrafo cerca.",
      "Si necesitas cambiar la hora, avisa con antelación."
    ],
    "ab": "Tu horario está reservado. Esta guía es para que aproveches el encuentro por completo.",
    "g": {
      "mapa-astral": [
        "Carta astral",
        [
          "Envía antes tu fecha, hora y ciudad de nacimiento.",
          "Si puedes, confirma la hora en tu partida de nacimiento.",
          "Anota las preguntas y los temas que quieres mirar."
        ]
      ],
      "revolucao-solar": [
        "Tránsitos y Revolución Solar",
        [
          "Envía antes tu fecha, hora y ciudad de nacimiento.",
          "Dime en qué ciudad piensas pasar tu próximo cumpleaños.",
          "Piensa en lo que cambió el último año y en lo que quieres para el próximo."
        ]
      ],
      "mapa-infantil": [
        "Carta infantil",
        [
          "Envía antes la fecha, hora y ciudad de nacimiento del niño o la niña.",
          "Anota lo que más quieres comprender.",
          "Si es posible, haz el encuentro sin el niño cerca."
        ]
      ],
      "thetahealing": [
        "ThetaHealing®",
        [
          "Piensa en un tema que quieras trabajar.",
          "No hace falta estudiar ni tener religión: solo apertura.",
          "Reserva unos minutos de calma después de la sesión."
        ]
      ],
      "constelacao": [
        "Constelaciones familiares",
        [
          "Define en una frase lo que quieres mirar.",
          "Reúne lo que sepas de la historia familiar: pérdidas, separaciones, quién quedó fuera.",
          "No necesitas averiguarlo todo: con lo que ya sabes basta.",
          "Después, evita contarlo a muchas personas los primeros días."
        ]
      ],
      "mini-leitura": [
        "Mini lectura",
        [
          "Envía tu fecha, hora y ciudad de nacimiento.",
          "Dime si hay un tema que quieras escuchar primero.",
          "Escúchala con calma, anotando las fechas."
        ]
      ]
    }
  }
} as unknown as Record<Lingua, Guias>;
