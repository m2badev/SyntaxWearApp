import TreeDasher from '@/assets/images/products/tree-dasher-2-natural-black-boyal-blue.webp'
import TreeRunnerNz from '@/assets/images/products/tree-runner-nz-weathered-brown.webp'
import WoolCruiser from '@/assets/images/products/wool-cruiser-burgundy.webp'
import WoolCruiserSlipOn from '@/assets/images/products/wool-cruiser-slip-on-dark-grey.webp'
import WoolCruiserWaterproof from '@/assets/images/products/wool-cruiser-waterproof-natural-black.webp'
import WoolRunnerNzWaterproof from '@/assets/images/products/wool-runner-nz-waterproof-medium-grey.webp'
import WoolRunnerNzMidWaterproof from '@/assets/images/products/wool-runner-nz-mid-waterproof-natural-black.webp'
import StriderExplore from '@/assets/images/products/strider-explore-rustic-green.webp'
import CruiserMidExplore from '@/assets/images/products/cruiser-mid-explore-rustic-green.webp'
import Cruiser from '@/assets/images/products/cruiser_blizzard_blizzard.webp'
import Casual from '@/assets/images/products/casual.jpg'
import Esporte from '@/assets/images/products/esporte.jpg'
import ModernoGrid from '@/assets/images/products/moderno-grid.jpg'
import FuturistaGrid from '@/assets/images/products/futurista-grid.jpg'
import PretoBrancoGrid from '@/assets/images/products/preto-branco-grid.jpg'
import RoxoVerdeGrid from '@/assets/images/products/roxo-verde-grid.jpg'
/*

*/

export const products = [
    {
        id: 1,
        name: 'Tree Dasher 2',
        image: TreeDasher,
        price: 135,
        color: 'Natural Black/Royal blue',
        description: 'Tênis de performance feito em tecido respirável de fibra de árvore, com ótimo amortecimento e suporte. Ideal para treinos e uso diário, oferecendo conforto e estilo moderno.',
        category: { id:3, name: "Outlet"}
    },
    {
        id: 2,
        name: 'Tree Runner Nz',
        image: TreeRunnerNz,
        price: 110,
        color: 'Weathered Brown',
        description: 'Tênis leve e confortável produzido com tecido natural de eucalipto. Possui maciez no toque, respirabilidade e design versátil para acompanhar qualquer look casual.',
        category: { id:3, name: "Outlet"}
    },
    {
        id: 3,
        name: 'Wool Cruiser',
        image: WoolCruiser,
        price: 100,
        color: 'Burgundy',
        description: 'Sapato feito com lã merino macia que mantém os pés aquecidos e confortáveis. Estiloso, resistente e perfeito para dias frios sem abrir mão do visual moderno.',
        category: { id:2, name: "Feminino"}
    },
    {
        id: 4,
        name: 'Wool Cruiser Slip On',
        image: WoolCruiserSlipOn,
        price: 95,
        color: 'Dark Grey',
        description: 'Modelo slip-on em lã merino, fácil de calçar e extremamente confortável. Ideal para quem busca praticidade, estilo discreto e aquecimento natural.',
        category: { id:2, name: "Feminino"}
    },
    {
        id: 5,
        name: 'Wool Cruiser Waterproof',
        image: WoolCruiserWaterproof,
        price: 140,
        color: 'Natural Black',
        description: 'Versão impermeável do Wool Cruiser, feita com lã merino tratada. Mantém os pés secos e aquecidos mesmo em dias chuvosos, sem perder o conforto e o estilo.',
        category: { id:1, name: "Masculino"}
    },
    {
        id: 6,
        name: 'Wool Runner Nz Waterproof',
        image: WoolRunnerNzWaterproof,
        price: 150,
        color: 'Medium Grey',
        description: 'Tênis resistente à água, feito em lã merino com ajuste confortável e respirável. Perfeito para quem busca proteção e estilo em qualquer clima.',
        category: { id:1, name: "Masculino"}
    },
    {
        id: 7,
        name: 'Wool Runner Nz Mid Waterproof',
        image: WoolRunnerNzMidWaterproof,
        price: 160,
        color: 'Natural Black',
        description: 'Modelo de cano médio em lã merino, impermeável e elegante. Oferece estabilidade extra, conforto térmico e proteção ideal para dias frios e úmidos.',
        category: { id:3, name: "Outlet"}
    },
    {
        id: 8,
        name: 'Strider Explorer',
        image: StriderExplore,
        price: 130,
        color: 'Rustic Green',
        description: 'Tênis robusto e moderno, feito para aventuras urbanas e ao ar livre. Combina resistência, conforto e design em um só produto versátil.',
        category: { id:1, name: "Masculino"}
    },
    {
        id: 9,
        name: 'Cruiser Mid Explorer',
        image: CruiserMidExplore,
        price: 140,
        color: 'Rustic Green',
        description: 'Sapato de cano médio com acabamento resistente e estilo aventureiro. Proporciona conforto prolongado e segurança em diferentes tipos de terreno.',
        category: { id:1, name: "Masculino"}
    },
    {
        id: 10,
        name: 'Daily Cruiser',
        image: Cruiser,
        price: 100,
        color: 'Blizzard',
        description: 'Clássico e elegante, o Cruiser é feito em materiais premium que garantem conforto e durabilidade. Uma escolha versátil para qualquer ocasião.',
        category: { id:2, name: "Feminino"}
    },
    {
        id: 11,
        name: 'Casual Sneaker',
        image: Casual,
        price: 85,
        color: 'White',
        description: 'Tênis casual ideal para seus momentos de lazer e divertimento, oferecendo conforto e estilo moderno.',
        category: { id:4, name: "Casual"}
    },
    {
        id: 12,
        name: 'Esporte Radical',
        image: Esporte,
        price: 115,
        color: 'Natural Gray',
        description: 'Tênis de performance feito em tecido respirável, ideal para treinos diários, oferecendo muito conforto e estilo moderno.',
        category: { id:5, name: "Esporte"}
    },
    {
        id: 13,
        name: 'Colorful Modern Fashion',
        image: ModernoGrid,
        price: 135,
        color: 'Colorful',
        description: 'Tênis colorido com muita presença, para uso diário, oferecendo conforto e estilo atual e moderno.',
        category: { id:6, name: "Moderno"}
    },
    {
        id: 14,
        name: 'Silver From the Future',
        image: FuturistaGrid,
        price: 125,
        color: 'Natural Silver',
        description: 'Tênis prateado em tecido respirável e estilo moderno, ideal para diário.',
        category: { id:7, name: "Futurista"}
    },
    {
        id: 15,
        name: 'Black and White Classic',
        image: PretoBrancoGrid,
        price: 145,
        color: 'Black & White',
        description: 'Tênis bicolor clássico e estiloso clean, ideal para uso diário.',
        category: { id:4, name: "Casual"}
    },
    {
        id: 16,
        name: 'Purple Green Fashion',
        image: RoxoVerdeGrid,
        price: 155,
        color: 'Purple & Green',
        description: 'Tênis duas cores vibrantes em estilo moderno fashion, ideal para uso diário.',
        category: { id:4, name: "Casual"}
    }
]
