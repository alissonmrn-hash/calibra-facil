export const CALIBRATION_TYPES = [
  {
    id: 'semeadora_fertilizante',
    label: 'Fertilizantes',
    sublabel: 'Semeadora',
    equipment: 'Semeadora',
    unit: 'kg/ha',
    collectionUnit: 'g',
    icon: 'grain',
    description: 'MAP, DAP, KCl, Formulado via semeadora',
    hasLines: true,
  },
  {
    id: 'semeadora_semente',
    label: 'Sementes',
    sublabel: 'Semeadora',
    equipment: 'Semeadora',
    unit: 'kg/ha',
    collectionUnit: 'g',
    icon: 'eco',
    description: 'Brachiária, Crotalária, Trigo e outras',
    hasLines: true,
  },
  {
    id: 'distribuidor_solido',
    label: 'Fertilizantes',
    sublabel: 'Distribuidor de Sólidos',
    equipment: 'Distribuidor de Sólidos',
    unit: 'kg/ha',
    collectionUnit: 'g',
    icon: 'settings-input-component',
    description: 'Calcário, Gesso, Boro, Enxofre, KCl',
    hasLines: false,
  },
  {
    id: 'jato_dirigido',
    label: 'Jato Dirigido',
    sublabel: 'Calda em Sulco',
    equipment: 'Jato Dirigido',
    unit: 'l/ha',
    collectionUnit: 'ml',
    icon: 'water-drop',
    description: 'Calda em sulco de semeadura',
    hasLines: true,
  },
];

export const INPUTS_BY_TYPE = {
  semeadora_fertilizante: [
    { key: 'taxaAlvo', label: 'Taxa Alvo', unit: 'kg/ha', keyboardType: 'decimal-pad' },
    { key: 'distanciaColeta', label: 'Distância da Coleta', unit: 'm', keyboardType: 'decimal-pad' },
    { key: 'espacamentoLinhas', label: 'Espaçamento entre Linhas', unit: 'cm', keyboardType: 'decimal-pad' },
    { key: 'nLinhas', label: 'Nº de Linhas Consideradas', unit: 'linhas', keyboardType: 'number-pad' },
  ],
  semeadora_semente: [
    { key: 'taxaAlvo', label: 'Taxa Alvo', unit: 'kg/ha', keyboardType: 'decimal-pad' },
    { key: 'distanciaColeta', label: 'Distância da Coleta', unit: 'm', keyboardType: 'decimal-pad' },
    { key: 'espacamentoLinhas', label: 'Espaçamento entre Linhas', unit: 'cm', keyboardType: 'decimal-pad' },
    { key: 'nLinhas', label: 'Nº de Linhas Consideradas', unit: 'linhas', keyboardType: 'number-pad' },
  ],
  distribuidor_solido: [
    { key: 'taxaAlvo', label: 'Taxa Alvo', unit: 'kg/ha', keyboardType: 'decimal-pad' },
    { key: 'tempoColeta', label: 'Tempo de Coleta', unit: 's', keyboardType: 'decimal-pad' },
    { key: 'larguraAplicacao', label: 'Largura de Aplicação', unit: 'm', keyboardType: 'decimal-pad' },
    { key: 'velocidade', label: 'Velocidade', unit: 'km/h', keyboardType: 'decimal-pad' },
  ],
  jato_dirigido: [
    { key: 'taxaAlvo', label: 'Taxa Alvo', unit: 'l/ha', keyboardType: 'decimal-pad' },
    { key: 'tempoColeta', label: 'Tempo de Coleta', unit: 's', keyboardType: 'decimal-pad' },
    { key: 'espacamentoLinhas', label: 'Espaçamento entre Linhas', unit: 'cm', keyboardType: 'decimal-pad' },
    { key: 'velocidade', label: 'Velocidade', unit: 'km/h', keyboardType: 'decimal-pad' },
    { key: 'nLinhas', label: 'Nº de Bicos Testados', unit: 'bicos', keyboardType: 'number-pad' },
  ],
};

export const UF_LIST = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA',
  'MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN',
  'RS','RO','RR','SC','SP','SE','TO',
];
