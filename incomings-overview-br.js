/*
 * Visão Geral de Ataques (Incomings Overview) - tradução PT-BR
 * Tradução e organização: CASTELO.GUERREIRO (Os Nômades • OND)
 * Script original abaixo, mantidos os créditos do autor.
 *
 * Script Name: Incomings Overview
 * Version: v3.2.4
 * Last Updated: 2025-08-15
 * Author: RedAlert
 * Author URL: https://twscripts.dev/
 * Author Contact: redalert_tw (Discord)
 * Approved: t14466468
 * Approved Date: 2020-01-09
 * Mod: JawJaw
 */

/* Copyright (c) RedAlert
By uploading a user-generated mod (script) for use with Tribal Wars, you grant InnoGames a perpetual, irrevocable, worldwide, royalty-free, non-exclusive license to use, reproduce, distribute, publicly display, modify, and create derivative works of the mod. This license permits InnoGames to incorporate the mod into any aspect of the game and its related services, including promotional and commercial endeavors, without any requirement for compensation or attribution to you. InnoGames is entitled but not obligated to name you when exercising its rights. You represent and warrant that you have the legal right to grant this license and that the mod does not infringe upon any third-party rights. You are - with the exception of claims of infringement by third parties – not liable for any usage of the mod by InnoGames. German law applies.
*/

// User Input
if (typeof DEBUG !== 'boolean') DEBUG = false;
if (typeof RETURNING_TROOPS_SIZE === 'undefined') RETURNING_TROOPS_SIZE = 1000;
if (typeof BACKTIME_GAP === 'undefined') BACKTIME_GAP = 30;

// Script Config
var scriptConfig = {
    scriptData: {
        prefix: 'incomingsOverview',
        name: 'Incomings Overview',
        version: 'v3.2.4 PT-BR',
        author: 'RedAlert',
        authorUrl: 'https://twscripts.dev/',
        helpLink:
            'https://forum.tribalwars.net/index.php?threads/incomings-overview.286459/',
    },
    translations: {
        en_DK: {
            'Incomings Overview': 'Incomings Overview',
            Help: 'Help',
            'It seems like you have no incomings 😀':
                'It seems like you have no incomings 😀',
            'Redirecting...': 'Redirecting...',
            'Total Incomings': 'Total Incomings',
            'Attacking Players': 'Attacking Players',
            'Destination Villages': 'Destination Villages',
            'Origin Villages': 'Origin Villages',
            'Attack Types': 'Attack Types',
            'OP Spotter': 'OP Spotter',
            'Tag Incomings': 'Tag Incomings',
            'OP Spotter': 'OP Spotter',
            'Fake Finder': 'Fake Finder',
            'Watchtower Timer': 'Watchtower Timer',
            'Toggle Combinations': 'Toggle Combinations',
            'Own Village Info': 'Own Village Info',
            'Filter Incomings': 'Filter Incomings',
            'Tag incoming format': 'Tag incoming format',
            'Format field is required!': 'Format field is required!',
            'Only new and untagged incomings will be tagged!':
                'Only new and untagged incomings will be tagged!',
            'Watchtower Timer script initialized ...':
                'Watchtower Timer script initialized ...',
            'Watchtower Timer script is already initialized!':
                'Watchtower Timer script is already initialized!',
            'Current world does not support watchtower!':
                'Current world does not support watchtower!',
            'At least one coordinate is required!':
                'At least one coordinate is required!',
            'Fakes where found!': 'Fakes where found!',
            'No fakes where found!': 'No fakes where found!',
            'Fakes have been found and selected!':
                'Fakes have been found and selected!',
            'No fakes have been found!': 'No fakes have been found!',
            'Destination Villages': 'Destination Villages',
            'Origin Villages': 'Origin Villages',
            'Possible nobles have been found and highlighted!':
                'Possible nobles have been found and highlighted!',
            Attack: 'Attack',
            'Untagged incomings have been found!':
                'Untagged incomings have been found!',
            Support: 'Support',
            Fetch: 'Fetch',
            Overview: 'Overview',
            Village: 'Village',
            'Start time': 'Start time',
            'End time': 'End time',
            Player: 'Player',
            'Attack type': 'Attack type',
            'Origin village': 'Origin village',
            'Destination village': 'Destination village',
            'No incoming found that could fulfill all the criteria!':
                'No incoming found that could fulfill all the criteria!',
            All: 'All',
            'Mark Duplicates': 'Mark Duplicates',
            'Backtime Finder': 'Backtime Finder',
            'No returning commands found!': 'No returning commands found!',
            'No backtime was found!': 'No backtime was found!',
            'Return Time': 'Return Time',
            'Landing Time': 'Landing Time',
            Gap: 'Gap',
            Type: 'Type',
            Nuke: 'Nuke',
            'Fang/Fake': 'Fang/Fake',
            'Error fetching incomings page!': 'Error fetching incomings page!',
            'Database updated!': 'Database updated!',
        },
        pt_BR: {
            'Incomings Overview': 'Visão Geral de Ataques',
            Help: 'Ajuda',
            'It seems like you have no incomings 😀':
                'Parece que você não tem ataques chegando 😀',
            'Redirecting...': 'Redirecionando...',
            'Total Incomings': 'Total de ataques chegando',
            'Attacking Players': 'Jogadores atacando',
            'Destination Villages': 'Aldeias de destino',
            'Origin Villages': 'Aldeias de origem',
            'Attack Types': 'Tipos de ataque',
            'OP Spotter': 'Detector de OP',
            'Tag Incomings': 'Renomear ataques',
            'Fake Finder': 'Achar fakes',
            'Watchtower Timer': 'Cronômetro da torre',
            'Toggle Combinations': 'Ver combinações',
            'Own Village Info': 'Info das minhas aldeias',
            'Filter Incomings': 'Filtrar ataques',
            'Tag incoming format': 'Formato do nome do ataque',
            'Format field is required!': 'O campo de formato é obrigatório!',
            'Only new and untagged incomings will be tagged!':
                'Só os ataques novos e sem nome serão renomeados!',
            'Watchtower Timer script initialized ...':
                'Cronômetro da torre iniciado ...',
            'Watchtower Timer script is already initialized!':
                'O cronômetro da torre já está ativo!',
            'Current world does not support watchtower!':
                'Este mundo não tem torre de vigia!',
            'At least one coordinate is required!':
                'Informe pelo menos uma coordenada!',
            'Fakes where found!': 'Fakes encontrados!',
            'No fakes where found!': 'Nenhum fake encontrado!',
            'Fakes have been found and selected!':
                'Fakes encontrados e selecionados!',
            'No fakes have been found!': 'Nenhum fake foi encontrado!',
            'Possible nobles have been found and highlighted!':
                'Possíveis nobres encontrados e destacados!',
            Attack: 'Ataque',
            'Untagged incomings have been found!':
                'Há ataques sem nome (não renomeados)!',
            Support: 'Apoio',
            Fetch: 'Buscar',
            Overview: 'Visão geral',
            Village: 'Aldeia',
            'Start time': 'Início',
            'End time': 'Fim',
            Player: 'Jogador',
            'Attack type': 'Tipo de ataque',
            'Origin village': 'Aldeia de origem',
            'Destination village': 'Aldeia de destino',
            'No incoming found that could fulfill all the criteria!':
                'Nenhum ataque atende a todos os critérios!',
            All: 'Todos',
            'Mark Duplicates': 'Marcar repetidos',
            'Backtime Finder': 'Achar backtime',
            'No returning commands found!':
                'Nenhum comando de retorno encontrado!',
            'No backtime was found!': 'Nenhum backtime encontrado!',
            'Return Time': 'Hora do retorno',
            'Landing Time': 'Hora da chegada',
            Gap: 'Intervalo',
            Type: 'Tipo',
            Nuke: 'Ataque forte',
            'Fang/Fake': 'Fake / pequeno',
            'Error fetching incomings page!':
                'Erro ao carregar a página de ataques!',
            'Database updated!': 'Banco de dados atualizado!',
        },
    },
    allowedMarkets: [],
    allowedScreens: ['overview_villages'],
    allowedModes: ['incomings'],
    isDebug: DEBUG,
    enableCountApi: true,
};

