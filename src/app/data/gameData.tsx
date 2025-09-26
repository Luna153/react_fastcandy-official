
const version = process.env.NEXT_PUBLIC_BUILD_VERSION;

const showBannerId = [1, 2, 3]; // 輪播遊戲順序
const showFeatureId = [3, 1, 2]; // 特色遊戲順序
const showTypeId = [0, 1, 2, 3, 4]; // 遊戲分類順序
const showSearchId = [1, 2, 3, 4]; // 遊戲搜尋順序
const showAboutGameId = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; // 遊戲搜尋順序
const newGameId = 1;

enum GameType { // 遊戲分類的ID 
    Slot = 1,           // 老虎機
    Fishing = 2,        // 捕魚遊戲
    Arcade = 3,         // 街機
    Poker = 4,         // 棋牌
    // ...根據實際需要擴充
}

const gameData = [ // 所有遊戲
    {
        id: 1,
        title: `IceLand.title`,
        title_en: 'ICE LAND',
        type: `IceLand.type`,
        typeId: GameType.Slot,
        listIcon: `IceLand.listIcon`,

        info: {
            risk: `IceLand.info.risk`,
            rtp: '96.00%',
            max: 'x89991',
            description: `IceLand.info.description`,
            mechanics: `IceLand.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/iceland.png?v=${version}`,
            bgAlt: '雪冰世界',
            actorUrl: `/dd_actor/iceland.png?v=${version}`,
            actorAlt: '雪冰世界',
            videoUrl: 'https://www.youtube.com/embed/Qa6Udq8SYTE?si=yseaNgtPU8bWruqQ',
            title_1: `IceLand.banner.title_1`,
            title_2: `IceLand.banner.title_2`,
            subtitle: `IceLand.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/iceland.png?v=${version}`,
            actorUrl: `/dd_actor/iceland.png?v=${version}`,
            phoneUrl: `IceLand.detail.phoneUrl`,
            card_type: `IceLand.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/iceland.png?v=${version}`,
            actorUrl: `/feature/actor/iceland.png?v=${version}`,
            textUrl: `IceLand.feature.textUrl`
        }
    },
    {
        id: 2,
        title: `PeachHuntingMonkey.title`,
        title_en: 'PEACH HUNTING MONKEY',
        type: `PeachHuntingMonkey.type`,
        typeId: GameType.Fishing,
        listIcon: `PeachHuntingMonkey.listIcon`,
        info: {
            risk: `PeachHuntingMonkey.info.risk`,
            rtp: '-',
            max: 'x300',
            description: `PeachHuntingMonkey.info.description`,
            mechanics: `PeachHuntingMonkey.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/peachhuntingmonkey.png?v${version}`,
            bgAlt: '打桃猴子',
            actorUrl: `/dd_actor/peachhuntingmonkey.png?v=${version}`,
            actorAlt: '打桃猴子',
            videoUrl: 'https://www.youtube.com/embed/53i9KJoIZsQ?si=bz3VlRlu_zQDA60k',
            title_1: `PeachHuntingMonkey.banner.title_1`,
            title_2: `PeachHuntingMonkey.banner.title_2`,
            subtitle: `PeachHuntingMonkey.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/peachhuntingmonkey.png?v=${version}`,
            actorUrl: `/dd_actor/peachhuntingmonkey.png?v=${version}`,
            phoneUrl: `PeachHuntingMonkey.detail.phoneUrl`,
            card_type: `PeachHuntingMonkey.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/peachhuntingmonkey.png?v=${version}`,
            actorUrl: `/feature/actor/peachhuntingmonkey.png?v=${version}`,
            textUrl: `PeachHuntingMonkey.feature.textUrl`
        }
    },
    {
        id: 3,
        title: `Mario.title`,
        title_en: 'MARIO',
        type: `Mario.type`,
        typeId: GameType.Arcade,
        listIcon: `Mario.listIcon`,
        info: {
            risk: `Mario.info.risk`,
            rtp: '-',
            max: 'x23',
            description: `Mario.info.description`,
            mechanics: `Mario.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/mario.png?v=${version}`,
            bgAlt: '極速小瑪莉',
            actorUrl: `/dd_actor/mario.png?v=${version}`,
            actorAlt: '極速小瑪莉',
            videoUrl: 'https://www.youtube.com/embed/PwZNIgJ7ap8',
            title_1: `Mario.banner.title_1`,
            title_2: `Mario.banner.title_2`,
            subtitle: `Mario.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/mario.png?v=${version}`,
            actorUrl: `/dd_actor/mario.png?v=${version}`,
            phoneUrl: `Mario.detail.phoneUrl`,
            card_type: `Mario.detail.card_type`
        },
        feature: {
            bgUrl: `/feature/bg/mario.png?v=${version}`,
            actorUrl: `/feature/actor/mario.png?v=${version}`,
            textUrl: `Mario.feature.textUrl`
        }
    },
    {
        id: 4,
        title: `Mario2.title`,
        title_en: 'MARIO2',
        type: `Mario2.type`,
        typeId: GameType.Arcade,
        listIcon: `Mario2.listIcon`,
        info: {
            risk: `Mario2.info.risk`,
            rtp: '-',
            max: 'x46',
            description: `Mario2.info.description`,
            mechanics: `Mario2.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/mario2.png?v=${version}`,
            bgAlt: '極速小瑪莉2',
            actorUrl: `/dd_actor/mario2.png?v=${version}`,
            actorAlt: '極速小瑪莉2',
            videoUrl: '',
            title_1: `Mario2.banner.title_1`,
            title_2: `Mario2.banner.title_2`,
            subtitle: `Mario2.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/mario2.png?v=${version}`,
            actorUrl: `/dd_actor/mario2.png?v=${version}`,
            phoneUrl: `Mario2.detail.phoneUrl`,
            card_type: `Mario2.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/mario2.png?v=${version}`,
            actorUrl: `/feature/actor/mario2.png?v=${version}`,
            textUrl: `Mario2.feature.textUrl`
        }
    },
    {
        id: 5,
        title: `PushBars.title`,
        title_en: 'PUSH BARS',
        type: `PushBars.type`,
        typeId: GameType.Poker,
        listIcon: `PushBars.listIcon`,
        info: {
            risk: `PushBars.info.risk`,
            rtp: '-',
            max: 'x2',
            description: `PushBars.info.description`,
            mechanics: `PushBars.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/pushbars.png?v=${version}`,
            bgAlt: '推筒子',
            actorUrl: `/dd_actor/pushbars.png?v=${version}`,
            actorAlt: '推筒子',
            videoUrl: '',
            title_1: `PushBars.banner.title_1`,
            title_2: `PushBars.banner.title_2`,
            subtitle: `PushBars.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/pushbars.png?v=${version}`,
            actorUrl: `/dd_actor/pushbars.png?v=${version}`,
            phoneUrl: `PushBars.detail.phoneUrl`,
            card_type: `PushBars.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/pushbars.png?v=${version}`,
            actorUrl: `/feature/actor/pushbars.png?v=${version}`,
            textUrl: `PushBars.feature.textUrl`
        }
    },
    {
        id: 6,
        title: `BullBull.title`,
        title_en: 'BULL BULL',
        type: `BullBull.type`,
        typeId: GameType.Poker,
        listIcon: `BullBull.listIcon`,
        info: {
            risk: `BullBull.info.risk`,
            rtp: '97.00%',
            max: 'x1.97',
            description: `BullBull.info.description`,
            mechanics: `BullBull.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/bullbull.png?v=${version}`,
            bgAlt: '百人牛牛',
            actorUrl: `/dd_actor/bullbull.png?v=${version}`,
            actorAlt: '百人牛牛',
            videoUrl: '',
            title_1: `BullBull.banner.title_1`,
            title_2: `BullBull.banner.title_2`,
            subtitle: `BullBull.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/bullbull.png?v=${version}`,
            actorUrl: `/dd_actor/bullbull.png?v=${version}`,
            phoneUrl: `BullBull.detail.phoneUrl`,
            card_type: `BullBull.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/bullbull.png?v=${version}`,
            actorUrl: `/feature/actor/bullbull.png?v=${version}`,
            textUrl: `BullBull.feature.textUrl`
        }
    },
    {
        id: 7,
        title: `JiSuTianJiu.title`,
        title_en: 'JISU TIAN JIU',
        type: `JiSuTianJiu.type`,
        typeId: GameType.Poker,
        listIcon: `JiSuTianJiu.listIcon`,
        info: {
            risk: `JiSuTianJiu.info.risk`,
            rtp: '97.00%',
            max: 'x1.97',
            description: `JiSuTianJiu.info.description`,
            mechanics: `JiSuTianJiu.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/jisutianjiu.png?v=${version}`,
            bgAlt: '極速天九',
            actorUrl: `/dd_actor/jisutianjiu.png?v=${version}`,
            actorAlt: '極速天九',
            videoUrl: '',
            title_1: `JiSuTianJiu.banner.title_1`,
            title_2: `JiSuTianJiu.banner.title_2`,
            subtitle: `JiSuTianJiu.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/jisutianjiu.png?v=${version}`,
            actorUrl: `/dd_actor/jisutianjiu.png?v=${version}`,
            phoneUrl: `JiSuTianJiu.detail.phoneUrl`,
            card_type: `JiSuTianJiu.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/jisutianjiu.png?v=${version}`,
            actorUrl: `/feature/actor/jisutianjiu.png?v=${version}`,
            textUrl: `JiSuTianJiu.feature.textUrl`
        }
    },
    {
        id: 8,
        title: `FastCandy.title`,
        title_en: 'FAST CANDY',
        type: `FastCandy.type`,
        typeId: GameType.Slot,
        listIcon: `FastCandy.listIcon`,
        info: {
            risk: `FastCandy.info.risk`,
            rtp: '95.00%',
            max: 'x2000',
            description: `FastCandy.info.description`,
            mechanics: `FastCandy.info.mechanics`,
        },
        banner: {
            bgUrl: `/dd_bg/fastcandy.png?v=${version}`,
            bgAlt: '極速糖果',
            actorUrl: `/dd_actor/fastcandy.png?v=${version}`,
            actorAlt: '極速糖果',
            videoUrl: '',
            title_1: `FastCandy.banner.title_1`,
            title_2: `FastCandy.banner.title_2`,
            subtitle: `FastCandy.banner.subtitle`
        },
        detail: {
            bgUrl: `/dd_bg/fastcandy.png?v=${version}`,
            actorUrl: `/dd_actor/fastcandy.png?v=${version}`,
            phoneUrl: `FastCandy.detail.phoneUrl`,
            card_type: `FastCandy.detail.card_type`,
        },
        feature: {
            bgUrl: `/feature/bg/fastcandy.png?v=${version}`,
            actorUrl: `/feature/actor/fastcandy.png?v=${version}`,
            textUrl: `FastCandy.feature.textUrl`
        }
    },
];

