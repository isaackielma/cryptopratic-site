export type Lang = "pt" | "en" | "es";

const pt = {
  seo: {
    title: "CryptoPratic | Cartão internacional, remessas baratas e cripto em um app",
    desc: "Cartão internacional lastreado em cripto, envios para o exterior com taxas baixas e compra e venda de cripto em poucos toques. Para você e para a sua empresa.",
  },
  nav: { card: "Cartão", send: "Remessas", ramp: "Cripto", who: "Para quem", how: "Como funciona", download: "Baixar o app" },
  hero: {
    eyebrow: "Cartão · Remessas · Cripto",
    h1a: "Seu dinheiro,",
    h1b: "sem fronteiras.",
    lead: "Um app para você e para a sua empresa: cartão internacional lastreado em cripto, envios para o exterior por uma fração do custo e entrada e saída da cripto em poucos toques.",
    soon: "Em breve",
    talk: "Fale com a gente",
  },
  problem: {
    eyebrow: "O problema",
    h2: "Mandar dinheiro pelo mundo ainda é caro, lento e complicado.",
    items: [
      { t: "Taxas escondidas", d: "Câmbio salgado, tarifa de envio, tarifa de recebimento. Você só descobre o custo real depois." },
      { t: "Dias de espera", d: "Uma transferência internacional ainda pode levar dias, passando por vários bancos no caminho." },
      { t: "Cripto parece difícil", d: "Corretoras, carteiras, redes, endereços. Para a maioria das pessoas, é complicado demais." },
    ],
  },
  pillars: {
    eyebrow: "Um app, três superpoderes",
    h2: "Tudo o que o seu dinheiro precisa para cruzar o mundo.",
    card: {
      n: "01",
      k: "Cartão internacional",
      h: "Um cartão que fala a língua do mundo inteiro.",
      d: "Cartão internacional lastreado em cripto, aceito onde houver Visa ou Mastercard. Pague viagens, assinaturas e compras no exterior direto do seu saldo.",
      li: ["Compras no mundo todo", "Saldo em cripto convertido na hora", "Cartão virtual na hora, físico em breve"],
    },
    send: {
      n: "02",
      k: "Remessas internacionais",
      h: "Envie e receba do exterior por uma fração do custo.",
      d: "Pague fornecedores, receba de clientes lá fora ou mande dinheiro para a família, em minutos, com taxas baixas e mostradas antes de você confirmar.",
      li: ["Em minutos, não em dias", "Taxa clara antes de enviar", "Para pessoas e empresas"],
      bank: "Banco tradicional",
      bankV: "dias · tarifas altas",
      us: "CryptoPratic",
      usV: "minutos · taxa baixa",
    },
    ramp: {
      n: "03",
      k: "Compra e venda de cripto",
      h: "Entre e saia da cripto em segundos.",
      d: "Transforme reais em cripto e cripto em reais sem complicação. Sem corretora, sem endereços confusos: tudo dentro do app.",
      li: ["Compre a partir de pouco", "Venda e receba na sua conta", "Stablecoins e principais criptos"],
      from: "Você envia",
      to: "Você recebe",
      note: "Valores ilustrativos",
    },
  },
  who: {
    eyebrow: "Para quem é",
    h2: "Qual destes é você?",
    lead: "Escolha o seu perfil e veja o que a CryptoPratic faz por você.",
    youare: "Você é…",
    forYou: "Para você",
    talk: "Quero saber mais",
    profiles: [
      { id: "travel", label: "Viajante", h: "Viaje sem pagar caro no cartão.", d: "Use o cartão internacional em qualquer país e veja o custo antes de pagar.", li: ["Compras no exterior sem surpresa", "Saldo em cripto convertido na hora", "Controle tudo pelo app"] },
      { id: "freelancer", label: "Recebo do exterior", h: "Receba de clientes lá fora em minutos.", d: "Freelancers, criadores e profissionais remotos recebem do mundo todo sem perder dinheiro no caminho.", li: ["Receba em minutos", "Taxa clara", "Saque para a sua conta quando quiser"] },
      { id: "business", label: "Empresa", h: "Pague e receba do mundo inteiro.", d: "Importadores, exportadores e empresas com fornecedores ou time lá fora pagam e recebem com custo baixo.", li: ["Pagamentos internacionais rápidos", "Menos custo de câmbio", "Cartões para a equipe"] },
      { id: "crypto", label: "Já tenho cripto", h: "Use a sua cripto no dia a dia.", d: "Gaste com o cartão, envie para qualquer lugar ou converta para reais quando precisar.", li: ["Gaste com o cartão", "Converta em segundos", "Envie para o mundo todo"] },
    ],
  },
  how: {
    eyebrow: "Como funciona",
    h2: "Três passos. Pronto.",
    steps: [
      { t: "Baixe o app", d: "Disponível em breve na App Store e no Google Play." },
      { t: "Verifique sua identidade", d: "Um cadastro rápido, com foto do documento e selfie." },
      { t: "Use pelo mundo", d: "Cartão, remessas e cripto, tudo em um só lugar." },
    ],
    screens: ["Bem-vindo", "Verificação", "Saldo"],
  },
  trust: {
    eyebrow: "Confiança",
    h2: "Simples por fora. Sério por dentro.",
    items: [
      { t: "Verificação de identidade", d: "Cada conta passa por verificação (KYC) antes de movimentar dinheiro." },
      { t: "Taxas claras", d: "Você vê o custo de cada operação antes de confirmar." },
      { t: "Gente de verdade", d: "Suporte humano pelo WhatsApp e por e-mail." },
    ],
  },
  partners: { eyebrow: "Parceiros", h2: "Construindo junto com quem entende.", soon: "Novos parceiros em breve" },
  finale: { h2: "O mundo inteiro no seu bolso.", lead: "O app da CryptoPratic chega em breve. Fale com a gente e seja um dos primeiros." },
  wa: "Olá, CryptoPratic! Quero saber mais sobre o app.",
  waProfile: "Olá, CryptoPratic! Sou {p} e quero saber mais sobre o app.",
  foot: { rights: "Todos os direitos reservados.", contact: "Contato" },
};

