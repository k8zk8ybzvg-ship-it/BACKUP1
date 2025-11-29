const shippingTable = {
  'SP': {
    pac: { price: 22.90, time: '5-7 dias úteis' },
    sedex: { price: 35.90, time: '1-2 dias úteis' },
    transportadora: { price: 28.90, time: '3-4 dias úteis' }
  },
  'RJ': {
    motoboy: { price: 0, time: 'Mesmo dia' },
    pac: { price: 25.90, time: '6-8 dias' },
    sedex: { price: 42.90, time: '2-3 dias' },
    transportadora: { price: 32.90, time: '4-5 dias' },
  },
  'MG': {
    pac: { price: 26.90, time: '6-9 dias úteis' },
    sedex: { price: 45.90, time: '2-3 dias úteis' },
    transportadora: { price: 34.90, time: '4-6 dias úteis' }
  },
  'ES': {
    pac: { price: 28.90, time: '7-10 dias úteis' },
    sedex: { price: 48.90, time: '3-4 dias úteis' },
    transportadora: { price: 36.90, time: '5-7 dias úteis' }
  },
  'PR': {
    pac: { price: 28.90, time: '6-9 dias úteis' },
    sedex: { price: 49.90, time: '2-3 dias úteis' },
    transportadora: { price: 35.90, time: '4-6 dias úteis' }
  },
  'SC': {
    pac: { price: 32.90, time: '7-10 dias úteis' },
    sedex: { price: 55.90, time: '3-4 dias úteis' },
    transportadora: { price: 39.90, time: '5-8 dias úteis' }
  },
  'RS': {
    pac: { price: 35.90, time: '8-12 dias úteis' },
    sedex: { price: 62.90, time: '3-5 dias úteis' },
    transportadora: { price: 42.90, time: '6-9 dias úteis' }
  },
  'DF': {
    pac: { price: 32.90, time: '6-9 dias úteis' },
    sedex: { price: 58.90, time: '2-3 dias úteis' },
    transportadora: { price: 38.90, time: '4-6 dias úteis' }
  },
  'GO': {
    pac: { price: 34.90, time: '7-10 dias úteis' },
    sedex: { price: 60.90, time: '3-4 dias úteis' },
    transportadora: { price: 40.90, time: '5-8 dias úteis' }
  },
  'MT': {
    pac: { price: 45.90, time: '9-14 dias úteis' },
    sedex: { price: 78.90, time: '4-6 dias úteis' },
    transportadora: { price: 55.90, time: '7-10 dias úteis' }
  },
  'MS': {
    pac: { price: 42.90, time: '8-12 dias úteis' },
    sedex: { price: 72.90, time: '3-5 dias úteis' },
    transportadora: { price: 52.90, time: '6-9 dias úteis' }
  },
  'BA': {
    pac: { price: 45.90, time: '8-12 dias úteis' },
    sedex: { price: 75.90, time: '3-5 dias úteis' },
    transportadora: { price: 54.90, time: '6-9 dias úteis' }
  },
  'PE': {
    pac: { price: 52.90, time: '10-15 dias úteis' },
    sedex: { price: 85.90, time: '4-6 dias úteis' },
    transportadora: { price: 62.90, time: '8-12 dias úteis' }
  },
  'CE': {
    pac: { price: 55.90, time: '10-15 dias úteis' },
    sedex: { price: 88.90, time: '4-6 dias úteis' },
    transportadora: { price: 65.90, time: '8-12 dias úteis' }
  },
  'RN': {
    pac: { price: 58.90, time: '12-16 dias úteis' },
    sedex: { price: 92.90, time: '5-7 dias úteis' },
    transportadora: { price: 68.90, time: '9-13 dias úteis' }
  },
  'PB': {
    pac: { price: 58.90, time: '12-16 dias úteis' },
    sedex: { price: 92.90, time: '5-7 dias úteis' },
    transportadora: { price: 68.90, time: '9-13 dias úteis' }
  },
  'SE': {
    pac: { price: 55.90, time: '11-15 dias úteis' },
    sedex: { price: 89.90, time: '4-6 dias úteis' },
    transportadora: { price: 65.90, time: '8-12 dias úteis' }
  },
  'AL': {
    pac: { price: 60.00, time: '11-15 dias úteis' },
    sedex: { price: 80.00, time: '4-6 dias úteis' },
    transportadora: { price: 100.00, time: '8-12 dias úteis' }
  },
  'MA': {
    pac: { price: 65.90, time: '13-18 dias úteis' },
    sedex: { price: 98.90, time: '5-8 dias úteis' },
    transportadora: { price: 75.90, time: '10-15 dias úteis' }
  },
  'PI': {
    pac: { price: 62.90, time: '13-18 dias úteis' },
    sedex: { price: 95.90, time: '5-8 dias úteis' },
    transportadora: { price: 72.90, time: '10-15 dias úteis' }
  },
  'PA': {
    pac: { price: 75.90, time: '15-22 dias úteis' },
    sedex: { price: 115.90, time: '6-9 dias úteis' },
    transportadora: { price: 85.90, time: '12-18 dias úteis' }
  },
  'AM': {
    pac: { price: 89.90, time: '20-30 dias úteis' },
    sedex: { price: 145.90, time: '7-10 dias úteis' },
    transportadora: { price: 110.90, time: '15-25 dias úteis' }
  },
  'AP': {
    pac: { price: 85.90, time: '18-25 dias úteis' },
    sedex: { price: 135.90, time: '7-10 dias úteis' },
    transportadora: { price: 95.90, time: '15-22 dias úteis' }
  },
  'RR': {
    pac: { price: 95.90, time: '22-32 dias úteis' },
    sedex: { price: 155.90, time: '8-12 dias úteis' },
    transportadora: { price: 115.90, time: '18-28 dias úteis' }
  },
  'AC': {
    pac: { price: 92.90, time: '20-30 dias úteis' },
    sedex: { price: 148.90, time: '8-12 dias úteis' },
    transportadora: { price: 112.90, time: '16-26 dias úteis' }
  },
  'RO': {
    pac: { price: 82.90, time: '15-22 dias úteis' },
    sedex: { price: 125.90, time: '6-9 dias úteis' },
    transportadora: { price: 92.90, time: '12-18 dias úteis' }
  },
  'TO': {
    pac: { price: 68.90, time: '12-16 dias úteis' },
    sedex: { price: 105.90, time: '5-8 dias úteis' },
    transportadora: { price: 78.90, time: '9-14 dias úteis' }
  }
};