const bannerData = [...gameData] // banner的data
    .filter(product => showBannerId.includes(product.id))
    .map(item => ({
        id: item.id,
        bgUrl: item.banner.bgUrl,
        bgAlt: item.banner.bgAlt,
        actorUrl: item.banner.actorUrl,
        actorAlt: item.banner.actorAlt,
        videoUrl: item.banner.videoUrl,
        title_1: item.banner.title_1,
        title_2: item.banner.title_2,
        subtitle: item.banner.subtitle,
    }))
    .sort((a, b) => showBannerId.indexOf(a.id) - showBannerId.indexOf(b.id));

const featureData = [...gameData] // 特色遊戲的data
    .filter(product => showFeatureId.includes(product.id))
    .map(item => ({
        id: item.id,
        name: item.title,
        bgUrl: item.feature.bgUrl,
        actorUrl: item.feature.actorUrl,
        textUrl: item.feature.textUrl
    }))
    .sort((a, b) => showFeatureId.indexOf(a.id) - showFeatureId.indexOf(b.id));


const newGameDescript = gameData[newGameId - 1].info.description; // 最新上線的遊戲


const aboutGameData = [ // footer關於遊戲項目
    { gameId: 0, name: '極速糖果' },
    { gameId: 1, name: '炸彈王' },
    { gameId: 2, name: '推筒子' },
    { gameId: 3, name: '百人牛牛' },
    { gameId: 4, name: '極速天九' },
    { gameId: 5, name: '極速小馬力' },
    { gameId: 6, name: '打桃猴子' },
    { gameId: 7, name: 'Iceland' },
    { gameId: 8, name: '21點' },
    { gameId: 9, name: '即將推出' },
].sort((a, b) => showAboutGameId.indexOf(a.gameId) - showAboutGameId.indexOf(b.gameId));