type Copy = typeof pt;

const en: Copy = {
  seo: {
    title: "CryptoPratic | International card, low-cost transfers and crypto in one app",
    desc: "An international card backed by crypto, cross-border transfers at low fees, and buying and selling crypto in a few taps. For you and for your business.",
  },
  nav: { card: "Card", send: "Transfers", ramp: "Crypto", who: "Who it's for", how: "How it works", download: "Get the app" },
  hero: {
    eyebrow: "Card · Transfers · Crypto",
    h1a: "Your money,",
    h1b: "without borders.",
    lead: "One app for you and your business: an international card backed by crypto, cross-border transfers at a fraction of the cost, and moving in and out of crypto in a few taps.",
    soon: "Coming soon",
    talk: "Talk to us",
  },
  problem: {
    eyebrow: "The problem",
    h2: "Moving money around the world is still expensive, slow and complicated.",
    items: [
      { t: "Hidden fees", d: "A steep exchange rate, a sending fee, a receiving fee. You only find out the real cost afterwards." },
      { t: "Days of waiting", d: "An international transfer can still take days, passing through several banks on the way." },
      { t: "Crypto feels hard", d: "Exchanges, wallets, networks, addresses. For most people, it's just too complicated." },
    ],
  },
  pillars: {
    eyebrow: "One app, three superpowers",
    h2: "Everything your money needs to cross the world.",
    card: {
      n: "01",
      k: "International card",
      h: "A card that speaks the whole world's language.",
      d: "An international card backed by crypto, accepted wherever Visa or Mastercard is. Pay for travel, subscriptions and purchases abroad straight from your balance.",
      li: ["Shop anywhere in the world", "Crypto balance converted on the spot", "Virtual card instantly, physical card soon"],
    },
    send: {
      n: "02",
      k: "International transfers",
      h: "Send and receive from abroad for a fraction of the cost.",
      d: "Pay suppliers, get paid by clients abroad or send money to family, in minutes, with low fees shown before you confirm.",
      li: ["Minutes, not days", "Clear fee before you send", "For people and businesses"],
      bank: "Traditional bank",
      bankV: "days · high fees",
      us: "CryptoPratic",
      usV: "minutes · low fee",
    },
    ramp: {
      n: "03",
      k: "Buy and sell crypto",
      h: "Get in and out of crypto in seconds.",
      d: "Turn local money into crypto and crypto back into local money, hassle-free. No exchange, no confusing addresses: it all happens in the app.",
      li: ["Start with a small amount", "Sell and get paid to your account", "Stablecoins and major cryptos"],
      from: "You send",
      to: "You get",
      note: "Illustrative amounts",
    },
  },
  who: {
    eyebrow: "Who it's for",
    h2: "Which of these is you?",
    lead: "Pick your profile and see what CryptoPratic does for you.",
    youare: "You are…",
    forYou: "For you",
    talk: "Tell me more",
    profiles: [
      { id: "travel", label: "Traveller", h: "Travel without overpaying on your card.", d: "Use the international card in any country and see the cost before you pay.", li: ["No surprises abroad", "Crypto balance converted on the spot", "Control everything in the app"] },
      { id: "freelancer", label: "I get paid from abroad", h: "Get paid by clients abroad in minutes.", d: "Freelancers, creators and remote professionals get paid from anywhere without losing money on the way.", li: ["Paid in minutes", "Clear fee", "Withdraw to your account anytime"] },
      { id: "business", label: "Business", h: "Pay and get paid across the world.", d: "Importers, exporters and companies with suppliers or teams abroad pay and get paid at low cost.", li: ["Fast international payments", "Lower FX costs", "Cards for your team"] },
      { id: "crypto", label: "I already hold crypto", h: "Use your crypto every day.", d: "Spend with the card, send it anywhere or convert to local money when you need to.", li: ["Spend with the card", "Convert in seconds", "Send worldwide"] },
    ],
  },
  how: {
    eyebrow: "How it works",
    h2: "Three steps. Done.",
    steps: [
      { t: "Download the app", d: "Coming soon to the App Store and Google Play." },
      { t: "Verify your identity", d: "A quick sign-up with a photo of your ID and a selfie." },
      { t: "Use it worldwide", d: "Card, transfers and crypto, all in one place." },
    ],
    screens: ["Welcome", "Verification", "Balance"],
  },
  trust: {
    eyebrow: "Trust",
    h2: "Simple on the outside. Serious on the inside.",
    items: [
      { t: "Identity verification", d: "Every account is verified (KYC) before it can move money." },
      { t: "Clear fees", d: "You see the cost of every operation before you confirm." },
      { t: "Real people", d: "Human support on WhatsApp and by email." },
    ],
  },
  partners: { eyebrow: "Partners", h2: "Building with people who know the field.", soon: "More partners coming soon" },
  finale: { h2: "The whole world in your pocket.", lead: "The CryptoPratic app is coming soon. Talk to us and be among the first." },
  wa: "Hi CryptoPratic! I'd like to know more about the app.",
  waProfile: "Hi CryptoPratic! I'm a {p} and I'd like to know more about the app.",
  foot: { rights: "All rights reserved.", contact: "Contact" },
};

