export const INTOLERANCES = [
  {
    id: 'lactose',
    title: 'Intolerância à Lactose',
    color: '#C8E6C9',
    icon: '🥛',
    summary: 'Dificuldade em digerir a lactose (açúcar do leite)',
    symptoms: ['Inchaço', 'Gases', 'Diarreia', 'Dor abdominal (30min–2h após consumo)'],
    triggers: ['Leite', 'Queijo fresco', 'Sorvete', 'Iogurte (em excesso)'],
    tips: 'Enzima lactase, laticínios sem lactose, alternativas vegetais',
    exams: 'Teste de hidrogênio expirado / Teste de tolerância à lactose'
  },
  {
    id: 'gluten',
    title: 'Intolerância ao Glúten (Sensibilidade Não-Celíaca)',
    color: '#FFF3C4',
    icon: '🌾',
    summary: 'Reação ao glúten sem presença de doença celíaca',
    symptoms: ['Fadiga', 'Névoa mental', 'Dor abdominal', 'Alteração do trânsito intestinal'],
    triggers: ['Trigo', 'Centeio', 'Cevada', 'Aveia contaminada'],
    tips: 'Reduzir ou eliminar glúten; observar melhora dos sintomas',
    exams: 'Biópsia intestinal + sorologia para celíaca (anti-tTG)'
  },
  {
    id: 'celiac',
    title: 'Doença Celíaca',
    color: '#FFD9C0',
    icon: '⚠️',
    summary: 'Doença autoimune grave — o glúten danifica as vilosidades intestinais',
    symptoms: ['Diarreia crônica', 'Desnutrição', 'Anemia', 'Perda de peso', 'Dermatite'],
    triggers: ['QUALQUER traço de glúten (trigo, centeio, cevada)'],
    tips: 'Dieta isenta de glúten 100% — tratamento rigoroso e definitivo',
    exams: 'Anti-tTG IgA + IgG, biópsia do intestino delgado',
    badge: 'Exige diagnóstico médico obrigatório',
    badgeColor: 'red'
  },
  {
    id: 'sibo',
    title: 'SIBO (Supercrescimento Bacteriano)',
    color: '#E8D5F5',
    icon: '🦠',
    summary: 'Bactérias em excesso no intestino delgado causam fermentação exagerada',
    symptoms: ['Inchaço severo', 'Gases', 'Dor', 'Diarreia ou constipação', 'Fadiga'],
    triggers: ['Fibras fermentáveis (FODMAPs)', 'Açúcares', 'Amidos'],
    tips: 'Dieta Low-FODMAP temporária; probióticos específicos',
    exams: 'Teste respiratório para SIBO (hidrogênio e metano)',
    badge: 'Requer acompanhamento especializado',
    badgeColor: 'purple'
  },
  {
    id: 'sii',
    title: 'SII (Síndrome do Intestino Irritável)',
    color: '#D0E8FF',
    icon: '🌀',
    summary: 'Disfunção funcional do intestino — sem causa orgânica identificável',
    symptoms: ['Dor abdominal recorrente', 'Alternância diarreia/constipação', 'Muco nas fezes', 'Alívio após evacuar'],
    triggers: ['Cafeína', 'Álcool', 'Alimentos gordurosos', 'FODMAPs'],
    tips: 'Dieta Low-FODMAP, gerenciamento de estresse, fibras solúveis',
    exams: 'Colonoscopia (para exclusão) + critérios de Roma IV',
    badge: 'Diagnóstico por exclusão — essencial consultar médico',
    badgeColor: 'blue'
  },
  {
    id: 'fodmap',
    title: 'Intolerância à Frutose / FODMAPs',
    color: '#C8E6C9',
    icon: '🍎',
    summary: 'Dificuldade de absorção de açúcares fermentáveis',
    symptoms: ['Inchaço', 'Gases', 'Diarreia', 'Cólicas'],
    triggers: ['Maçã', 'Pera', 'Mel', 'Cebola', 'Alho', 'Trigo', 'Leguminosas', 'Adoçantes'],
    tips: 'Protocolo Low-FODMAP com reintrodução gradual',
    exams: 'Teste respiratório para frutose / Diário alimentar supervisionado'
  }
];

export const FODMAP_DATA = [
  { name: 'Alho', category: 'Frutanos', level: 'Alto', alternative: 'Óleo de alho (sem o bulbo)' },
  { name: 'Cebola', category: 'Frutanos', level: 'Alto', alternative: 'Cebolinha verde (só a parte verde)' },
  { name: 'Maçã', category: 'Frutose + Polióis', level: 'Alto', alternative: 'Banana (madura)' },
  { name: 'Mel', category: 'Frutose', level: 'Alto', alternative: 'Xarope de bordo (pequena qtd.)' },
  { name: 'Trigo', category: 'Frutanos', level: 'Alto', alternative: 'Arroz, quinoa, aveia sem glúten' },
  { name: 'Leite de vaca', category: 'Lactose', level: 'Alto', alternative: 'Leite sem lactose, leite de amêndoas' },
  { name: 'Iogurte integral', category: 'Lactose', level: 'Médio', alternative: 'Iogurte sem lactose' },
  { name: 'Feijão', category: 'Galactanos', level: 'Alto', alternative: 'Tofu firme' },
  { name: 'Lentilha (muita)', category: 'Galactanos', level: 'Médio', alternative: 'Lentilha vermelha (pequena qtd.)' },
  { name: 'Abacaxi', category: 'Frutose', level: 'Médio', alternative: 'Uva (10 unidades)' },
  { name: 'Brócolis', category: 'Frutanos', level: 'Médio', alternative: 'Brócolis cozido (pequena qtd.)' },
  { name: 'Couve-flor', category: 'Polióis', level: 'Médio', alternative: 'Abobrinha' },
  { name: 'Pera', category: 'Frutose + Polióis', level: 'Alto', alternative: 'Laranja (1 pequena)' },
  { name: 'Sorbitol (adoçante)', category: 'Polióis', level: 'Alto', alternative: 'Eritritol (com moderação)' },
  { name: 'Manga', category: 'Frutose', level: 'Médio', alternative: 'Papaia' },
  { name: 'Alho-poró', category: 'Frutanos', level: 'Médio', alternative: 'Cenoura' },
  { name: 'Caju', category: 'Galactanos', level: 'Médio', alternative: 'Macadâmia (10 unidades)' },
  { name: 'Abacate (muito)', category: 'Polióis', level: 'Médio', alternative: 'Abacate (1/8 da fruta)' },
  { name: 'Frango', category: '—', level: 'Baixo', alternative: '—' },
  { name: 'Arroz branco', category: '—', level: 'Baixo', alternative: '—' }
];
