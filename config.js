/* CONFIGURAÇÕES DA LOJA BASILLI — este é o arquivo que você edita. */
const CONFIG = {
  // true = mostra a faixa "loja em demonstração" e não deixa pagar.
  // Mude para false só quando preços, medidas, frete e contato forem os reais.
  demo: true,

  // Formas de receber pedidos. Deixe "" para esconder.
  paypalEmail: "",      // e-mail da sua conta PayPal Business
  whatsapp: "",         // só números, com código do país: "5561999999999"
  email: "",            // e-mail público da loja

  // Frete por destino, em dólares. EXEMPLO: troque pelos valores reais.
  // small = trompete, flugel, sax soprano | medium = alto, tenor, trombone, trompa | large = barítono, eufônio, tuba
  shipping: {
    us: { small: 39, medium: 59, large: 129 },
    ca: { small: 45, medium: 65, large: 139 },
    eu: { small: 45, medium: 65, large: 139 },
    uk: { small: 45, medium: 65, large: 139 },
    la: { small: 35, medium: 49, large: 109 },
    ww: { small: 59, medium: 89, large: 179 }
  }
};