const getShippingOptions = (state) => {
    const defaultOptions = { 
        pac: { price: 45.00, time: '7-15 dias úteis' } 
    };
    return shippingTable[state] || defaultOptions;
};

const fetchWithTimeout = (resource, options = {}) => {
  const { timeout = 5000 } = options;
  
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  return fetch(resource, {
    ...options,
    signal: controller.signal  
  }).finally(() => {
    clearTimeout(id);
  });
}


export const getShippingInfo = async (cep) => {
  const cleanCep = cep.replace(/\D/g, '');
  if (cleanCep.length !== 8) {
    return { error: 'CEP inválido.' };
  }

  try {
    const response = await fetchWithTimeout(`https://viacep.com.br/ws/${cleanCep}/json/`, { timeout: 5000 });
    if (!response.ok) {
        throw new Error('Erro na rede ao buscar CEP.');
    }
    const data = await response.json();

    if (data.erro) {
      return { error: 'CEP não encontrado.' };
    }
    
    const shippingOptions = getShippingOptions(data.uf);

    return {
      address: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf,
      options: shippingOptions,
    };

  } catch (error) {
    if (error.name === 'AbortError') {
      return { error: 'A busca pelo CEP demorou muito. Tente novamente.' };
    }
    console.error("CEP lookup failed:", error);
    return { error: 'Erro ao buscar CEP. Verifique sua conexão.' };
  }
};