const es: Copy = {
  seo: {
    title: "CryptoPratic | Tarjeta internacional, envíos baratos y cripto en una app",
    desc: "Tarjeta internacional respaldada en cripto, envíos al exterior con comisiones bajas y compra y venta de cripto en pocos toques. Para ti y para tu empresa.",
  },
  nav: { card: "Tarjeta", send: "Envíos", ramp: "Cripto", who: "Para quién", how: "Cómo funciona", download: "Descargar la app" },
  hero: {
    eyebrow: "Tarjeta · Envíos · Cripto",
    h1a: "Tu dinero,",
    h1b: "sin fronteras.",
    lead: "Una app para ti y para tu empresa: tarjeta internacional respaldada en cripto, envíos al exterior por una fracción del costo y entrada y salida de la cripto en pocos toques.",
    soon: "Muy pronto",
    talk: "Habla con nosotros",
  },
  problem: {
    eyebrow: "El problema",
    h2: "Mover dinero por el mundo sigue siendo caro, lento y complicado.",
    items: [
      { t: "Comisiones ocultas", d: "Un tipo de cambio caro, comisión de envío, comisión de recepción. El costo real lo descubres después." },
      { t: "Días de espera", d: "Una transferencia internacional todavía puede tardar días, pasando por varios bancos en el camino." },
      { t: "La cripto parece difícil", d: "Exchanges, billeteras, redes, direcciones. Para la mayoría, es demasiado complicado." },
    ],
  },
  pillars: {
    eyebrow: "Una app, tres superpoderes",
    h2: "Todo lo que tu dinero necesita para cruzar el mundo.",
    card: {
      n: "01",
      k: "Tarjeta internacional",
      h: "Una tarjeta que habla el idioma del mundo entero.",
      d: "Tarjeta internacional respaldada en cripto, aceptada donde haya Visa o Mastercard. Paga viajes, suscripciones y compras en el exterior directo desde tu saldo.",
      li: ["Compras en todo el mundo", "Saldo en cripto convertido al instante", "Tarjeta virtual al instante, física muy pronto"],
    },
    send: {
      n: "02",
      k: "Envíos internacionales",
      h: "Envía y recibe del exterior por una fracción del costo.",
      d: "Paga a proveedores, cobra a clientes del exterior o envía dinero a tu familia, en minutos, con comisiones bajas que ves antes de confirmar.",
      li: ["En minutos, no en días", "Comisión clara antes de enviar", "Para personas y empresas"],
      bank: "Banco tradicional",
      bankV: "días · comisiones altas",
      us: "CryptoPratic",
      usV: "minutos · comisión baja",
    },
    ramp: {
      n: "03",
      k: "Compra y venta de cripto",
      h: "Entra y sal de la cripto en segundos.",
      d: "Convierte dinero local en cripto y cripto en dinero local sin complicaciones. Sin exchange, sin direcciones confusas: todo dentro de la app.",
      li: ["Empieza con poco", "Vende y recibe en tu cuenta", "Stablecoins y principales criptos"],
      from: "Envías",
      to: "Recibes",
      note: "Montos ilustrativos",
    },
  },
  who: {
    eyebrow: "Para quién es",
    h2: "¿Cuál de estos eres tú?",
    lead: "Elige tu perfil y mira lo que CryptoPratic hace por ti.",
    youare: "Eres…",
    forYou: "Para ti",
    talk: "Quiero saber más",
    profiles: [
      { id: "travel", label: "Viajero", h: "Viaja sin pagar de más con tu tarjeta.", d: "Usa la tarjeta internacional en cualquier país y ve el costo antes de pagar.", li: ["Sin sorpresas en el exterior", "Saldo en cripto convertido al instante", "Controla todo desde la app"] },
      { id: "freelancer", label: "Cobro del exterior", h: "Cobra a clientes del exterior en minutos.", d: "Freelancers, creadores y profesionales remotos cobran desde cualquier lugar sin perder dinero en el camino.", li: ["Cobra en minutos", "Comisión clara", "Retira a tu cuenta cuando quieras"] },
      { id: "business", label: "Empresa", h: "Paga y cobra en todo el mundo.", d: "Importadores, exportadores y empresas con proveedores o equipos en el exterior pagan y cobran con bajo costo.", li: ["Pagos internacionales rápidos", "Menos costo cambiario", "Tarjetas para tu equipo"] },
      { id: "crypto", label: "Ya tengo cripto", h: "Usa tu cripto en el día a día.", d: "Gasta con la tarjeta, envíala a cualquier lugar o conviértela a dinero local cuando la necesites.", li: ["Gasta con la tarjeta", "Convierte en segundos", "Envía a todo el mundo"] },
    ],
  },
  how: {
    eyebrow: "Cómo funciona",
    h2: "Tres pasos. Listo.",
    steps: [
      { t: "Descarga la app", d: "Muy pronto en App Store y Google Play." },
      { t: "Verifica tu identidad", d: "Un registro rápido con foto de tu documento y una selfie." },
      { t: "Úsala en todo el mundo", d: "Tarjeta, envíos y cripto, todo en un solo lugar." },
    ],
    screens: ["Bienvenido", "Verificación", "Saldo"],
  },
  trust: {
    eyebrow: "Confianza",
    h2: "Simple por fuera. Serio por dentro.",
    items: [
      { t: "Verificación de identidad", d: "Cada cuenta se verifica (KYC) antes de mover dinero." },
      { t: "Comisiones claras", d: "Ves el costo de cada operación antes de confirmar." },
      { t: "Personas de verdad", d: "Soporte humano por WhatsApp y por correo." },
    ],
  },
  partners: { eyebrow: "Socios", h2: "Construyendo junto a quienes conocen el sector.", soon: "Nuevos socios muy pronto" },
  finale: { h2: "El mundo entero en tu bolsillo.", lead: "La app de CryptoPratic llega muy pronto. Habla con nosotros y sé de los primeros." },
  wa: "¡Hola, CryptoPratic! Quiero saber más sobre la app.",
  waProfile: "¡Hola, CryptoPratic! Soy {p} y quiero saber más sobre la app.",
  foot: { rights: "Todos los derechos reservados.", contact: "Contacto" },
};

export const COPY: Record<Lang, Copy> = { pt, en, es };
export type { Copy };

export const CONTACT = {
  email: "gestao@cryptopag.com",
  whatsapp: "5511994608074",
  whatsappLabel: "+55 11 99460-8074",
};

export const waLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