window.twSDK = {
    // variables
    scriptData: {},
    translations: {},
    allowedMarkets: [],
    allowedScreens: [],
    allowedModes: [],
    enableCountApi: true,
    isDebug: false,
    isMobile: jQuery('#mobileHeader').length > 0,
    delayBetweenRequests: 200,
    // helper variables
    market: game_data.market,
    units: game_data.units,
    village: game_data.village,
    buildings: game_data.village.buildings,
    sitterId: game_data.player.sitter > 0 ? `&t=${game_data.player.id}` : '',
    coordsRegex: /\d{1,3}\|\d{1,3}/g,
    dateTimeMatch:
        /(?:[A-Z][a-z]{2}\s+\d{1,2},\s*\d{0,4}\s+|today\s+at\s+|tomorrow\s+at\s+)\d{1,2}:\d{2}:\d{2}:?\.?\d{0,3}/,
    worldInfoInterface: '/interface.php?func=get_config',
    unitInfoInterface: '/interface.php?func=get_unit_info',
    buildingInfoInterface: '/interface.php?func=get_building_info',
    worldDataVillages: '/map/village.txt',
    worldDataPlayers: '/map/player.txt',
    worldDataTribes: '/map/ally.txt',
    worldDataConquests: '/map/conquer_extended.txt',
    // game constants
    buildingsList: [
        'main',
        'barracks',
        'stable',
        'garage',
        'church',
        'church_f',
        'watchtower',
        'snob',
        'smith',
        'place',
        'statue',
        'market',
        'wood',
        'stone',
        'iron',
        'farm',
        'storage',
        'hide',
        'wall',
    ],
    // https://help.tribalwars.net/wiki/Points
    buildingPoints: {
        main: [
            10, 2, 2, 3, 4, 4, 5, 6, 7, 9, 10, 12, 15, 18, 21, 26, 31, 37, 44,
            53, 64, 77, 92, 110, 133, 159, 191, 229, 274, 330,
        ],
        barracks: [
            16, 3, 4, 5, 5, 7, 8, 9, 12, 14, 16, 20, 24, 28, 34, 42, 49, 59, 71,
            85, 102, 123, 147, 177, 212,
        ],
        stable: [
            20, 4, 5, 6, 6, 9, 10, 12, 14, 17, 21, 25, 29, 36, 43, 51, 62, 74,
            88, 107,
        ],
        garage: [24, 5, 6, 6, 9, 10, 12, 14, 17, 21, 25, 29, 36, 43, 51],
        chuch: [10, 2, 2],
        church_f: [10],
        watchtower: [
            42, 8, 10, 13, 14, 18, 20, 25, 31, 36, 43, 52, 62, 75, 90, 108, 130,
            155, 186, 224,
        ],
        snob: [512],
        smith: [
            19, 4, 4, 6, 6, 8, 10, 11, 14, 16, 20, 23, 28, 34, 41, 49, 58, 71,
            84, 101,
        ],
        place: [0],
        statue: [24],
        market: [
            10, 2, 2, 3, 4, 4, 5, 6, 7, 9, 10, 12, 15, 18, 21, 26, 31, 37, 44,
            53, 64, 77, 92, 110, 133,
        ],
        wood: [
            6, 1, 2, 1, 2, 3, 3, 3, 5, 5, 6, 8, 8, 11, 13, 15, 19, 22, 27, 32,
            38, 46, 55, 66, 80, 95, 115, 137, 165, 198,
        ],
        stone: [
            6, 1, 2, 1, 2, 3, 3, 3, 5, 5, 6, 8, 8, 11, 13, 15, 19, 22, 27, 32,
            38, 46, 55, 66, 80, 95, 115, 137, 165, 198,
        ],
        iron: [
            6, 1, 2, 1, 2, 3, 3, 3, 5, 5, 6, 8, 8, 11, 13, 15, 19, 22, 27, 32,
            38, 46, 55, 66, 80, 95, 115, 137, 165, 198,
        ],
        farm: [
            5, 1, 1, 2, 1, 2, 3, 3, 3, 5, 5, 6, 8, 8, 11, 13, 15, 19, 22, 27,
            32, 38, 46, 55, 66, 80, 95, 115, 137, 165,
        ],
        storage: [
            6, 1, 2, 1, 2, 3, 3, 3, 5, 5, 6, 8, 8, 11, 13, 15, 19, 22, 27, 32,
            38, 46, 55, 66, 80, 95, 115, 137, 165, 198,
        ],
        hide: [5, 1, 1, 2, 1, 2, 3, 3, 3, 5],
        wall: [
            8, 2, 2, 2, 3, 3, 4, 5, 5, 7, 9, 9, 12, 15, 17, 20, 25, 29, 36, 43,
        ],
    },
    unitsFarmSpace: {
        spear: 1,
        sword: 1,
        axe: 1,
        archer: 1,
        spy: 2,
        light: 4,
        marcher: 5,
        heavy: 6,
        ram: 5,
        catapult: 8,
        knight: 10,
        snob: 100,
    },
    // https://help.tribalwars.net/wiki/Timber_camp
    // https://help.tribalwars.net/wiki/Clay_pit
    // https://help.tribalwars.net/wiki/Iron_mine
    resPerHour: {
        0: 2,
        1: 30,
        2: 35,
        3: 41,
        4: 47,
        5: 55,
        6: 64,
        7: 74,
        8: 86,
        9: 100,
        10: 117,
        11: 136,
        12: 158,
        13: 184,
        14: 214,
        15: 249,
        16: 289,
        17: 337,
        18: 391,
        19: 455,
        20: 530,
        21: 616,
        22: 717,
        23: 833,
        24: 969,
        25: 1127,
        26: 1311,
        27: 1525,
        28: 1774,
        29: 2063,
        30: 2400,
    },
    watchtowerLevels: [
        1.1, 1.3, 1.5, 1.7, 2, 2.3, 2.6, 3, 3.4, 3.9, 4.4, 5.1, 5.8, 6.7, 7.6,
        8.7, 10, 11.5, 13.1, 15,
    ],

    // internal methods
    _initDebug: function () {
        const scriptInfo = this.scriptInfo();
        console.debug(`${scriptInfo} It works 🚀!`);
        console.debug(`${scriptInfo} HELP:`, this.scriptData.helpLink);
        if (this.isDebug) {
            console.debug(`${scriptInfo} Market:`, game_data.market);
            console.debug(`${scriptInfo} World:`, game_data.world);
            console.debug(`${scriptInfo} Screen:`, game_data.screen);
            console.debug(
                `${scriptInfo} Game Version:`,
                game_data.majorVersion
            );
            console.debug(`${scriptInfo} Game Build:`, game_data.version);
            console.debug(`${scriptInfo} Locale:`, game_data.locale);
            console.debug(
                `${scriptInfo} PA:`,
                game_data.features.Premium.active
            );
            console.debug(
                `${scriptInfo} LA:`,
                game_data.features.FarmAssistent.active
            );
            console.debug(
                `${scriptInfo} AM:`,
                game_data.features.AccountManager.active
            );
        }
    },

    // public methods
    addGlobalStyle: function () {
        return `
            /* Table Styling */
            .ra-table-container { overflow-y: auto; overflow-x: hidden; height: auto; max-height: 400px; }
            .ra-table th { font-size: 14px; }
            .ra-table th label { margin: 0; padding: 0; }
            .ra-table th,
            .ra-table td { padding: 5px; text-align: center; }
            .ra-table td a { word-break: break-all; }
            .ra-table a:focus { color: blue; }
            .ra-table a.btn:focus { color: #fff; }
            .ra-table tr:nth-of-type(2n) td { background-color: #f0e2be }
            .ra-table tr:nth-of-type(2n+1) td { background-color: #fff5da; }

            .ra-table-v2 th,
            .ra-table-v2 td { text-align: left; }

            .ra-table-v3 { border: 2px solid #bd9c5a; }
            .ra-table-v3 th,
            .ra-table-v3 td { border-collapse: separate; border: 1px solid #bd9c5a; text-align: left; }

            /* Inputs */
            .ra-textarea { width: 100%; height: 80px; resize: none; }

            /* Popup */
            .ra-popup-content { width: 360px; }
            .ra-popup-content * { box-sizing: border-box; }
            .ra-popup-content input[type="text"] { padding: 3px; width: 100%; }
            .ra-popup-content .btn-confirm-yes { padding: 3px !important; }
            .ra-popup-content label { display: block; margin-bottom: 5px; font-weight: 600; }
            .ra-popup-content > div { margin-bottom: 15px; }
            .ra-popup-content > div:last-child { margin-bottom: 0 !important; }
            .ra-popup-content textarea { width: 100%; height: 100px; resize: none; }

            /* Elements */
            .ra-details { display: block; margin-bottom: 8px; border: 1px solid #603000; padding: 8px; border-radius: 4px; }
            .ra-details summary { font-weight: 600; cursor: pointer; }
            .ra-details p { margin: 10px 0 0 0; padding: 0; }

            /* Helpers */
            .ra-pa5 { padding: 5px !important; }
            .ra-mt15 { margin-top: 15px !important; }
            .ra-mb10 { margin-bottom: 10px !important; }
            .ra-mb15 { margin-bottom: 15px !important; }
            .ra-tal { text-align: left !important; }
            .ra-tac { text-align: center !important; }
            .ra-tar { text-align: right !important; }

            /* RESPONSIVE */
            @media (max-width: 480px) {
                .ra-fixed-widget {
                    position: relative !important;
                    top: 0;
                    left: 0;
                    display: block;
                    width: auto;
                    height: auto;
                    z-index: 1;
                }

                .ra-box-widget {
                    position: relative;
                    display: block;
                    box-sizing: border-box;
                    width: 97%;
                    height: auto;
                    margin: 10px auto;
                }

                .ra-table {
                    border-collapse: collapse !important;
                }

                .custom-close-button { display: none; }
                .ra-fixed-widget h3 { margin-bottom: 15px; }
                .ra-popup-content { width: 100%; }
            }
        `;
    },
    addScriptToQuickbar: function (name, script, callback) {
        let scriptData = `hotkey=&name=${name}&href=${encodeURI(script)}`;
        let action =
            '/game.php?screen=settings&mode=quickbar_edit&action=quickbar_edit&';

        jQuery.ajax({
            url: action,
            type: 'POST',
            data: scriptData + `&h=${csrf_token}`,
            success: function () {
                if (typeof callback === 'function') {
                    callback();
                }
            },
        });
    },
    arraysIntersection: function () {
        var result = [];
        var lists;

        if (arguments.length === 1) {
            lists = arguments[0];
        } else {
            lists = arguments;
        }

        for (var i = 0; i < lists.length; i++) {
            var currentList = lists[i];
            for (var y = 0; y < currentList.length; y++) {
                var currentValue = currentList[y];
                if (result.indexOf(currentValue) === -1) {
                    var existsInAll = true;
                    for (var x = 0; x < lists.length; x++) {
                        if (lists[x].indexOf(currentValue) === -1) {
                            existsInAll = false;
                            break;
                        }
                    }
                    if (existsInAll) {
                        result.push(currentValue);
                    }
                }
            }
        }
        return result;
    },
    buildUnitsPicker: function (
        selectedUnits = [],
        unitsToIgnore,
        type = 'checkbox'
    ) {
        let unitsTable = ``;

        let thUnits = ``;
        let tableRow = ``;

        game_data.units.forEach((unit) => {
            if (!unitsToIgnore.includes(unit)) {
                let checked = '';
                if (selectedUnits.includes(unit)) {
                    checked = `checked`;
                }

                thUnits += `
                    <th class="ra-tac">
                        <label for="unit_${unit}">
                            <img src="/graphic/unit/unit_${unit}.png">
                        </label>
                    </th>
                `;

                tableRow += `
                    <td class="ra-tac">
                        <input name="ra_chosen_units" type="${type}" ${checked} id="unit_${unit}" class="ra-unit-selector" value="${unit}" />
                    </td>
                `;
            }
        });

        unitsTable = `
            <table class="ra-table ra-table-v2" width="100%" id="raUnitSelector">
                <thead>
                    <tr>
                        ${thUnits}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        ${tableRow}
                    </tr>
                </tbody>
            </table>
        `;

        return unitsTable;
    },
    calculateCoinsNeededForNthNoble: function (noble) {
        return (noble * noble + noble) / 2;
    },
    calculateDistanceFromCurrentVillage: function (coord) {
        const x1 = game_data.village.x;
        const y1 = game_data.village.y;
        const [x2, y2] = coord.split('|');
        const deltaX = Math.abs(x1 - x2);
        const deltaY = Math.abs(y1 - y2);
        return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    },
    calculateDistance: function (from, to) {
        const [x1, y1] = from.split('|');
        const [x2, y2] = to.split('|');
        const deltaX = Math.abs(x1 - x2);
        const deltaY = Math.abs(y1 - y2);
        return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    },
    calculatePercentages: function (amount, total) {
        if (amount === undefined) amount = 0;
        return parseFloat((amount / total) * 100).toFixed(2);
    },
    calculateTimesByDistance: async function (distance) {
        const _self = this;

        const times = [];
        const travelTimes = [];

        const unitInfo = await _self.getWorldUnitInfo();
        const worldConfig = await _self.getWorldConfig();

        for (let [key, value] of Object.entries(unitInfo.config)) {
            times.push(value.speed);
        }

        const { speed, unit_speed } = worldConfig.config;

        times.forEach((time) => {
            let travelTime = Math.round(
                (distance * time * 60) / speed / unit_speed
            );
            travelTime = _self.secondsToHms(travelTime);
            travelTimes.push(travelTime);
        });

        return travelTimes;
    },
    checkValidLocation: function (type) {
        switch (type) {
            case 'screen':
                return this.allowedScreens.includes(
                    this.getParameterByName('screen')
                );
            case 'mode':
                return this.allowedModes.includes(
                    this.getParameterByName('mode')
                );
            default:
                return false;
        }
    },
    checkValidMarket: function () {
        if (this.market === 'yy') return true;
        return this.allowedMarkets.includes(this.market);
    },
    cleanString: function (string) {
        try {
            return decodeURIComponent(string).replace(/\+/g, ' ');
        } catch (error) {
            console.error(error, string);
            return string;
        }
    },
    copyToClipboard: function (string) {
        navigator.clipboard.writeText(string);
    },
    createUUID: function () {
        return crypto.randomUUID();
    },
    csvToArray: function (strData, strDelimiter = ',') {
        var objPattern = new RegExp(
            '(\\' +
                strDelimiter +
                '|\\r?\\n|\\r|^)' +
                '(?:"([^"]*(?:""[^"]*)*)"|' +
                '([^"\\' +
                strDelimiter +
                '\\r\\n]*))',
            'gi'
        );
        var arrData = [[]];
        var arrMatches = null;
        while ((arrMatches = objPattern.exec(strData))) {
            var strMatchedDelimiter = arrMatches[1];
            if (
                strMatchedDelimiter.length &&
                strMatchedDelimiter !== strDelimiter
            ) {
                arrData.push([]);
            }
            var strMatchedValue;

            if (arrMatches[2]) {
                strMatchedValue = arrMatches[2].replace(
                    new RegExp('""', 'g'),
                    '"'
                );
            } else {
                strMatchedValue = arrMatches[3];
            }
            arrData[arrData.length - 1].push(strMatchedValue);
        }
        return arrData;
    },
    decryptAccountManangerTemplate: function (exportedTemplate) {
        const buildings = [];

        const binaryString = atob(exportedTemplate);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        const payloadLength = bytes[0] + bytes[1] * 256;
        if (payloadLength <= bytes.length - 2) {
            const payload = bytes.slice(2, 2 + payloadLength);
            for (let i = 0; i < payload.length; i += 2) {
                const buildingId = payload[i];
                const buildingLevel = payload[i + 1];
                if (this.buildingsList[buildingId]) {
                    buildings.push({
                        id: this.buildingsList[buildingId],
                        upgrade: `+${buildingLevel}`,
                    });
                }
            }

            return buildings;
        }
    },
    filterVillagesByPlayerIds: function (playerIds, villages) {
        const playerVillages = [];
        villages.forEach((village) => {
            if (playerIds.includes(parseInt(village[4]))) {
                const coordinate = village[2] + '|' + village[3];
                playerVillages.push(coordinate);
            }
        });
        return playerVillages;
    },
    formatAsNumber: function (number) {
        return parseInt(number).toLocaleString('de');
    },
    formatDateTime: function (dateTime) {
        dateTime = new Date(dateTime);
        return (
            this.zeroPad(dateTime.getDate(), 2) +
            '/' +
            this.zeroPad(dateTime.getMonth() + 1, 2) +
            '/' +
            dateTime.getFullYear() +
            ' ' +
            this.zeroPad(dateTime.getHours(), 2) +
            ':' +
            this.zeroPad(dateTime.getMinutes(), 2) +
            ':' +
            this.zeroPad(dateTime.getSeconds(), 2)
        );
    },
    frequencyCounter: function (array) {
        return array.reduce(function (acc, curr) {
            if (typeof acc[curr] == 'undefined') {
                acc[curr] = 1;
            } else {
                acc[curr] += 1;
            }
            return acc;
        }, {});
    },
    generateRandomCoordinates: function () {
        const x = Math.floor(Math.random() * 1000);
        const y = Math.floor(Math.random() * 1000);
        return `${x}|${y}`;
    },
    getAll: function (
        urls, // array of URLs
        onLoad, // called when any URL is loaded, params (index, data)
        onDone, // called when all URLs successfully loaded, no params
        onError // called when a URL load fails or if onLoad throws an exception, params (error)
    ) {
        var numDone = 0;
        var lastRequestTime = 0;
        var minWaitTime = this.delayBetweenRequests; // ms between requests
        loadNext();
        function loadNext() {
            if (numDone == urls.length) {
                onDone();
                return;
            }

            let now = Date.now();
            let timeElapsed = now - lastRequestTime;
            if (timeElapsed < minWaitTime) {
                let timeRemaining = minWaitTime - timeElapsed;
                setTimeout(loadNext, timeRemaining);
                return;
            }
            lastRequestTime = now;
            jQuery
                .get(urls[numDone])
                .done((data) => {
                    try {
                        onLoad(numDone, data);
                        ++numDone;
                        loadNext();
                    } catch (e) {
                        onError(e);
                    }
                })
                .fail((xhr) => {
                    onError(xhr);
                });
        }
    },
    getBuildingsInfo: async function () {
        const TIME_INTERVAL = 60 * 60 * 1000 * 24 * 365; // fetch config only once since they don't change
        const LAST_UPDATED_TIME =
            localStorage.getItem('buildings_info_last_updated') ?? 0;
        let buildingsInfo = [];

        if (LAST_UPDATED_TIME !== null) {
            if (Date.parse(new Date()) >= LAST_UPDATED_TIME + TIME_INTERVAL) {
                const response = await jQuery.ajax({
                    url: this.buildingInfoInterface,
                });
                buildingsInfo = this.xml2json(jQuery(response));
                localStorage.setItem(
                    'buildings_info',
                    JSON.stringify(buildingsInfo)
                );
                localStorage.setItem(
                    'buildings_info_last_updated',
                    Date.parse(new Date())
                );
            } else {
                buildingsInfo = JSON.parse(
                    localStorage.getItem('buildings_info')
                );
            }
        } else {
            const response = await jQuery.ajax({
                url: this.buildingInfoInterface,
            });
            buildingsInfo = this.xml2json(jQuery(response));
            localStorage.setItem('buildings_info', JSON.stringify(unitInfo));
            localStorage.setItem(
                'buildings_info_last_updated',
                Date.parse(new Date())
            );
        }

        return buildingsInfo;
    },
    getContinentByCoord: function (coord) {
        let [x, y] = Array.from(coord.split('|')).map((e) => parseInt(e));
        for (let i = 0; i < 1000; i += 100) {
            //x axes
            for (let j = 0; j < 1000; j += 100) {
                //y axes
                if (i >= x && x < i + 100 && j >= y && y < j + 100) {
                    let nr_continent =
                        parseInt(y / 100) + '' + parseInt(x / 100);
                    return nr_continent;
                }
            }
        }
    },
    getContinentsFromCoordinates: function (coordinates) {
        let continents = [];

        coordinates.forEach((coord) => {
            const continent = twSDK.getContinentByCoord(coord);
            continents.push(continent);
        });

        return [...new Set(continents)];
    },
    getCoordFromString: function (string) {
        if (!string) return [];
        return string.match(this.coordsRegex)[0];
    },
    getContinentSectorField: function (coordinate) {
        const continent = this.getContinentByCoord(coordinate);
        let [coordX, coordY] = coordinate.split('|');

        let tempX = Number(coordX);
        let tempY = Number(coordY);

        //==== sector ====
        if (tempX >= 100) tempX = Number(String(coordX).substring(1));
        if (tempY >= 100) tempY = Number(String(coordY).substring(1));

        let xPos = Math.floor(tempX / 5);
        let yPos = Math.floor(tempY / 5);
        let sector = yPos * 20 + xPos;

        //==== field ====
        if (tempX >= 10) tempX = Number(String(tempX).substring(1));
        if (tempY >= 10) tempY = Number(String(tempY).substring(1));

        if (tempX >= 5) tempX = tempX - 5;
        if (tempY >= 5) tempY = tempY - 5;
        let field = tempY * 5 + tempX;

        let name = continent + ':' + sector + ':' + field;

        return name;
    },
    getDestinationCoordinates: function (config, tribes, players, villages) {
        const {
            playersInput,
            tribesInput,
            continents,
            minCoord,
            maxCoord,
            distCenter,
            center,
            excludedPlayers,
            enable20To1Limit,
            minPoints,
            maxPoints,
            selectiveRandomConfig,
        } = config;

        // get target coordinates
        const chosenPlayers = playersInput.split(',');
        const chosenTribes = tribesInput.split(',');

        const chosenPlayerIds = twSDK.getEntityIdsByArrayIndex(
            chosenPlayers,
            players,
            1
        );
        const chosenTribeIds = twSDK.getEntityIdsByArrayIndex(
            chosenTribes,
            tribes,
            2
        );

        const tribePlayers = twSDK.getTribeMembersById(chosenTribeIds, players);

        const mergedPlayersList = [...tribePlayers, ...chosenPlayerIds];
        let uniquePlayersList = [...new Set(mergedPlayersList)];

        const chosenExcludedPlayers = excludedPlayers.split(',');
        if (chosenExcludedPlayers.length > 0) {
            const excludedPlayersIds = twSDK.getEntityIdsByArrayIndex(
                chosenExcludedPlayers,
                players,
                1
            );
            excludedPlayersIds.forEach((item) => {
                uniquePlayersList = uniquePlayersList.filter(
                    (player) => player !== item
                );
            });
        }

        // filter by 20:1 rule
        if (enable20To1Limit) {
            let uniquePlayersListArray = [];
            uniquePlayersList.forEach((playerId) => {
                players.forEach((player) => {
                    if (parseInt(player[0]) === playerId) {
                        uniquePlayersListArray.push(player);
                    }
                });
            });

            const playersNotBiggerThen20Times = uniquePlayersListArray.filter(
                (player) => {
                    return (
                        parseInt(player[4]) <=
                        parseInt(game_data.player.points) * 20
                    );
                }
            );

            uniquePlayersList = playersNotBiggerThen20Times.map((player) =>
                parseInt(player[0])
            );
        }

        let coordinatesArray = twSDK.filterVillagesByPlayerIds(
            uniquePlayersList,
            villages
        );

        // filter by min and max village points
        if (minPoints || maxPoints) {
            let filteredCoordinatesArray = [];

            coordinatesArray.forEach((coordinate) => {
                villages.forEach((village) => {
                    const villageCoordinate = village[2] + '|' + village[3];
                    if (villageCoordinate === coordinate) {
                        filteredCoordinatesArray.push(village);
                    }
                });
            });

            filteredCoordinatesArray = filteredCoordinatesArray.filter(
                (village) => {
                    const villagePoints = parseInt(village[5]);
                    const minPointsNumber = parseInt(minPoints) || 26;
                    const maxPointsNumber = parseInt(maxPoints) || 12124;
                    if (
                        villagePoints > minPointsNumber &&
                        villagePoints < maxPointsNumber
                    ) {
                        return village;
                    }
                }
            );

            coordinatesArray = filteredCoordinatesArray.map(
                (village) => village[2] + '|' + village[3]
            );
        }

        // filter coordinates by continent
        if (continents.length) {
            let chosenContinentsArray = continents.split(',');
            chosenContinentsArray = chosenContinentsArray.map((item) =>
                item.trim()
            );

            const availableContinents =
                twSDK.getContinentsFromCoordinates(coordinatesArray);
            const filteredVillagesByContinent =
                twSDK.getFilteredVillagesByContinent(
                    coordinatesArray,
                    availableContinents
                );

            const isUserInputValid = chosenContinentsArray.every((item) =>
                availableContinents.includes(item)
            );

            if (isUserInputValid) {
                coordinatesArray = chosenContinentsArray
                    .map((continent) => {
                        if (continent.length && $.isNumeric(continent)) {
                            return [...filteredVillagesByContinent[continent]];
                        } else {
                            return;
                        }
                    })
                    .flat();
            } else {
                return [];
            }
        }

        // filter coordinates by a bounding box of coordinates
        if (minCoord.length && maxCoord.length) {
            const raMinCoordCheck = minCoord.match(twSDK.coordsRegex);
            const raMaxCoordCheck = maxCoord.match(twSDK.coordsRegex);

            if (raMinCoordCheck !== null && raMaxCoordCheck !== null) {
                const [minX, minY] = raMinCoordCheck[0].split('|');
                const [maxX, maxY] = raMaxCoordCheck[0].split('|');

                coordinatesArray = [...coordinatesArray].filter(
                    (coordinate) => {
                        const [x, y] = coordinate.split('|');
                        if (minX <= x && x <= maxX && minY <= y && y <= maxY) {
                            return coordinate;
                        }
                    }
                );
            } else {
                return [];
            }
        }

        // filter by radius
        if (distCenter.length && center.length) {
            if (!$.isNumeric(distCenter)) distCenter = 0;
            const raCenterCheck = center.match(twSDK.coordsRegex);

            if (distCenter !== 0 && raCenterCheck !== null) {
                let coordinatesArrayWithDistance = [];
                coordinatesArray.forEach((coordinate) => {
                    const distance = twSDK.calculateDistance(
                        raCenterCheck[0],
                        coordinate
                    );
                    coordinatesArrayWithDistance.push({
                        coord: coordinate,
                        distance: distance,
                    });
                });

                coordinatesArrayWithDistance =
                    coordinatesArrayWithDistance.filter((item) => {
                        return (
                            parseFloat(item.distance) <= parseFloat(distCenter)
                        );
                    });

                coordinatesArray = coordinatesArrayWithDistance.map(
                    (item) => item.coord
                );
            } else {
                return [];
            }
        }

        // apply multiplier
        if (selectiveRandomConfig) {
            const selectiveRandomizer = selectiveRandomConfig.split(';');

            const makeRepeated = (arr, repeats) =>
                Array.from({ length: repeats }, () => arr).flat();
            const multipliedCoordinatesArray = [];

            selectiveRandomizer.forEach((item) => {
                const [playerName, distribution] = item.split(':');
                if (distribution > 1) {
                    players.forEach((player) => {
                        if (
                            twSDK.cleanString(player[1]) ===
                            twSDK.cleanString(playerName)
                        ) {
                            let playerVillages =
                                twSDK.filterVillagesByPlayerIds(
                                    [parseInt(player[0])],
                                    villages
                                );
                            const flattenedPlayerVillagesArray = makeRepeated(
                                playerVillages,
                                distribution
                            );
                            multipliedCoordinatesArray.push(
                                flattenedPlayerVillagesArray
                            );
                        }
                    });
                }
            });

            coordinatesArray.push(...multipliedCoordinatesArray.flat());
        }

        return coordinatesArray;
    },
    getEntityIdsByArrayIndex: function (chosenItems, items, index) {
        const itemIds = [];
        chosenItems.forEach((chosenItem) => {
            items.forEach((item) => {
                if (
                    twSDK.cleanString(item[index]) ===
                    twSDK.cleanString(chosenItem)
                ) {
                    return itemIds.push(parseInt(item[0]));
                }
            });
        });
        return itemIds;
    },
    getFilteredVillagesByContinent: function (
        playerVillagesCoords,
        continents
    ) {
        let coords = [...playerVillagesCoords];
        let filteredVillagesByContinent = [];

        coords.forEach((coord) => {
            continents.forEach((continent) => {
                let currentVillageContinent = twSDK.getContinentByCoord(coord);
                if (currentVillageContinent === continent) {
                    filteredVillagesByContinent.push({
                        continent: continent,
                        coords: coord,
                    });
                }
            });
        });

        return twSDK.groupArrayByProperty(
            filteredVillagesByContinent,
            'continent',
            'coords'
        );
    },
    getGameFeatures: function () {
        const { Premium, FarmAssistent, AccountManager } = game_data.features;
        const isPA = Premium.active;
        const isLA = FarmAssistent.active;
        const isAM = AccountManager.active;
        return { isPA, isLA, isAM };
    },
    getKeyByValue: function (object, value) {
        return Object.keys(object).find((key) => object[key] === value);
    },
    getLandingTimeFromArrivesIn: function (arrivesIn) {
        const currentServerTime = twSDK.getServerDateTimeObject();
        const [hours, minutes, seconds] = arrivesIn.split(':');
        const totalSeconds = +hours * 3600 + +minutes * 60 + +seconds;
        const arrivalDateTime = new Date(
            currentServerTime.getTime() + totalSeconds * 1000
        );
        return arrivalDateTime;
    },
    getLastCoordFromString: function (string) {
        if (!string) return [];
        const regex = this.coordsRegex;
        let match;
        let lastMatch;
        while ((match = regex.exec(string)) !== null) {
            lastMatch = match;
        }
        return lastMatch ? lastMatch[0] : [];
    },
    getPagesToFetch: function () {
        let list_pages = [];

        const currentPage = twSDK.getParameterByName('page');
        if (currentPage == '-1') return [];

        if (
            document
                .getElementsByClassName('vis')[1]
                .getElementsByTagName('select').length > 0
        ) {
            Array.from(
                document
                    .getElementsByClassName('vis')[1]
                    .getElementsByTagName('select')[0]
            ).forEach(function (item) {
                list_pages.push(item.value);
            });
            list_pages.pop();
        } else if (
            document.getElementsByClassName('paged-nav-item').length > 0
        ) {
            let nr = 0;
            Array.from(
                document.getElementsByClassName('paged-nav-item')
            ).forEach(function (item) {
                let current = item.href;
                current = current.split('page=')[0] + 'page=' + nr;
                nr++;
                list_pages.push(current);
            });
        } else {
            let current_link = window.location.href;
            list_pages.push(current_link);
        }
        list_pages.shift();

        return list_pages;
    },
    getParameterByName: function (name, url = window.location.href) {
        return new URL(url).searchParams.get(name);
    },
    getRelativeImagePath: function (url) {
        const urlParts = url.split('/');
        return `/${urlParts[5]}/${urlParts[6]}/${urlParts[7]}`;
    },
    getServerDateTimeObject: function () {
        const formattedTime = this.getServerDateTime();
        return new Date(formattedTime);
    },
    getServerDateTime: function () {
        const serverTime = jQuery('#serverTime').text();
        const serverDate = jQuery('#serverDate').text();
        const [day, month, year] = serverDate.split('/');
        const serverTimeFormatted =
            year + '-' + month + '-' + day + ' ' + serverTime;
        return serverTimeFormatted;
    },
    getTimeFromString: function (timeLand) {
        let dateLand = '';
        let serverDate = document
            .getElementById('serverDate')
            .innerText.split('/');

        let TIME_PATTERNS = {
            today: 'today at %s',
            tomorrow: 'tomorrow at %s',
            later: 'on %1 at %2',
        };

        if (window.lang) {
            TIME_PATTERNS = {
                today: window.lang['aea2b0aa9ae1534226518faaefffdaad'],
                tomorrow: window.lang['57d28d1b211fddbb7a499ead5bf23079'],
                later: window.lang['0cb274c906d622fa8ce524bcfbb7552d'],
            };
        }

        let todayPattern = new RegExp(
            TIME_PATTERNS.today.replace('%s', '([\\d+|:]+)')
        ).exec(timeLand);
        let tomorrowPattern = new RegExp(
            TIME_PATTERNS.tomorrow.replace('%s', '([\\d+|:]+)')
        ).exec(timeLand);
        let laterDatePattern = new RegExp(
            TIME_PATTERNS.later
                .replace('%1', '([\\d+|\\.]+)')
                .replace('%2', '([\\d+|:]+)')
        ).exec(timeLand);

        if (todayPattern !== null) {
            // today
            dateLand =
                serverDate[0] +
                '/' +
                serverDate[1] +
                '/' +
                serverDate[2] +
                ' ' +
                timeLand.match(/\d+:\d+:\d+:\d+/)[0];
        } else if (tomorrowPattern !== null) {
            // tomorrow
            let tomorrowDate = new Date(
                serverDate[1] + '/' + serverDate[0] + '/' + serverDate[2]
            );
            tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            dateLand =
                ('0' + tomorrowDate.getDate()).slice(-2) +
                '/' +
                ('0' + (tomorrowDate.getMonth() + 1)).slice(-2) +
                '/' +
                tomorrowDate.getFullYear() +
                ' ' +
                timeLand.match(/\d+:\d+:\d+:\d+/)[0];
        } else {
            // on
            let on = timeLand.match(/\d+.\d+/)[0].split('.');
            dateLand =
                on[0] +
                '/' +
                on[1] +
                '/' +
                serverDate[2] +
                ' ' +
                timeLand.match(/\d+:\d+:\d+:\d+/)[0];
        }

        return dateLand;
    },
    getTravelTimeInSecond: function (distance, unitSpeed) {
        let travelTime = distance * unitSpeed * 60;
        if (travelTime % 1 > 0.5) {
            return (travelTime += 1);
        } else {
            return travelTime;
        }
    },
    getTribeMembersById: function (tribeIds, players) {
        const tribeMemberIds = [];
        players.forEach((player) => {
            if (tribeIds.includes(parseInt(player[2]))) {
                tribeMemberIds.push(parseInt(player[0]));
            }
        });
        return tribeMemberIds;
    },
    getTroop: function (unit) {
        return parseInt(
            document.units[unit].parentNode
                .getElementsByTagName('a')[1]
                .innerHTML.match(/\d+/),
            10
        );
    },
    getVillageBuildings: function () {
        const buildings = game_data.village.buildings;
        const villageBuildings = [];

        for (let [key, value] of Object.entries(buildings)) {
            if (value > 0) {
                villageBuildings.push({
                    building: key,
                    level: value,
                });
            }
        }

        return villageBuildings;
    },
    getWorldConfig: async function () {
        const TIME_INTERVAL = 60 * 60 * 1000 * 24 * 7;
        const LAST_UPDATED_TIME =
            localStorage.getItem('world_config_last_updated') ?? 0;
        let worldConfig = [];

        if (LAST_UPDATED_TIME !== null) {
            if (Date.parse(new Date()) >= LAST_UPDATED_TIME + TIME_INTERVAL) {
                const response = await jQuery.ajax({
                    url: this.worldInfoInterface,
                });
                worldConfig = this.xml2json(jQuery(response));
                localStorage.setItem(
                    'world_config',
                    JSON.stringify(worldConfig)
                );
                localStorage.setItem(
                    'world_config_last_updated',
                    Date.parse(new Date())
                );
            } else {
                worldConfig = JSON.parse(localStorage.getItem('world_config'));
            }
        } else {
            const response = await jQuery.ajax({
                url: this.worldInfoInterface,
            });
            worldConfig = this.xml2json(jQuery(response));
            localStorage.setItem('world_config', JSON.stringify(unitInfo));
            localStorage.setItem(
                'world_config_last_updated',
                Date.parse(new Date())
            );
        }

        return worldConfig;
    },
    getWorldUnitInfo: async function () {
        const TIME_INTERVAL = 60 * 60 * 1000 * 24 * 7;
        const LAST_UPDATED_TIME =
            localStorage.getItem('units_info_last_updated') ?? 0;
        let unitInfo = [];

        if (LAST_UPDATED_TIME !== null) {
            if (Date.parse(new Date()) >= LAST_UPDATED_TIME + TIME_INTERVAL) {
                const response = await jQuery.ajax({
                    url: this.unitInfoInterface,
                });
                unitInfo = this.xml2json(jQuery(response));
                localStorage.setItem('units_info', JSON.stringify(unitInfo));
                localStorage.setItem(
                    'units_info_last_updated',
                    Date.parse(new Date())
                );
            } else {
                unitInfo = JSON.parse(localStorage.getItem('units_info'));
            }
        } else {
            const response = await jQuery.ajax({
                url: this.unitInfoInterface,
            });
            unitInfo = this.xml2json(jQuery(response));
            localStorage.setItem('units_info', JSON.stringify(unitInfo));
            localStorage.setItem(
                'units_info_last_updated',
                Date.parse(new Date())
            );
        }

        return unitInfo;
    },
    groupArrayByProperty: function (array, property, filter) {
        return array.reduce(function (accumulator, object) {
            // get the value of our object(age in our case) to use for group    the array as the array key
            const key = object[property];
            // if the current value is similar to the key(age) don't accumulate the transformed array and leave it empty
            if (!accumulator[key]) {
                accumulator[key] = [];
            }
            // add the value to the array
            accumulator[key].push(object[filter]);
            // return the transformed array
            return accumulator;
            // Also we also set the initial value of reduce() to an empty object
        }, {});
    },
    isArcherWorld: function () {
        return this.units.includes('archer');
    },
    isChurchWorld: function () {
        return 'church' in this.village.buildings;
    },
    isPaladinWorld: function () {
        return this.units.includes('knight');
    },
    isWatchTowerWorld: function () {
        return 'watchtower' in this.village.buildings;
    },
    loadJS: function (url, callback) {
        let scriptTag = document.createElement('script');
        scriptTag.src = url;
        scriptTag.onload = callback;
        scriptTag.onreadystatechange = callback;
        document.body.appendChild(scriptTag);
    },
    redirectTo: function (location) {
        window.location.assign(game_data.link_base_pure + location);
    },
    removeDuplicateObjectsFromArray: function (array, prop) {
        return array.filter((obj, pos, arr) => {
            return arr.map((mapObj) => mapObj[prop]).indexOf(obj[prop]) === pos;
        });
    },
    renderBoxWidget: function (body, id, mainClass, customStyle) {
        const globalStyle = this.addGlobalStyle();

        const content = `
            <div class="${mainClass} ra-box-widget" id="${id}">
                <div class="${mainClass}-header">
                    <h3>${this.tt(this.scriptData.name)}</h3>
                </div>
                <div class="${mainClass}-body">
                    ${body}
                </div>
                <div class="${mainClass}-footer">
                    <small>
                        <strong>
                            ${this.tt(this.scriptData.name)} ${
            this.scriptData.version
        }
                        </strong> -
                        <a href="${
                            this.scriptData.authorUrl
                        }" target="_blank" rel="noreferrer noopener">
                            ${this.scriptData.author}
                        </a> -
                        <a href="${
                            this.scriptData.helpLink
                        }" target="_blank" rel="noreferrer noopener">
                            ${this.tt('Help')}
                        </a>
                    </small>
                </div>
            </div>
            <style>
                .${mainClass} { position: relative; display: block; width: 100%; height: auto; clear: both; margin: 10px 0 15px; border: 1px solid #603000; box-sizing: border-box; background: #f4e4bc; }
                .${mainClass} * { box-sizing: border-box; }
                .${mainClass} > div { padding: 10px; }
                .${mainClass} .btn-confirm-yes { padding: 3px; }
                .${mainClass}-header { display: flex; align-items: center; justify-content: space-between; background-color: #c1a264 !important; background-image: url(/graphic/screen/tableheader_bg3.png); background-repeat: repeat-x; }
                .${mainClass}-header h3 { margin: 0; padding: 0; line-height: 1; }
                .${mainClass}-body p { font-size: 14px; }
                .${mainClass}-body label { display: block; font-weight: 600; margin-bottom: 6px; }
                
                ${globalStyle}

                /* Custom Style */
                ${customStyle}
            </style>
        `;

        if (jQuery(`#${id}`).length < 1) {
            jQuery('#contentContainer').prepend(content);
            jQuery('#mobileContent').prepend(content);
        } else {
            jQuery(`.${mainClass}-body`).html(body);
        }
    },
    renderFixedWidget: function (
        body,
        id,
        mainClass,
        customStyle,
        width,
        customName = this.scriptData.name
    ) {
        const globalStyle = this.addGlobalStyle();

        const content = `
            <div class="${mainClass} ra-fixed-widget" id="${id}">
                <div class="${mainClass}-header">
                    <h3>${this.tt(customName)}</h3>
                </div>
                <div class="${mainClass}-body">
                    ${body}
                </div>
                <div class="${mainClass}-footer">
                    <small>
                        <strong>
                            ${this.tt(customName)} ${this.scriptData.version}
                        </strong> -
                        <a href="${
                            this.scriptData.authorUrl
                        }" target="_blank" rel="noreferrer noopener">
                            ${this.scriptData.author}
                        </a> -
                        <a href="${
                            this.scriptData.helpLink
                        }" target="_blank" rel="noreferrer noopener">
                            ${this.tt('Help')}
                        </a>
                    </small>
                </div>
                <a class="popup_box_close custom-close-button" href="#">&nbsp;</a>
            </div>
            <style>
                .${mainClass} { position: fixed; top: 10vw; right: 10vw; z-index: 99999; border: 2px solid #7d510f; border-radius: 10px; padding: 10px; width: ${
            width ?? '360px'
        }; overflow-y: auto; padding: 10px; background: #e3d5b3 url('/graphic/index/main_bg.jpg') scroll right top repeat; }
                .${mainClass} * { box-sizing: border-box; }

                ${globalStyle}

                /* Custom Style */
                .custom-close-button { right: 0; top: 0; }
                ${customStyle}
            </style>
        `;

        if (jQuery(`#${id}`).length < 1) {
            if (mobiledevice) {
                jQuery('#content_value').prepend(content);
            } else {
                jQuery('#contentContainer').prepend(content);
                jQuery(`#${id}`).draggable({
                    cancel: '.ra-table, input, textarea, button, select, option',
                });

                jQuery(`#${id} .custom-close-button`).on('click', function (e) {
                    e.preventDefault();
                    jQuery(`#${id}`).remove();
                });
            }
        } else {
            jQuery(`.${mainClass}-body`).html(body);
        }
    },
    scriptInfo: function (scriptData = this.scriptData) {
        return `[${scriptData.name} ${scriptData.version}]`;
    },
    secondsToHms: function (timestamp) {
        const hours = Math.floor(timestamp / 60 / 60);
        const minutes = Math.floor(timestamp / 60) - hours * 60;
        const seconds = timestamp % 60;
        return (
            hours.toString().padStart(2, '0') +
            ':' +
            minutes.toString().padStart(2, '0') +
            ':' +
            seconds.toString().padStart(2, '0')
        );
    },
    setUpdateProgress: function (elementToUpdate, valueToSet) {
        jQuery(elementToUpdate).text(valueToSet);
    },
    sortArrayOfObjectsByKey: function (array, key) {
        return array.sort((a, b) => b[key] - a[key]);
    },
    startProgressBar: function (total) {
        const width = jQuery('#content_value')[0].clientWidth;
        const preloaderContent = `
            <div id="progressbar" class="progress-bar" style="margin-bottom:12px;">
                <span class="count label">0/${total}</span>
                <div id="progress">
                    <span class="count label" style="width: ${width}px;">
                        0/${total}
                    </span>
                </div>
            </div>
        `;

        if (this.isMobile) {
            jQuery('#content_value').eq(0).prepend(preloaderContent);
        } else {
            jQuery('#contentContainer').eq(0).prepend(preloaderContent);
        }
    },
    sumOfArrayItemValues: function (array) {
        return array.reduce((a, b) => a + b, 0);
    },
    randomItemPickerString: function (items, splitter = ' ') {
        const itemsArray = items.split(splitter);
        const chosenIndex = Math.floor(Math.random() * itemsArray.length);
        return itemsArray[chosenIndex];
    },
    randomItemPickerArray: function (items) {
        const chosenIndex = Math.floor(Math.random() * items.length);
        return items[chosenIndex];
    },
    timeAgo: function (seconds) {
        var interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + ' Y';

        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + ' M';

        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + ' D';

        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + ' H';

        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + ' m';

        return Math.floor(seconds) + ' s';
    },
    tt: function (string) {
        // sempre em português do Brasil; se faltar alguma frase, cai para o inglês
        const pt = this.translations['pt_BR'] || {};
        const en = this.translations['en_DK'] || {};
        return pt[string] ?? en[string] ?? string;
    },
    toggleUploadButtonStatus: function (elementToToggle) {
        jQuery(elementToToggle).attr('disabled', (i, v) => !v);
    },
    updateProgress: function (elementToUpate, itemsLength, index) {
        jQuery(elementToUpate).text(`${index}/${itemsLength}`);
    },
    updateProgressBar: function (index, total) {
        jQuery('#progress').css('width', `${((index + 1) / total) * 100}%`);
        jQuery('.count').text(`${index + 1}/${total}`);
        if (index + 1 == total) {
            jQuery('#progressbar').fadeOut(1000);
        }
    },
    xml2json: function ($xml) {
        let data = {};
        const _self = this;
        $.each($xml.children(), function (i) {
            let $this = $(this);
            if ($this.children().length > 0) {
                data[$this.prop('tagName')] = _self.xml2json($this);
            } else {
                data[$this.prop('tagName')] = $.trim($this.text());
            }
        });
        return data;
    },
    worldDataAPI: async function (entity) {
        const TIME_INTERVAL = 60 * 60 * 1000; // fetch data every hour
        const LAST_UPDATED_TIME = localStorage.getItem(
            `${entity}_last_updated`
        );

        // check if entity is allowed and can be fetched
        const allowedEntities = ['village', 'player', 'ally', 'conquer'];
        if (!allowedEntities.includes(entity)) {
            throw new Error(`Entity ${entity} does not exist!`);
        }

        // initial world data
        const worldData = {};

        const dbConfig = {
            village: {
                dbName: 'villagesDb',
                dbTable: 'villages',
                key: 'villageId',
                url: twSDK.worldDataVillages,
            },
            player: {
                dbName: 'playersDb',
                dbTable: 'players',
                key: 'playerId',
                url: twSDK.worldDataPlayers,
            },
            ally: {
                dbName: 'tribesDb',
                dbTable: 'tribes',
                key: 'tribeId',
                url: twSDK.worldDataTribes,
            },
            conquer: {
                dbName: 'conquerDb',
                dbTable: 'conquer',
                key: '',
                url: twSDK.worldDataConquests,
            },
        };

        // Helpers: Fetch entity data and save to localStorage
        const fetchDataAndSave = async () => {
            const DATA_URL = dbConfig[entity].url;

            try {
                // fetch data
                const response = await jQuery.ajax(DATA_URL);
                const data = twSDK.csvToArray(response);
                let responseData = [];

                // prepare data to be saved in db
                switch (entity) {
                    case 'village':
                        responseData = data
                            .filter((item) => {
                                if (item[0] != '') {
                                    return item;
                                }
                            })
                            .map((item) => {
                                return {
                                    villageId: parseInt(item[0]),
                                    villageName: twSDK.cleanString(item[1]),
                                    villageX: item[2],
                                    villageY: item[3],
                                    playerId: parseInt(item[4]),
                                    villagePoints: parseInt(item[5]),
                                    villageType: parseInt(item[6]),
                                };
                            });
                        break;
                    case 'player':
                        responseData = data
                            .filter((item) => {
                                if (item[0] != '') {
                                    return item;
                                }
                            })
                            .map((item) => {
                                return {
                                    playerId: parseInt(item[0]),
                                    playerName: twSDK.cleanString(item[1]),
                                    tribeId: parseInt(item[2]),
                                    villages: parseInt(item[3]),
                                    points: parseInt(item[4]),
                                    rank: parseInt(item[5]),
                                };
                            });
                        break;
                    case 'ally':
                        responseData = data
                            .filter((item) => {
                                if (item[0] != '') {
                                    return item;
                                }
                            })
                            .map((item) => {
                                return {
                                    tribeId: parseInt(item[0]),
                                    tribeName: twSDK.cleanString(item[1]),
                                    tribeTag: twSDK.cleanString(item[2]),
                                    players: parseInt(item[3]),
                                    villages: parseInt(item[4]),
                                    points: parseInt(item[5]),
                                    allPoints: parseInt(item[6]),
                                    rank: parseInt(item[7]),
                                };
                            });
                        break;
                    case 'conquer':
                        responseData = data
                            .filter((item) => {
                                if (item[0] != '') {
                                    return item;
                                }
                            })
                            .map((item) => {
                                return {
                                    villageId: parseInt(item[0]),
                                    unixTimestamp: parseInt(item[1]),
                                    newPlayerId: parseInt(item[2]),
                                    newPlayerId: parseInt(item[3]),
                                    oldTribeId: parseInt(item[4]),
                                    newTribeId: parseInt(item[5]),
                                    villagePoints: parseInt(item[6]),
                                };
                            });
                        break;
                    default:
                        return [];
                }

                // save data in db
                saveToIndexedDbStorage(
                    dbConfig[entity].dbName,
                    dbConfig[entity].dbTable,
                    dbConfig[entity].key,
                    responseData
                );

                // update last updated localStorage item
                localStorage.setItem(
                    `${entity}_last_updated`,
                    Date.parse(new Date())
                );

                return responseData;
            } catch (error) {
                throw Error(`Error fetching ${DATA_URL}`);
            }
        };

        // Helpers: Save to IndexedDb storage
        async function saveToIndexedDbStorage(dbName, table, keyId, data) {
            const dbConnect = indexedDB.open(dbName);

            dbConnect.onupgradeneeded = function () {
                const db = dbConnect.result;
                if (keyId.length) {
                    db.createObjectStore(table, {
                        keyPath: keyId,
                    });
                } else {
                    db.createObjectStore(table, {
                        autoIncrement: true,
                    });
                }
            };

            dbConnect.onsuccess = function () {
                const db = dbConnect.result;
                const transaction = db.transaction(table, 'readwrite');
                const store = transaction.objectStore(table);
                store.clear(); // clean store from items before adding new ones

                data.forEach((item) => {
                    store.put(item);
                });

                UI.SuccessMessage(twSDK.tt('Database updated!'));
            };
        }

        // Helpers: Read all villages from indexedDB
        function getAllData(dbName, table) {
            return new Promise((resolve, reject) => {
                const dbConnect = indexedDB.open(dbName);

                dbConnect.onsuccess = () => {
                    const db = dbConnect.result;

                    const dbQuery = db
                        .transaction(table, 'readwrite')
                        .objectStore(table)
                        .getAll();

                    dbQuery.onsuccess = (event) => {
                        resolve(event.target.result);
                    };

                    dbQuery.onerror = (event) => {
                        reject(event.target.error);
                    };
                };

                dbConnect.onerror = (event) => {
                    reject(event.target.error);
                };
            });
        }

        // Helpers: Transform an array of objects into an array of arrays
        function objectToArray(arrayOfObjects, entity) {
            switch (entity) {
                case 'village':
                    return arrayOfObjects.map((item) => [
                        item.villageId,
                        item.villageName,
                        item.villageX,
                        item.villageY,
                        item.playerId,
                        item.villagePoints,
                        item.villageType,
                    ]);
                case 'player':
                    return arrayOfObjects.map((item) => [
                        item.playerId,
                        item.playerName,
                        item.tribeId,
                        item.villages,
                        item.points,
                        item.rank,
                    ]);
                case 'ally':
                    return arrayOfObjects.map((item) => [
                        item.tribeId,
                        item.tribeName,
                        item.tribeTag,
                        item.players,
                        item.villages,
                        item.points,
                        item.allPoints,
                        item.rank,
                    ]);
                case 'conquer':
                    return arrayOfObjects.map((item) => [
                        item.villageId,
                        item.unixTimestamp,
                        item.newPlayerId,
                        item.newPlayerId,
                        item.oldTribeId,
                        item.newTribeId,
                        item.villagePoints,
                    ]);
                default:
                    return [];
            }
        }

        // decide what to do based on current time and last updated entity time
        if (LAST_UPDATED_TIME !== null) {
            if (
                Date.parse(new Date()) >=
                parseInt(LAST_UPDATED_TIME) + TIME_INTERVAL
            ) {
                worldData[entity] = await fetchDataAndSave();
            } else {
                worldData[entity] = await getAllData(
                    dbConfig[entity].dbName,
                    dbConfig[entity].dbTable
                );
            }
        } else {
            worldData[entity] = await fetchDataAndSave();
        }

        // transform the data so at the end an array of array is returned
        worldData[entity] = objectToArray(worldData[entity], entity);

        return worldData[entity];
    },
    zeroPad: function (num, count) {
        var numZeropad = num + '';
        while (numZeropad.length < count) {
            numZeropad = '0' + numZeropad;
        }
        return numZeropad;
    },

    // initialize library
    init: async function (scriptConfig) {
        const {
            scriptData,
            translations,
            allowedMarkets,
            allowedScreens,
            allowedModes,
            isDebug,
            enableCountApi,
        } = scriptConfig;

        this.scriptData = scriptData;
        this.translations = translations;
        this.allowedMarkets = allowedMarkets;
        this.allowedScreens = allowedScreens;
        this.allowedModes = allowedModes;
        this.enableCountApi = enableCountApi;
        this.isDebug = isDebug;

        twSDK._initDebug();
    },
};