const typeData = [ // 遊戲分類
    { typeId: 0, typeName: 'all' },
    { typeId: 1, typeName: 'tiger' },
    { typeId: 2, typeName: 'fish' },
    { typeId: 3, typeName: 'street' },
    { typeId: 4, typeName: 'poker' },
].sort((a, b) => showTypeId.indexOf(a.typeId) - showTypeId.indexOf(b.typeId));

const langData = [ // 語系
    { lang: 'tw', header: '繁中', footer: "繁" },
    { lang: 'cn', header: '简中', footer: "简" },
    { lang: 'en', header: 'English', footer: "EN" },
];
const headerData = [ // 主題分類
    { headerId: 0, name: 'feature' },
    { headerId: 1, name: 'service' },
    { headerId: 2, name: 'aboutus' },
    { headerId: 3, name: 'type' },
];
const serviceData = [ // 服務資訊
    {
        id: 1,
        title: 'service.card1.title',
        subtitle: 'service.card1.subtitle',
        info: 'service.card1.content',
    },
    {
        id: 2,
        title: 'service.card2.title',
        subtitle: 'service.card2.subtitle',
        info: 'service.card2.content',
    },
    {
        id: 3,
        title: 'service.card3.title',
        subtitle: 'service.card3.subtitle',
        info: 'service.card3.content',
    },
    {
        id: 4,
        title: 'service.card4.title',
        subtitle: 'service.card4.subtitle',
        info: 'service.card4.content',
    },
];


export { gameData, bannerData, featureData, newGameDescript, langData, typeData, headerData, showSearchId, serviceData, aboutGameData };