(async function () {
    // Initialize Library
    await twSDK.init(scriptConfig);
    const scriptInfo = twSDK.scriptInfo();
    const isValidScreen = twSDK.checkValidLocation('screen');
    const isValidMode = twSDK.checkValidLocation('mode');
    const gameType = twSDK.getParameterByName('subtype');
    const totalIncomingAttacks = parseInt(game_data.player.incomings);

    const { worldConfig } = await fetchWorldConfig();

    // Entry point
    (async function () {
        // check if there are incomings
        if (!totalIncomingAttacks) {
            UI.InfoMessage(twSDK.tt('It seems like you have no incomings 😀'));
            return;
        }

        // check that we are on the correct screen
        if (isValidScreen && isValidMode && gameType === 'attacks') {
            const pagesToFetch = twSDK.getPagesToFetch();
            if (pagesToFetch.length) {
                twSDK.startProgressBar(pagesToFetch.length);
                await twSDK.getAll(
                    pagesToFetch,
                    function (index, data) {
                        twSDK.updateProgressBar(index, pagesToFetch.length);

                        const htmlDoc = jQuery.parseHTML(data);
                        const incomingRows = jQuery(htmlDoc).find(
                            '#incomings_table tbody tr.nowrap'
                        );
                        jQuery('#incomings_table tbody:last-child').append(
                            incomingRows
                        );
                        jQuery('#incomings_table tbody tr:not(".nowrap"):eq(1)')
                            .detach()
                            .appendTo('#incomings_table tbody:last-child');
                    },
                    function () {
                        initIncomingsOverview();
                    },
                    function (error) {
                        UI.ErrorMessage(twSDK.tt('Error fetching incomings page!'));
                        console.error(`${scriptInfo} Error:`, error);
                    }
                );
            } else {
                initIncomingsOverview();
            }
        } else {
            UI.InfoMessage(twSDK.tt('Redirecting...'));
            twSDK.redirectTo(
                'overview_villages&mode=incomings&subtype=attacks'
            );
        }
    })();

    // Initialize script
    function initIncomingsOverview() {
        const incomings = collectIncomingsList();
        const processedIncomings = processIncomings(incomings);

        // on script initialization events
        onInitHighlightPossibleNobles(processedIncomings);
        onInitFindUntaggedIncomings(processedIncomings);

        // build user interface
        buildUI(processedIncomings);

        // register action handlers
        handleTagIncomings();
        handleOpSpotter(processedIncomings);
        handleFakeFinder(processedIncomings);
        handleToggleCombinations(processedIncomings);
        handleOwnVillageInfo(processedIncomings);
        handleFilterIncomings(processedIncomings);
        handleMarkDuplicates(processedIncomings);
        handleBacktimeFinder(processedIncomings);
    }

    // On script load highlight possible nobles
    function onInitHighlightPossibleNobles(processedIncomings) {
        const { landingTimes, incomingsObject } = processedIncomings;

        let foundPossibleNobleLandingTimes = [];
        let highlighted = 0;

        let attacksGap = worldConfig.config.commands?.attack_gap || 100;
        let maxNobleTravelDistance = worldConfig.config.snob.max_dist;

        landingTimes.forEach((landingTime, index) => {
            const prevLandingTime = landingTimes[index - 1];
            const nextLandingTime = landingTimes[index + 1];

            const currentLandingTimeMs = parseInt(landingTime.split(':')[3]);
            const prevLandingTimeMs = prevLandingTime
                ? parseInt(prevLandingTime.split(':')[3])
                : currentLandingTimeMs;
            const nextLandingTimeMs = nextLandingTime
                ? parseInt(nextLandingTime.split(':')[3])
                : currentLandingTimeMs;

            const timeDiffCurrentNext = Math.abs(
                currentLandingTimeMs - nextLandingTimeMs
            );
            const timeDiffCurrentPrev = Math.abs(
                currentLandingTimeMs - prevLandingTimeMs
            );
            if (
                timeDiffCurrentNext === attacksGap ||
                timeDiffCurrentPrev === attacksGap
            ) {
                foundPossibleNobleLandingTimes.push(landingTime);
            }
        });

        foundPossibleNobleLandingTimes.forEach((possibleNobleLandingTime) => {
            Array.from(incomingsObject.values()).forEach((incoming) => {
                const { id, landingTime, distance } = incoming;
                if (
                    possibleNobleLandingTime === landingTime &&
                    parseFloat(distance) <= parseFloat(maxNobleTravelDistance)
                ) {
                    jQuery(`#incomings_table tr input[name="id_${id}"]`)
                        .parent()
                        .parent()
                        .addClass('ra-possible-noble');
                    highlighted++;
                }
            });
        });

        if (highlighted) {
            UI.SuccessMessage(
                twSDK.tt('Possible nobles have been found and highlighted!')
            );
        }
    }

    // On script load find if there are untagged attacks
    function onInitFindUntaggedIncomings(processedIncomings) {
        setTimeout(() => {
            const { incomingsObject } = processedIncomings;
            let untaggedIncomingsHaveBeenFound = false;

            Array.from(incomingsObject.values()).forEach((incoming) => {
                const { label } = incoming;
                if (label === twSDK.tt('Attack')) {
                    untaggedIncomingsHaveBeenFound = true;
                }
            });

            if (untaggedIncomingsHaveBeenFound) {
                UI.ErrorMessage(
                    twSDK.tt('Untagged incomings have been found!')
                );
            }
        }, 1000);
    }

    // Render: Build the user interface
    function buildUI(processedIncomings) {
        const totalsHtml = buildTotalsHtml(processedIncomings);
        const opSpotterHtml = buildOpSpotterHtml(processedIncomings);
        const actionButtonsHtml = buildActionButtonsHtml();

        const content = `
                <div class="ra-mb15">
                    <div class="ra-flex">
                        <div>
                            ${totalsHtml}
                        </div>
                        <div>
                            ${opSpotterHtml}
                        </div>
                    </div>
                </div>
                <div class="ra-buttons">
                    ${actionButtonsHtml}
                </div>
            `;

        const customStyle = `
                .ra-flex { display: flex; flex-flow: row; gap: 15px; }
                .ra-flex div:nth-of-type(1) { width: 56%; }
                .ra-flex div:nth-of-type(2) { width: 46.5%; }
                .ra-textarea { height: 40px; }
                .ra-attack-types-table td { text-align: center; }
                .ra-op-spotter-chart { display: block; width: 100%; border: 2px solid #bd9c5a; }
                .ra-mr10 { margin-right: 10px; }
                .ra-player-item { display: inline-block; }
                .ra-reset-player-filter { color: #ff0000 !important; }
                .ra-input { display: block; width: 100%; height: auto; line-height: 1; padding: 5px; font-size: 14px; }
                .ra-possible-noble td { background-color: #ffe875 !important; }
                .ra-buttons { display: flex; flex-flow: row wrap; gap: 7px 5px; }

                @media (max-width: 480px) {
                    .ra-flex div:nth-of-type(1) { display: block; width: 100%; }
                    .ra-flex div:nth-of-type(2) { display: none; }
                }
            `;

        twSDK.renderBoxWidget(
            content,
            scriptConfig.scriptData.prefix,
            'ra-incs-overview',
            customStyle
        );
    }

    // Event Handler: Handle tag incomings
    function handleTagIncomings() {
        jQuery('#raMassTagBtn').on('click', function (e) {
            e.preventDefault();

            jQuery('#select_all').click();
            jQuery('[name="label"]').click();
        });

        if (jQuery('#raMassTagBtn').length) {
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopImmediatePropagation();

                    jQuery('#raMassTagBtn').trigger('click');
                }
            });
        }
    }

    // Event Handler: Handle op spotter
    function handleOpSpotter(processedIncomings) {
        jQuery('#raOpSpotterBtn').on('click', function (e) {
            e.preventDefault();

            const { arrivalTimesCount } = processedIncomings;

            const sortedArrivalTimesCount = Object.entries(
                arrivalTimesCount
            ).sort((a, b) => b[1] - a[1]);

            const arrivalTimesTableRowsHtml = sortedArrivalTimesCount
                .map((arrivalTime) => {
                    return `
                            <tr>
                                <td class="ra-tac">
                                    ${arrivalTime[0].substring(
                                        1,
                                        arrivalTime[0].length - 1
                                    )}
                                </td>
                                <td class="ra-tac">
                                    ${arrivalTime[1]}
                                </td>
                            </tr>
                        `;
                })
                .join('');

            const content = `
                    <div class="ra-mb15 ra-table-container">
                        <table class="ra-table ra-table-v3" width="100%">
                            <tbody>
                                ${arrivalTimesTableRowsHtml}
                            </tbody>
                        </table>
                    </div>
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-op-spotter`,
                'ra-incomings-overview-op-spotter',
                '',
                '320px',
                twSDK.tt('OP Spotter')
            );
        });
    }

    // Event Handler: Handle fake finder
    function handleFakeFinder(processedIncomings) {
        jQuery('#raFakeFinderBtn').on('click', function (e) {
            e.preventDefault();

            const content = `
                    <div class="ra-mb15">
                        <textarea class="ra-textarea" id="raFakeFinderCoords"></textarea>
                    </div>
                    <div class="ra-mb15">
                        <a href="javascript:void(0);" class="btn" id="raFakeFinderDoBtn">
                            ${twSDK.tt('Fake Finder')}
                        </a>
                    </div>
                `;

            const customStyle = `
                    .ra-incomings-overview-fake-finder .ra-textarea { height: 80px; }
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-fake-finder`,
                'ra-incomings-overview-fake-finder',
                customStyle,
                '320px',
                twSDK.tt('Fake Finder')
            );

            jQuery('#raFakeFinderDoBtn').on('click', function (e) {
                e.preventDefault();

                const originCoordinates = jQuery('#raFakeFinderCoords')
                    .val()
                    .match(twSDK.coordsRegex);

                if (originCoordinates && originCoordinates.length) {
                    // uncheck incomings
                    jQuery('#incomings_form input:checkbox').prop(
                        'checked',
                        false
                    );

                    const {
                        incomingsGrouppedByAttackingVillages,
                        incomingsObject,
                    } = processedIncomings;

                    const duplicateIncomings = mapToObject(
                        incomingsGrouppedByAttackingVillages
                    );
                    const mappedIncomings = mapToObject(incomingsObject);

                    let affectedRows = 0;

                    originCoordinates.forEach((originCoord) => {
                        Object.entries(duplicateIncomings).forEach(
                            ([coord, incomings]) => {
                                if (originCoord === coord) {
                                    incomings.forEach((incomingId) => {
                                        const { containsNoble, attackType } =
                                            mappedIncomings[incomingId][
                                                'metadata'
                                            ];
                                        if (
                                            !containsNoble &&
                                            attackType !== 'attack_large.webp'
                                        ) {
                                            jQuery(
                                                `#incomings_table tr input[name="id_${incomingId}"]`
                                            ).prop('checked', true);
                                            affectedRows++;
                                        }
                                    });
                                }
                            }
                        );
                    });

                    if (affectedRows > 0) {
                        UI.SuccessMessage(
                            twSDK.tt('Fakes have been found and selected!')
                        );
                    } else {
                        UI.SuccessMessage(
                            twSDK.tt('No fakes have been found!')
                        );
                    }
                } else {
                    UI.ErrorMessage(
                        twSDK.tt('At least one coordinate is required!')
                    );
                }
            });
        });
    }

    // Event Handler: Handle toggle combinations origin/destination villages
    function handleToggleCombinations(processedIncomings) {
        jQuery('#raToggleCombinationsBtn').on('click', function (e) {
            e.preventDefault();

            const { uniqueAttackingVillages, uniqueDestinationVillages } =
                processedIncomings;

            const destinationVillagesHtml = Object.values(
                uniqueDestinationVillages
            )
                .map((destinationVillage) => {
                    return buildCombinationRowHtml(destinationVillage);
                })
                .join('');

            const attackingVillagesHtml = Object.values(uniqueAttackingVillages)
                .map((destinationVillage) => {
                    return buildCombinationRowHtml(destinationVillage);
                })
                .join('');

            const content = `
                    <div class="ra-mb15 ra-table-container">
                        <div class="ra-flex">
                            <div>
                                <table class="ra-table ra-table-v3" width="100%">
                                    <thead>
                                        <tr>
                                            <th colspan="2">
                                                ${twSDK.tt(
                                                    'Destination Villages'
                                                )}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${destinationVillagesHtml}
                                    </tbody>
                                </table>
                            </div>
                            <div>
                                <table class="ra-table ra-table-v3" width="100%">
                                    <thead>
                                        <tr>
                                            <th colspan="2">
                                                ${twSDK.tt('Origin Villages')}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${attackingVillagesHtml}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;

            const customStyle = `
                    .ra-incomings-overview-toggle-combinations .ra-table-v3 th,
                    .ra-incomings-overview-toggle-combinations .ra-table-v3 td { text-align: center; }
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-toggle-combinations`,
                'ra-incomings-overview-toggle-combinations',
                customStyle,
                '540px',
                twSDK.tt('Toggle Combinations')
            );
        });
    }

    // Event Handler: Show own village info
    function handleOwnVillageInfo(processedIncomings) {
        jQuery('#raOwnVillageInfoBtn').on('click', function (e) {
            e.preventDefault();

            const { uniqueDestinationVillages } = processedIncomings;

            const ownVillages = buildOwnVillagesTableHtml(
                uniqueDestinationVillages
            );

            const content = `
                    <div class="ra-mb15 ra-table-container">
                        ${ownVillages}
                    </div>
                `;

            const customStyle = `
                    .ra-own-villages-table th,
                    .ra-own-villages-table td { text-align: center !important; }
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-own-villages-info`,
                'ra-incomings-overview-own-villages-info',
                customStyle,
                '1024px',
                twSDK.tt('Own Village Info')
            );

            jQuery('.ra-fetch-info-btn').on('click', function (e) {
                e.preventDefault();

                const villageId = jQuery(this).attr('data-village-id');

                jQuery
                    .get(
                        game_data.link_base_pure +
                            `map&ajax=map_info&source=${villageId}&target=${villageId}&`
                    )
                    .then((response) => {
                        const { units, buildings, mood, flag } = response;
                        const { wall, farm } = buildings;

                        // collect total troops on village
                        const unitsCounts = [];
                        for (const [key, value] of Object.entries(units)) {
                            unitsCounts.push({
                                unit: key,
                                count:
                                    parseInt(value.count.home) +
                                    parseInt(value.count.foreign),
                            });
                        }

                        const wallLevel = highlightLevel(wall, 'wall');
                        const moodLevel = highlightLevel(mood, 'loyalty');
                        const farmLevel = highlightLevel(farm, 'farm');

                        // set village flag
                        jQuery(
                            `tr.village-id-${villageId} td.village-flag`
                        ).text(flag?.short_desc || 'N/A');

                        // set wall level
                        jQuery(
                            `tr.village-id-${villageId} td.building-loyalty`
                        ).html(moodLevel);
                        jQuery(
                            `tr.village-id-${villageId} td.ra-building-wall`
                        ).html(wallLevel);
                        jQuery(
                            `tr.village-id-${villageId} td.ra-building-farm`
                        ).html(farmLevel);

                        // set troop counts
                        unitsCounts.forEach((item) => {
                            const { unit, count } = item;
                            jQuery(
                                `tr.village-id-${villageId} td.unit-${unit}`
                            ).text(twSDK.formatAsNumber(count));
                        });
                    });
            });
        });
    }

    // Event Handler: Handle filtering incomings
    function handleFilterIncomings(processedIncomings) {
        jQuery('#raFilterIncomingsBtn').on('click', function (e) {
            e.preventDefault();

            const {
                landingTimes,
                uniqueAttackingPlayers,
                uniqueAttackingVillages,
                uniqueDestinationVillages,
                attackTypesFrequency,
            } = processedIncomings;

            const selectPlayerOptionsHtml = uniqueAttackingPlayers
                .map((player) => {
                    const { id, name, count } = player;
                    return `
                            <option value="${id}">${name} (${count})</option>
                        `;
                })
                .join('');
            const selectPlayerHtml = `
                    <select id="raSelectPlayer" class="ra-input">
                        <option value="0">${twSDK.tt('All')}</option>
                        ${selectPlayerOptionsHtml}
                    </select>
                `;

            const selectAttackTypeOptionsHtml = Object.entries(
                attackTypesFrequency
            ).map((attackType) => {
                const attackTypeNames = {
                    snob: 'Nobre',
                    attack_large: 'Ataque grande',
                    attack_medium: 'Ataque médio',
                    attack_small: 'Ataque pequeno',
                    attack: 'Ataque',
                };
                const attackTypeKey = attackType[0].split('.')[0];
                const attackTypeLabel = attackTypeNames[attackTypeKey] || attackTypeKey;
                return `
                        <option value="${attackType[0]}">${attackTypeLabel} (${attackType[1]})</option>
                    `;
            }).join('');
            const selectAttackTypeHtml = `
                    <select id="raSelectAttackType" class="ra-input">
                        <option value="0">${twSDK.tt('All')}</option>
                        ${selectAttackTypeOptionsHtml}
                    </select>
                `;

            const selectOriginVillagesOptionsHtml = uniqueAttackingVillages
                .map((player) => {
                    const { id, coord, count } = player;
                    return `
                            <option value="${coord}">${coord} (${count})</option>
                        `;
                })
                .join('');
            const selectOriginVillageHtml = `
                    <select id="raSelectOriginVillage" class="ra-input">
                        <option value="0">${twSDK.tt('All')}</option>
                        ${selectOriginVillagesOptionsHtml}
                    </select>
                `;

            const selectDestinationVillageOptionsHtml =
                uniqueDestinationVillages
                    .map((player) => {
                        const { coord, count } = player;
                        return `
                                <option value="${coord}">${coord} (${count})</option>
                            `;
                    })
                    .join('');
            const selectDestinationVillageHtml = `
                    <select id="raSelectDestinationVillage" class="ra-input">
                        <option value="0">${twSDK.tt('All')}</option>
                        ${selectDestinationVillageOptionsHtml}
                    </select>
                `;

            const startTime = getDate(landingTimes[0], 'start');
            const endTime = getDate(landingTimes.slice(-1)[0], 'end');

            const content = `
                    <div class="ra-mb15">
                        <div class="ra-grid ra-grid-4">
                            <div>
                                <label for="raSelectPlayer" class="ra-label">
                                    ${twSDK.tt('Player')}
                                </label>
                                ${selectPlayerHtml}
                            </div>
                            <div>
                                <label for="raSelectAttackType" class="ra-label">
                                    ${twSDK.tt('Attack type')}
                                </label>
                                ${selectAttackTypeHtml}
                            </div>
                            <div>
                                <label for="raSelectOriginVillage" class="ra-label">
                                    ${twSDK.tt('Origin village')}
                                </label>
                                ${selectOriginVillageHtml}
                            </div>
                            <div>
                                <label for="raSelectDestinationVillage" class="ra-label">
                                    ${twSDK.tt('Destination village')}
                                </label>
                                ${selectDestinationVillageHtml}
                            </div>
                        </div>
                    </div>
                    <div class="ra-mb15">
                        <div class="ra-grid ra-grid-2">
                            <div>
                                <label for="raStartTime" class="ra-label">
                                    ${twSDK.tt('Start time')}
                                </label>
                                <input type="text" class="ra-input" id="raStartTime" name="raStartTime" value="${startTime}" />
                            </div>
                            <div>
                                <label for="raStartTime" class="ra-label">
                                    ${twSDK.tt('End time')}
                                </label>
                                <input type="text" class="ra-input" id="raEndTime" name="raEndTime" value="${endTime}" />
                            </div>
                        </div>
                    </div>
                    <div class="ra-mb15">
                        <a href="javascript:void(0);" class="btn" id="raFilterIncomingsDoBtn">
                            ${twSDK.tt('Filter Incomings')}
                        </a>
                    </div>
                `;

            const customStyle = `
                    .ra-grid { display: grid; gap: 15px; }
                    .ra-grid-2 { grid-template-columns: 1fr 1fr; }
                    .ra-grid-4 { grid-template-columns: 1fr 1fr 1fr 1fr; }
                    .ra-label { display: block; width: 100%; margin-bottom: 5px; font-weight: 600; }
                    tr.ra-filtered-incoming td { background-color: red !important; }
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-filter-incomings`,
                'ra-incomings-overview-filter-incomings',
                customStyle,
                '768px',
                twSDK.tt('Filter Incomings')
            );

            handleDoFilterIncomings(processedIncomings);
        });
    }

    // Event Handler: Filter the incomings based on user input
    function handleDoFilterIncomings(processedIncomings) {
        jQuery('#raFilterIncomingsDoBtn').on('click', function (e) {
            e.preventDefault();

            jQuery('#incomings_table tr').removeClass('ra-filtered-incoming');

            const chosenPlayer = jQuery('#raSelectPlayer').val();
            const chosenAttackType = jQuery('#raSelectAttackType').val();
            const chosenOriginVillage = jQuery('#raSelectOriginVillage').val();
            const chosenDestinationVillage = jQuery(
                '#raSelectDestinationVillage'
            ).val();
            const chosenStartTime = jQuery('#raStartTime').val();
            const chosenEndTime = jQuery('#raEndTime').val();

            const {
                incomingsGrouppedByPlayer,
                incomingsGrouppedByDestinationVillages,
                incomingsGrouppedByAttackingVillages,
                incomingsGrouppedByType,
                incomingsObject,
                incomingIds,
            } = processedIncomings;

            let incomingsByChosenPlayer = mapToObject(incomingsGrouppedByPlayer)[
                chosenPlayer
            ] ?? [...incomingIds];
            let incomingsForChosenAttackType = mapToObject(incomingsGrouppedByType)[
                chosenAttackType
            ] ?? [...incomingIds];
            let incomingsFromChosenOriginVillage =
                mapToObject(incomingsGrouppedByAttackingVillages)[chosenOriginVillage] ?? [
                    ...incomingIds,
                ];
            let incomingsOnChosenDestinationVillage =
                mapToObject(incomingsGrouppedByDestinationVillages)[
                    chosenDestinationVillage
                ] ?? [...incomingIds];

            let filteredIncomingsByLandingTime = Array.from(incomingsObject.values())
                .filter((incoming) => {
                    const { landingTime } = incoming;
                    const landingTimeObject = new Date(
                        getDate(landingTime, 'full')
                    );
                    const chosenStartTimeObject = new Date(chosenStartTime);
                    const chosenEndTimeObject = new Date(chosenEndTime);

                    if (
                        landingTimeObject >= chosenStartTimeObject &&
                        landingTimeObject <= chosenEndTimeObject
                    ) {
                        return incoming;
                    }
                })
                .map((incoming) => incoming.id);

            const filteredIncomings = twSDK.arraysIntersection(
                incomingsByChosenPlayer,
                incomingsForChosenAttackType,
                incomingsFromChosenOriginVillage,
                incomingsOnChosenDestinationVillage,
                filteredIncomingsByLandingTime
            );

            if (filteredIncomings.length) {
                filteredIncomings.forEach((incomingId) => {
                    jQuery(`#incomings_table tr input[name="id_${incomingId}"]`)
                        .parent()
                        .parent()
                        .addClass('ra-filtered-incoming');
                });
            } else {
                UI.ErrorMessage(
                    twSDK.tt(
                        'No incoming found that could fulfill all the criteria!'
                    )
                );
            }
        });
    }

    // Event Handler: Rename duplicate incomings from same origin village
    function handleMarkDuplicates(processedIncomings) {
        jQuery('#raMarkDuplicatesBtn').on('click', function (e) {
            e.preventDefault();

            const { incomingsObject, incomingsGrouppedByAttackingVillages } =
                processedIncomings;

            const duplicateIncomings = mapToObject(
                incomingsGrouppedByAttackingVillages
            );
            const incomingsMappedObject = mapToObject(incomingsObject);

            const incomingsToBeRenamed = [];

            Object.values(duplicateIncomings).forEach((incomings) => {
                incomings.forEach((incomingId, index) => {
                    let nameOfIncomingCommand =
                        incomingsMappedObject[incomingId].label;
                    nameOfIncomingCommand = nameOfIncomingCommand
                        .split('AS:')[0]
                        .trim();
                    nameOfIncomingCommand = `${nameOfIncomingCommand} AS:${
                        index + 1
                    }/${incomings.length}`;

                    incomingsToBeRenamed.push({
                        id: incomingId,
                        label: nameOfIncomingCommand,
                    });
                });
            });

            incomingsToBeRenamed.forEach((item, index) => {
                setTimeout(function () {
                    index++;
                    const { id, label } = item;
                    jQuery('span.quickedit[data-id="' + id + '"]')
                        .find('.rename-icon')
                        .click();
                    jQuery('span.quickedit[data-id="' + id + '"]')
                        .find('input[type=text]')
                        .val(label);
                    jQuery('span.quickedit[data-id="' + id + '"]')
                        .find('input[type=button]')
                        .click();
                    UI.InfoMessage(`${index}/${incomingsToBeRenamed.length}`);
                }, 160 * index);
            });
        });
    }

    // Event Handler: Find backtimes an enemy player might have sent at you
    function handleBacktimeFinder(processedIncomings) {
        jQuery('#raBacktimeFinderBtn').on('click', async function (e) {
            e.preventDefault();

            const { incomingsObject } = processedIncomings;
            const commands = await fetchCommandsPage();
            const foundBacktimes = [];

            if (!commands.length) {
                UI.InfoMessage(twSDK.tt('No returning commands found!'));
                return;
            }

            commands.forEach((command) => {
                const { origin, returnTime, units, farmSpace } = command;
                Array.from(incomingsObject.values()).forEach((incoming) => {
                    const { landingTime, destination } = incoming;
                    const { coord } = destination;

                    // find villages which are both under and have returning commands
                    // then check for landing time of the incoming attack to be withing RETURN_TIME + BACKTIME_GAPs
                    if (coord === origin) {
                        const landingTimeInt =
                            getLandingTime(landingTime).getTime() / 1000;
                        const returnTimeInt =
                            getLandingTime(returnTime).getTime() / 1000;
                        const gapBetweenTimes = landingTimeInt - returnTimeInt; // seconds

                        if (
                            gapBetweenTimes <= BACKTIME_GAP &&
                            gapBetweenTimes >= 0
                        ) {
                            foundBacktimes.push({
                                landingTime: landingTime,
                                destination: destination,
                                returnTime: returnTime,
                                gapBetweenTimes: gapBetweenTimes,
                                returnAmount: farmSpace,
                            });
                        }
                    }
                });
            });

            if (!foundBacktimes.length) {
                UI.InfoMessage(twSDK.tt('No backtime was found!'));
                return;
            }

            let backtimeRows = buildBackTimesTableHtml(foundBacktimes);

            const content = `
                    <div class="ra-mb15">
                        ${backtimeRows}
                    </div>
                `;

            const customStyle = `
                    .ra-incomings-overview-backtime-finder th,
                    .ra-incomings-overview-backtime-finder td { text-align: center !important; }
                `;

            twSDK.renderFixedWidget(
                content,
                `${scriptConfig.scriptData.prefix}-backtime-finder`,
                'ra-incomings-overview-backtime-finder',
                customStyle,
                '768px',
                twSDK.tt('Backtime Finder')
            );
        });
    }

    // Helper: Build the totals elements
    function buildTotalsHtml(processedIncomings) {
        const {
            uniqueAttackingPlayers,
            uniqueAttackingVillages,
            uniqueDestinationVillages,
            attackTypesFrequency,
        } = processedIncomings;

        const uniqueAttackingPlayersHtml = uniqueAttackingPlayers
            .map((player) => {
                const { id, name, count } = player;
                return `
                        <span class="ra-mr10 ra-player-item">
                            <a href="/game.php?screen=info_player&id=${id}" target="_blank" rel="noopener referrer">
                                ${name}
                            </a>
                            <b>(${count})</b>
                        </span>
                    `;
            })
            .join('');

        const uniqueAttackingVillagesHtml = uniqueAttackingVillages
            .map((village) => {
                const { coord } = village;
                return coord;
            })
            .join(' ');

        const uniqueDestinationVillagesHtml = uniqueDestinationVillages
            .map((village) => {
                const { coord } = village;
                return coord;
            })
            .join(' ');

        const attackTypesHtml = buildAttackTypesTableHtml(attackTypesFrequency);

        let totalsHtml = `
                <table class="ra-table ra-table-v3" width="100%">
                    <tbody>
                        <tr>
                            <td width="40%">
                                <b>${twSDK.tt('Total Incomings')}</b>
                            </td>
                            <td>
                                ${twSDK.formatAsNumber(totalIncomingAttacks)}
                            </td>
                        </tr>
                        <tr>
                            <td width="40%">
                                <b>${twSDK.tt('Attacking Players')} (${
            uniqueAttackingPlayers.length
        })</b>
                            </td>
                            <td>
                                ${uniqueAttackingPlayersHtml}
                            </td>
                        </tr>
                        <tr>
                            <td width="40%">
                                <b>${twSDK.tt('Destination Villages')} (${
            uniqueDestinationVillages.length
        })</b>
                            </td>
                            <td>
                                <textarea class="ra-textarea">${uniqueDestinationVillagesHtml}</textarea>
                            </td>
                        </tr>
                        <tr>
                            <td width="40%">
                                <b>${twSDK.tt('Origin Villages')} (${
            uniqueAttackingVillages.length
        })</b>
                            </td>
                            <td>
                                <textarea class="ra-textarea">${uniqueAttackingVillagesHtml}</textarea>
                            </td>
                        </tr>
                        <tr>
                            <td width="40%">
                                <b>${twSDK.tt('Attack Types')}</b>
                            </td>
                            <td>
                                ${attackTypesHtml}
                            </td>
                        </tr>
                    </tbody>
                </table>
            `;

        return totalsHtml;
    }

    // Helper: Build a combination village info
    function buildCombinationRowHtml(village) {
        const { id, coord, count } = village;
        return `
                <tr>
                    <td>
                        <a href="/game.php?screen=info_village&id=${id}" target="_blank" rel="noopener noreferrer">
                            ${coord}
                        </a>
                    </td>
                    <td>
                        ${count}
                    </td>
                </tr>
            `;
    }

    // Helper: Build the attack types table
    function buildAttackTypesTableHtml(attackTypesFrequency) {
        return `
                <table width="100%" class="ra-table ra-attack-types-table">
                    <tbody>
                        <tr>
                            <td>
                                <img src="/graphic/command/snob.webp" />
                            </td>
                            <td>
                                ${
                                    attackTypesFrequency['snob.webp'] ?? 0
                                }/${totalIncomingAttacks}
                            </td>
                            <td>
                                ${twSDK.calculatePercentages(
                                    attackTypesFrequency['snob.webp'],
                                    totalIncomingAttacks
                                )}%
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="/graphic/command/attack_large.webp" />
                            </td>
                            <td>
                                ${
                                    attackTypesFrequency['attack_large.webp'] ??
                                    0
                                }/${totalIncomingAttacks}
                            </td>
                            <td>
                                ${twSDK.calculatePercentages(
                                    attackTypesFrequency['attack_large.webp'],
                                    totalIncomingAttacks
                                )}%
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="/graphic/command/attack_medium.webp" />
                            </td>
                            <td>
                                ${
                                    attackTypesFrequency[
                                        'attack_medium.webp'
                                    ] ?? 0
                                }/${totalIncomingAttacks}
                            </td>
                            <td>
                                ${twSDK.calculatePercentages(
                                    attackTypesFrequency['attack_medium.webp'],
                                    totalIncomingAttacks
                                )}%
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="/graphic/command/attack_small.webp" />
                            </td>
                            <td>
                                ${
                                    attackTypesFrequency['attack_small.webp'] ??
                                    0
                                }/${totalIncomingAttacks}
                            </td>
                            <td>
                                ${twSDK.calculatePercentages(
                                    attackTypesFrequency['attack_small.webp'],
                                    totalIncomingAttacks
                                )}%
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="/graphic/command/attack.webp" />
                            </td>
                            <td>
                                ${
                                    attackTypesFrequency['attack.webp'] ?? 0
                                }/${totalIncomingAttacks}
                            </td>
                            <td>
                                ${twSDK.calculatePercentages(
                                    attackTypesFrequency['attack.webp'],
                                    totalIncomingAttacks
                                )}%
                            </td>
                        </tr>
                    </tbody>
                </table>
            `;
    }

    // Helper: Build op spotter chart
    function buildOpSpotterHtml(processedIncomings) {
        const { arrivalTimesCount } = processedIncomings;

        const arrivalTimesKeys = Object.keys(arrivalTimesCount);
        const arrivalTimesValues = Object.values(arrivalTimesCount);
        const chartOptions = encodeURIComponent(
            `{"type":"bar","data":{"labels":[${arrivalTimesKeys}],"datasets":[{"label":"${twSDK.tt(
                'OP Spotter'
            )}","data":[${arrivalTimesValues}]}]}}`
        );
        // Charts generated using QuickChart (https://quickchart.io/)
        // There is a built-in rate limit of 60 charts/min (1 chart/sec) per IP for free users.
        // https://quickchart.io/documentation/#faq
        return `<img class="ra-op-spotter-chart" src="https://quickchart.io/chart?bkg=white&c=${chartOptions}" />`;
    }

    // Helper: Build the action buttons
    function buildActionButtonsHtml() {
        return `
                <a href="javascript:void(0);" class="btn" id="raMassTagBtn">
                    ${twSDK.tt('Tag Incomings')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raOpSpotterBtn">
                    ${twSDK.tt('OP Spotter')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raFakeFinderBtn">
                    ${twSDK.tt('Fake Finder')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raToggleCombinationsBtn">
                    ${twSDK.tt('Toggle Combinations')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raOwnVillageInfoBtn">
                    ${twSDK.tt('Own Village Info')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raFilterIncomingsBtn">
                    ${twSDK.tt('Filter Incomings')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raMarkDuplicatesBtn">
                    ${twSDK.tt('Mark Duplicates')}
                </a>
                <a href="javascript:void(0);" class="btn" id="raBacktimeFinderBtn">
                    ${twSDK.tt('Backtime Finder')}
                </a>
            `;
    }

    // Helper: Build own  villages table
    function buildOwnVillagesTableHtml(villages) {
        let thVillageUnits = ``;
        let tdVillageUnits = ``;

        game_data.units.forEach((unit) => {
            if (unit !== 'militia') {
                thVillageUnits += `<th><img src="/graphic/unit/unit_${unit}.webp"></th>`;
                tdVillageUnits += `<td class="unit-${unit}"></td>`;
            }
        });

        let villagesTable = `
                <table class="ra-table ra-table-v3 ra-own-villages-table" width="100%">
                    <thead>
                        <tr>
                            <th>${twSDK.tt('Overview')}</th>
                            <th>${twSDK.tt('Village')}</th>
                            <th>${twSDK.tt('Support')}</th>
                            <th>${twSDK.tt('Fetch')}</th>
                            <th><span class="icon header flags"></span></th>
                            <th><img src="/graphic/buildings/snob.webp"></th>
                            <th><img src="/graphic/buildings/wall.webp"></th>
                            <th><img src="/graphic/buildings/farm.webp"></th>
                            ${thVillageUnits}
                        </tr>
                    </thead>
                    <tbody>
            `;

        villages.forEach((village) => {
            const { id, coord, count } = village;

            villagesTable += `
                    <tr class="village-id-${id}">
                        <td>
                            <a href="/game.php?village=${id}&screen=overview" target="_blank" rel="noopener noreferrer">
                                ${coord}
                            </a> (${count})
                        </td>
                        <td>
                            <a href="${
                                game_data.link_base_pure
                            }info_village&id=${id}" target="_blank" rel="noopener noreferrer">
                                ${coord}
                            </a>
                        </td>
                        <td>
                            <a href="${
                                game_data.link_base_pure
                            }place&mode=call&target=${id}&village=${id}" class="btn ra-ask-support-btn" target="_blank" rel="noopener noreferrer">
                                ${twSDK.tt('Support')}
                            </a>
                        </td>
                        <td>
                            <a href="javascript:void(0);" class="ra-fetch-info-btn btn" data-village-id="${id}">
                                ${twSDK.tt('Fetch')}
                            </a>
                        </td>
                        <td class="village-flag"></td>
                        <td class="building-loyalty"></td>
                        <td class="ra-building-wall"></td>
                        <td class="ra-building-farm"></td>
                        ${tdVillageUnits}
                    </tr>
                `;
        });

        villagesTable += `</tbody></table>`;

        return villagesTable;
    }

    // Helper: Build the backtimes table
    function buildBackTimesTableHtml(backtimes) {
        let backtimesTableHtml = `
                <table class="ra-table ra-table-v3" width="100%">
                    <thead>
                        <tr>
                            <th>
                                #
                            </th>
                            <th>
                                ${twSDK.tt('Village')}
                            </th>
                            <th>
                                ${twSDK.tt('Return Time')}
                            </th>
                            <th>
                                ${twSDK.tt('Landing Time')}
                            </th>
                            <th>
                                ${twSDK.tt('Gap')}
                            </th>
                            <th>
                                ${twSDK.tt('Type')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
            `;

        backtimesTableHtml += backtimes
            .map((backtime, index) => {
                index++;
                const {
                    destination,
                    landingTime,
                    returnTime,
                    returnAmount,
                    gapBetweenTimes,
                } = backtime;

                return `
                        <tr>
                            <td>${index}</td>
                            <td>
                                <a href="/game.php?village=${
                                    destination.id
                                }&screen=overview" target="_blank" rel="noopener noreferrer">
                                    ${destination.coord}
                                </a>
                            </td>
                            <td>
                                ${returnTime}
                            </td>
                            <td>
                                ${landingTime}
                            </td>
                            <td>
                                ${gapBetweenTimes}s
                            </td>
                            <td>
                                ${
                                    returnAmount > 5000
                                        ? twSDK.tt('Nuke')
                                        : twSDK.tt('Fang/Fake')
                                }
                            </td>
                        </tr>
                    `;
            })
            .join('');

        backtimesTableHtml += `</tbody></table>`;

        return backtimesTableHtml;
    }

    // Helper: Collect incomings
    function collectIncomingsList() {
        const incomingsMap = new Map();

        jQuery('#incomings_table tbody tr.nowrap').each((_, incoming) => {
            const incomingId = parseInt(
                jQuery(incoming).find('span.quickedit').attr('data-id')
            );
            const attackType = jQuery(incoming)
                .find('td:eq(0)')
                .find('img')
                .attr('src')
                .split('/')
                .pop()
                .split('#')[0]
                .split('?')[0];
            const containsNoble =
                jQuery(incoming)
                    .find('td:eq(0)')
                    .find('img:eq(1)')
                    .attr('src') &&
                jQuery(incoming)
                    .find('td:eq(0)')
                    .find('img:eq(1)')
                    .attr('src')
                    .split('/')
                    .pop()
                    .split('#')[0]
                    .split('?')[0] === 'snob.webp'
                    ? true
                    : false;

            const incomingData = {
                id: incomingId,
                label: jQuery(incoming)
                    .find('span.quickedit-label')
                    .text()
                    .trim(),
                attacker: {
                    id: parseInt(
                        jQuery(incoming)
                            .find('td:eq(3) a')
                            .attr('href')
                            .split('id=')[1]
                    ),
                    name: jQuery(incoming).find('td:eq(3)').text().trim(),
                },
                destination: {
                    id: parseInt(
                        jQuery(incoming)
                            .find('td:eq(1) a')
                            .attr('href')
                            .split('village=')[1]
                    ),
                    coord: jQuery(incoming)
                        .find('td:eq(1)')
                        .text()
                        .match(twSDK.coordsRegex)[0],
                },
                origin: {
                    id: parseInt(
                        jQuery(incoming)
                            .find('td:eq(2) a')
                            .attr('href')
                            .split('id=')[1]
                    ),
                    coord: jQuery(incoming)
                        .find('td:eq(2)')
                        .text()
                        .match(twSDK.coordsRegex)[0],
                },
                landingTime: twSDK.getTimeFromString(
                    jQuery(incoming).find('td:eq(5)').text().trim()
                ),
                arrivesIn: jQuery(incoming).find('td:eq(6)').text().trim(),
                distance: jQuery(incoming).find('td:eq(4)').text().trim(),
                metadata: {
                    attackType: attackType,
                    containsNoble: containsNoble,
                },
            };

            incomingsMap.set(incomingId, incomingData);
        });

        return incomingsMap;
    }

    // Helper: Process incomings data
    function processIncomings(incomingsObject) {
        const attackingPlayers = [];
        const attackingVillages = [];
        const destinationVillages = [];
        const landingTimes = [];
        const incomingTypes = [];
        const arrivals = [];
        const incomingIds = [];

        const incomings = Array.from(incomingsObject.values());

        incomings.forEach((incoming) => {
            let {
                id,
                attacker,
                destination,
                origin,
                landingTime,
                metadata,
                arrivesIn,
            } = incoming;

            let { containsNoble } = metadata;
            if (containsNoble) {
                metadata = {
                    ...metadata,
                    attackType: 'snob.webp',
                };
            }

            attackingPlayers.push(attacker);
            attackingVillages.push(origin);
            destinationVillages.push(destination);
            landingTimes.push(landingTime);
            incomingTypes.push(metadata);
            arrivals.push(arrivesIn);
            incomingIds.push(id);
        });

        landingTimes.sort(compareDates);

        let uniqueAttackingPlayers = twSDK.removeDuplicateObjectsFromArray(
            attackingPlayers,
            'name'
        );
        let uniqueAttackingVillages = twSDK.removeDuplicateObjectsFromArray(
            attackingVillages,
            'id'
        );
        let uniqueDestinationVillages = twSDK.removeDuplicateObjectsFromArray(
            destinationVillages,
            'id'
        );

        let attackingPlayerNames = attackingPlayers.map(
            (player) => player.name
        );
        let attackingVillagesIds = attackingVillages.map(
            (village) => village.id
        );
        let destinationVillagesIds = destinationVillages.map(
            (village) => village.id
        );
        let attackTypesList = incomingTypes.map((incMetadata) => {
            const { attackType } = incMetadata;
            return attackType;
        });

        let attackingPlayersFrequency =
            twSDK.frequencyCounter(attackingPlayerNames);
        let attackingVillagesFrequency =
            twSDK.frequencyCounter(attackingVillagesIds);
        let destinationVillagesFrequency = twSDK.frequencyCounter(
            destinationVillagesIds
        );
        let attackTypesFrequency = twSDK.frequencyCounter(attackTypesList);

        let incomingsGrouppedByPlayer = groupIncomingsByPlayer(
            incomings,
            uniqueAttackingPlayers
        );
        let incomingsGrouppedByAttackingVillages = groupIncomingsByVillage(
            incomings,
            attackingVillages,
            'origin'
        );
        let incomingsGrouppedByDestinationVillages = groupIncomingsByVillage(
            incomings,
            destinationVillages,
            'destination'
        );
        let incomingsGrouppedByType = groupIncomingsByType(
            incomings,
            incomingTypes
        );

        const arrivalTimes = getArrivalTimes(sortHours(arrivals));
        const arrivalTimesCount = twSDK.frequencyCounter(arrivalTimes);

        uniqueAttackingPlayers = uniqueAttackingPlayers.map((player) => {
            return {
                ...player,
                count: attackingPlayersFrequency[player.name],
            };
        });

        uniqueAttackingVillages = uniqueAttackingVillages.map((village) => {
            return {
                ...village,
                count: attackingVillagesFrequency[village.id],
            };
        });

        uniqueDestinationVillages = uniqueDestinationVillages.map((village) => {
            return {
                ...village,
                count: destinationVillagesFrequency[village.id],
            };
        });

        // sort arrays of data
        uniqueAttackingPlayers.sort((a, b) => b.count - a.count);
        uniqueAttackingVillages.sort((a, b) => b.count - a.count);
        uniqueDestinationVillages.sort((a, b) => b.count - a.count);

        return {
            landingTimes,
            incomingTypes,
            uniqueAttackingPlayers,
            uniqueAttackingVillages,
            uniqueDestinationVillages,
            attackTypesFrequency,
            incomingsGrouppedByPlayer,
            incomingsGrouppedByDestinationVillages,
            incomingsGrouppedByAttackingVillages,
            incomingsGrouppedByType,
            arrivals,
            arrivalTimesCount,
            incomingsObject,
            incomingIds,
        };
    }

    // Helper: Group incomings by player
    function groupIncomingsByPlayer(incomings, attackingPlayers) {
        const grouppedIncomings = new Map();

        attackingPlayers.forEach((player) => {
            const incomingsByPlayer = [];
            incomings.forEach((incoming) => {
                const { id: incomingId, attacker } = incoming;
                if (attacker.id === player.id) {
                    incomingsByPlayer.push(incomingId);
                }
            });

            grouppedIncomings.set(player.id, incomingsByPlayer);
        });

        return grouppedIncomings;
    }

    // Helper: Group incomings by village
    function groupIncomingsByVillage(incomings, villages, type) {
        const grouppedIncomings = new Map();

        villages.forEach((village) => {
            const incomingsByVillage = [];
            incomings.forEach((incoming) => {
                const { id: incomingId, origin, destination } = incoming;
                const { id: originId, coord: originCoord } = origin;
                const { id: destinationId, coord: destinationCoord } =
                    destination;

                if (type === 'origin') {
                    if (village.id === originId) {
                        incomingsByVillage.push(incomingId);
                        grouppedIncomings.set(originCoord, incomingsByVillage);
                    }
                } else if (type === 'destination') {
                    if (village.id === destinationId) {
                        incomingsByVillage.push(incomingId);
                        grouppedIncomings.set(
                            destinationCoord,
                            incomingsByVillage
                        );
                    }
                }
            });
        });

        return grouppedIncomings;
    }

    // Helper: Group incomings by incoming type
    function groupIncomingsByType(incomings, incomingTypes) {
        const grouppedIncomings = new Map();

        incomingTypes.forEach((incomingType) => {
            const { attackType } = incomingType;
            const incomingsByType = [];
            incomings.forEach((incoming) => {
                const { id, metadata } = incoming;
                if (
                    metadata.attackType === attackType ||
                    (metadata.containsNoble && attackType === 'snob.webp')
                ) {
                    incomingsByType.push(id);
                    grouppedIncomings.set(attackType, incomingsByType);
                }
            });
        });

        return grouppedIncomings;
    }

    // Helper: Get arrival times
    function getArrivalTimes(arrivals) {
        const arrivalTimes = [];
        const currentServerTime = twSDK.getServerDateTimeObject();

        arrivals.forEach((arrival) => {
            const [hours, minutes, seconds] = arrival.split(':');
            const totalSeconds = +hours * 3600 + +minutes * 60 + +seconds;
            const arrivalDateTime = new Date(
                currentServerTime.getTime() + totalSeconds * 1000
            );

            let arrivalMonth = arrivalDateTime.getMonth();
            let arrivalDate = arrivalDateTime.getDate();
            let arrivalHour = '' + arrivalDateTime.getHours();

            arrivalMonth = arrivalMonth + 1;
            arrivalMonth = '' + arrivalMonth;
            arrivalMonth = arrivalMonth.padStart(2, '0');

            arrivalHour = arrivalHour.padStart(2, '0');

            arrivalTimes.push(
                `"${arrivalDate}/${arrivalMonth} ${arrivalHour}H"`
            );
        });

        arrivalTimes.sort((a, b) => a - b);
        return arrivalTimes;
    }

    // Helper: Highlight level differently
    function highlightLevel(level, type) {
        let levelOutput = level;
        if (type === 'wall') {
            if (level != 20) {
                levelOutput = `<span><b>${level}</b></span>`;
            }
        }
        if (type === 'loyalty') {
            if (level <= 70) {
                levelOutput = `<span style="color:#ff6f00;"><b>${level}</b></span>`;
            }
            if (level <= 35) {
                levelOutput = `<span style="color:#ff0000;"><b>${level}</b></span>`;
            }
        }
        if (type === 'farm') {
            if (level < 30) {
                levelOutput = `<span style="color:#ff6f00;"><b>${level}</b></span>`;
            }
        }
        return levelOutput;
    }

    // Helper: Get date for input type date in the format 2018-06-12T19:30
    function getDate(landingTime, type) {
        const [date, time] = landingTime.split(' ');
        const [day, month, year] = date.split('/');
        const [hour, minutes, seconds, milliseconds] = time.split(':');
        if (type === 'start') {
            return `${year}-${month}-${day} 00:00`;
        } else if (type === 'end') {
            return `${year}-${month}-${day} 23:59`;
        } else if (type === 'full') {
            return `${year}-${month}-${day}T${hour}:${minutes}`;
        } else {
            return '';
        }
    }

    // Helper: Map to Object
    function mapToObject(map) {
        let obj = {};
        for (let [key, value] of map) {
            obj[key] = value;
        }
        return obj;
    }

    // Helper: Compare dates
    function compareDates(a, b) {
        const dateA = new Date(
            a.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$2/$1/$3')
        );
        const dateB = new Date(
            b.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$2/$1/$3')
        );
        return dateA - dateB;
    }

    // Helper: Sort arrival times as hours
    function sortHours(arr) {
        arr.sort((timeA, timeB) => {
            const [hoursA, minutesA, secondsA] = timeA.split(':').map(Number);
            const [hoursB, minutesB, secondsB] = timeB.split(':').map(Number);

            if (hoursA !== hoursB) {
                return hoursA - hoursB;
            } else if (minutesA !== minutesB) {
                return minutesA - minutesB;
            } else {
                return secondsA - secondsB;
            }
        });

        return arr;
    }

    // Helper: Get landing time date object
    function getLandingTime(landingTime) {
        const [landingDay, landingHour] = landingTime.split(' ');
        const [day, month, year] = landingDay.split('/');
        const [hours, minutes, seconds, milliseconds] = landingHour.split(':');
        const landingHourFormatted = `${hours}:${minutes}:${seconds}`;
        const landingTimeFormatted =
            year + '-' + month + '-' + day + ' ' + landingHourFormatted;
        const landingTimeObject = new Date(landingTimeFormatted);
        return landingTimeObject;
    }

    // Service: Fetch the commands page
    async function fetchCommandsPage() {
        let commandsPageUrl =
            game_data.link_base_pure +
            `overview_villages&mode=commands&type=return&group=0&page=-1${twSDK.sitterId}`;

        let commands = [];

        await jQuery.get(commandsPageUrl, function (data) {
            const htmlDoc = jQuery.parseHTML(data);
            const tableRows = jQuery(htmlDoc).find('#commands_table .nowrap');

            if (tableRows.length) {
                tableRows.each(function () {
                    const origin = jQuery(this)
                        .find('td:eq(1)')
                        .text()
                        .match(twSDK.coordsRegex)[0];
                    const arrivalTime = jQuery(this)
                        .find('td:eq(2)')
                        .text()
                        .trim();

                    let commandUnits = [];
                    let units = {};
                    let totalFarmSpace = 0;

                    jQuery(this)
                        .find('td.unit-item')
                        .each(function () {
                            commandUnits.push(
                                parseInt(jQuery(this).text().trim())
                            );
                        });

                    commandUnits.forEach(function (_, index) {
                        units = {
                            ...units,
                            [twSDK.units[index]]: commandUnits[index],
                        };
                    });

                    for (let [key, value] of Object.entries(units)) {
                        totalFarmSpace += value * twSDK.unitsFarmSpace[key];
                    }

                    if (totalFarmSpace > RETURNING_TROOPS_SIZE) {
                        commands.push({
                            origin: origin,
                            returnTime: twSDK.getTimeFromString(arrivalTime),
                            units: units,
                            farmSpace: totalFarmSpace,
                        });
                    }
                });

                return commands;
            }
        });

        return commands;
    }

    // Helper: Fetch all world configuration
    async function fetchWorldConfig() {
        try {
            const worldConfig = await twSDK.getWorldConfig();
            return { worldConfig };
        } catch (error) {
            UI.ErrorMessage(error);
            console.error(`${scriptInfo} Error:`, error);
        }
    }
})();