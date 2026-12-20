/*
 * Verificação de Defesa (Defense Health Check) - versão PT-BR com escolha do ataque
 * Tradução e alterações: CASTELO.GUERREIRO (Os Nômades • OND)
 *   - novo: contar só o apoio que chega ANTES de um ataque escolhido
 * Script original abaixo, mantidos os créditos do autor.
 *
 * Script Name: Defense Health Check
 * Version: v1.2.2
 * Last Updated: 2025-08-15
 * Author: RedAlert
 * Author URL: https://twscripts.dev/
 * Author Contact: redalert_tw (Discord)
 * Approved: N/A
 * Approved Date: 2022-12-14
 * Mod: JawJaw
 */

/* Copyright (c) RedAlert
By uploading a user-generated mod (script) for use with Tribal Wars, you grant InnoGames a perpetual, irrevocable, worldwide, royalty-free, non-exclusive license to use, reproduce, distribute, publicly display, modify, and create derivative works of the mod. This license permits InnoGames to incorporate the mod into any aspect of the game and its related services, including promotional and commercial endeavors, without any requirement for compensation or attribution to you. InnoGames is entitled but not obligated to name you when exercising its rights. You represent and warrant that you have the legal right to grant this license and that the mod does not infringe upon any third-party rights. You are - with the exception of claims of infringement by third parties – not liable for any usage of the mod by InnoGames. German law applies.
*/

// User Input
if (typeof DEBUG !== 'boolean') DEBUG = false;

// Script Config
var scriptConfig = {
    scriptData: {
        prefix: 'defenseHealthCheck',
        name: 'Defense Health Check',
        version: 'v1.2.2 PT-BR',
        author: 'RedAlert',
        authorUrl: 'https://twscripts.dev/',
        helpLink:
            'https://forum.tribalwars.net/index.php?threads/defense-health-check.289880/',
    },
    translations: {
        en_DK: {
            'Defense Health Check': 'Defense Health Check',
            Help: 'Help',
            'Redirecting...': 'Redirecting...',
            'This script needs to be run on village overview!':
                'This script needs to be run on village overview!',
            'There was an error fetching troops stationed on your village!':
                'There was an error fetching troops stationed on your village!',
            'There was an error fetching simulation data!':
                'There was an error fetching simulation data!',
            'Check Stack Health': 'Check Stack Health',
            'Take into account incoming support':
                'Take into account incoming support',
            'Invalid input!': 'Invalid input!',
            '[SIM]': '[SIM]',
            'more nuke like this is killed.': 'more nuke like this is killed.',
            'more nukes like this are killed.':
                'more nukes like this are killed.',
            'No nuke is killed!': 'No nuke is killed!',
            'Enable night bonus': 'Enable night bonus',
            'Run the script again on village overview!':
                'Run the script again on village overview!',
            Reset: 'Reset',
            'Configuration was resetted!': 'Configuration was resetted!',
            'Defense Villages': 'Defense Villages',
            'Nukes needed to clear': 'Nukes needed to clear',
        },
        pt_BR: {
            'Defense Health Check': 'Verificação de Defesa',
            Help: 'Ajuda',
            'Redirecting...': 'Redirecionando...',
            'This script needs to be run on village overview!':
                'Este script precisa ser usado na visão geral da aldeia!',
            'There was an error fetching troops stationed on your village!':
                'Erro ao ler as tropas estacionadas na sua aldeia!',
            'There was an error fetching simulation data!':
                'Erro ao buscar os dados da simulação!',
            'Check Stack Health': 'Verificar defesa',
            'Take into account incoming support':
                'Considerar o apoio que está chegando',
            'Invalid input!': 'Valores inválidos!',
            '[SIM]': '[SIM]',
            'more nuke like this is killed.': 'nuke como esse a mais seria morto.',
            'more nukes like this are killed.':
                'nukes como esse a mais seriam mortos.',
            'No nuke is killed!': 'Nenhum nuke seria morto!',
            'Enable night bonus': 'Ativar bônus noturno',
            'Attacker morale (%):': 'Moral do atacante (%):',
            'Use defense flag': 'Usar bandeira de defesa',
            'Defense flag:': 'Bandeira de defesa:',
            'From this village (automatic)': 'A desta aldeia (automático)',
            'No flag': 'Sem bandeira',
            'Flag found in this village:': 'Bandeira encontrada nesta aldeia:',
            'No defense flag found in this village. Pick one to test:': 'Não achei bandeira de defesa nesta aldeia. Escolha uma para testar:',
            'Could not read the flags from the simulator.': 'Não consegui ler as bandeiras do simulador.',
            'Church is always counted.': 'A igreja já entra sempre na conta.',
            'Wall level:': 'Nível da muralha:',
            'Use active defense effects': 'Usar efeitos ativos de defesa',
            'No active defense effect found in this village.': 'Não achei efeito ativo de defesa nesta aldeia.',
            'not counted: use the night bonus box': 'não entra: use a caixinha do bônus noturno',
            'not counted: only works against some attacks': 'não entra: só vale contra um tipo de ataque',
            'Total:': 'Total:',
            'wall': 'muralha',
            'vs siege': 'contra cerco',
            'defense vs siege': 'defesa contra cerco',
            'Flag chosen in the panel was used instead of the general defense effect.': 'A bandeira escolhida no painel foi usada no lugar do efeito geral de defesa.',
            'Could not apply the general defense effect:': 'Não consegui aplicar no simulador o efeito geral de defesa:',
            'wall efficiency (approximate)': 'eficácia da muralha',
            'all troops (flag field)': 'todas as tropas, entra pela bandeira',
            'applied to': 'vale para',
            'all troops': 'todas as tropas',
            'Effects are read from now. If the attack arrives at another time, check them.': 'Os efeitos são os de agora. Se o ataque chega em outro horário, confira.',
            'now:': 'agora:',
            'Flag in the calculation:': 'Bandeira na conta:',
            'Run the script again on village overview!':
                'Rode o script de novo na visão geral da aldeia!',
            Reset: 'Resetar',
            'Configuration was resetted!': 'Configuração resetada!',
            'Defense Villages': 'Aldeias de defesa',
            'Nukes needed to clear': 'Nukes necessários para limpar',
            'Incoming support that counts:': 'Apoio a caminho que conta:',
            'All incoming support': 'Todo o apoio a caminho',
            'Only support arriving before:': 'Só o apoio que chega antes do ataque das',
            'in': 'em',
            'first attack': 'primeiro ataque',
            'No incoming attacks found on this page.':
                'Nenhum ataque chegando foi encontrado nesta página.',
            'Support counted': 'Apoio contado',
            'of': 'de',
            'support commands on the way': 'comandos de apoio a caminho',
            'arrive before the attack at': 'chegam antes do ataque das',
            'Left out (arrive later)': 'Fora da conta (chegam depois)',
            'No support arrives before this attack.':
                'Nenhum apoio chega antes desse ataque.',
            'Details': 'Detalhes',
            'counted': 'contado',
            'left out': 'fora',
            'Could not read the troops of {n} support command(s)!':
                'Não consegui ler as tropas de {n} comando(s) de apoio!',
            'Reading support commands...': 'Lendo os comandos de apoio...',
            'This can take a while. Commands already read are saved for next time.': 'Pode demorar. Os apoios já lidos ficam guardados para a próxima vez.',
            'Attack not found, using all support.':
                'Ataque não encontrado, usando todo o apoio.',
        },
        hu_HU: {
            'Defense Health Check': 'Védelem levizsgáló',
            Help: 'Segítség',
            'Redirecting...': 'Átírányítás...',
            'This script needs to be run on village overview!':
                'A scriptet a falu áttekintésnél kell futtatni!',
            'There was an error fetching troops stationed on your village!':
                'Valami hiba jött fel a faluban lévő sereg kiolvasása közben!',
            'There was an error fetching simulation data!':
                'Hiba keletkezett a szimuláció létrehozása közben!',
            'Check Stack Health': 'Sereg ellenőrzése',
            'Take into account incoming support':
                'Bejövő erősítések figyelembe vétele.',
            'Invalid input!': 'Érvénytelen bemenetel!',
            '[SIM]': '[SZIM]',
            'more nuke like this is killed.': 'hasonló nuke megfogva.',
            'more nukes like this are killed.': 'hasonló nuke megfogva!',
            'No nuke is killed!': 'Egyetlen egy nuket sem fog meg!',
            'Enable night bonus': 'Éjszakai bónusz figyelembe vétele',
            'Run the script again on village overview!':
                'Run the script again on village overview!',
            Reset: 'Reset',
            'Configuration was resetted!': 'Configuration was resetted!',
            'Defense Villages': 'Defense Villages',
            'Nukes needed to clear': 'Nukes needed to clear',
        },
    },
    allowedMarkets: [],
    allowedScreens: ['overview'],
    allowedModes: [],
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

                UI.SuccessMessage('Database updated!');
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
    const gameScreen = twSDK.getParameterByName('screen');
    const gameMode = twSDK.getParameterByName('mode');
    const gameView = twSDK.getParameterByName('view');

    const DEFAULT_NUKE = {
        axe: 6800,
        spy: 50,
        light: 2800,
        marcher: 500,
        ram: 300,
        catapult: 150,
    };

    if (!game_data.units.includes('marcher')) {
        delete DEFAULT_NUKE.marcher;
    }

    // check if we are on a valid screen
    (function () {
        if (isValidScreen) {
            // build user interface
            buildUI();

            // register action handlers
            handleCheckHealthStatus();
            handleResetScriptConfig();
        } else {
            if (gameScreen === 'place' && gameMode === 'sim') {
                $.getScript(
                    'https://twscripts.dev/scripts/fillTroopsInSimulator.js'
                );
            } else if (gameScreen === 'report' && gameView) {
                let units = {};
                let row = jQuery('#attack_info_att_units tr').eq(1);
                units.spear = Number(row.find('.unit-item-spear').text());
                units.sword = Number(row.find('.unit-item-sword').text());
                units.axe = Number(row.find('.unit-item-axe').text());
                units.archer = Number(row.find('.unit-item-archer').text());
                units.spy = Number(row.find('.unit-item-spy').text());
                units.light = Number(row.find('.unit-item-light').text());
                units.marcher = Number(row.find('.unit-item-marcher').text());
                units.heavy = Number(row.find('.unit-item-heavy').text());
                units.ram = Number(row.find('.unit-item-ram').text());
                units.catapult = Number(row.find('.unit-item-catapult').text());

                localStorage.setItem(
                    `${scriptConfig.scriptData.prefix}_data`,
                    JSON.stringify(units)
                );

                UI.SuccessMessage(
                    twSDK.tt('Run the script again on village overview!')
                );
            } else {
                UI.InfoMessage(twSDK.tt('Redirecting...'));
                twSDK.redirectTo('overview');
            }
        }
    })();

    // Render: Build the user interface
    function buildUI() {
        const unitAmounts =
            JSON.parse(
                localStorage.getItem(`${scriptConfig.scriptData.prefix}_data`)
            ) || DEFAULT_NUKE;
        const { defVillages, nukes } = calculateCurrentStack();

        let tableRows = ``;
        Object.keys(DEFAULT_NUKE).forEach((unit) => {
            tableRows += `
                    <tr>
                        <td class="ra-tac" width="40%">
                            <img src="/graphic/unit/unit_${unit}.webp" alt="${unit}" />
                        </td>
                        <td class="ra-tac" width="60%">
                            <input type="text" pattern="\d*" class="ra-input unit_${unit}" data-unit="${unit}" value="${
                unitAmounts[unit] || 0
            }" />
                        </td>
                    </tr>
                `;
        });

        const content = `
                <div class="ra-mb15">
                    <table class="ra-table ra-table-v3 ra-unit-amounts" width="100%">
                        <tbody>
                            <tr>
                                <td width="70%">
                                    <b>${twSDK.tt('Defense Villages')}</b>
                                </td>
                                <td class="ra-tac">${defVillages}</td>
                            </tr>
                            <tr>
                                <td width="70%">
                                    <b>${twSDK.tt('Nukes needed to clear')}</b>
                                </td>
                                <td class="ra-tac">${nukes}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="ra-mb15">
                    <table class="ra-table ra-table-v3 ra-unit-amounts" width="100%">
                        <tbody>
                            ${tableRows}
                        </tbody>
                    </table>
                </div>
                <div class="ra-mb15">
                    <label for="raCheckFetchIncomings" class="ra-label">
                        <input type="checkbox" id="raCheckFetchIncomings"> ${twSDK.tt(
                            'Take into account incoming support'
                        )}
                    </label>
                </div>
                <div class="ra-mb15" id="raSupportModeWrap">
                    <label for="raSupportMode" class="ra-label">
                        ${twSDK.tt('Incoming support that counts:')}
                    </label>
                    <select id="raSupportMode" class="ra-input ra-select" disabled>
                        ${buildSupportModeOptions()}
                    </select>
                </div>
                <div class="ra-mb15">
                    <label for="raNightBonus" class="ra-label">
                        <input type="checkbox" id="raNightBonus"> ${twSDK.tt(
                            'Enable night bonus'
                        )}
                    </label>
                </div>
                <div class="ra-mb15">
                    <label for="raUseEffects" class="ra-label">
                        <input type="checkbox" id="raUseEffects"> ${twSDK.tt('Use active defense effects')}
                    </label>
                    <div id="raEffectsInfo" class="ra-flag-info" style="display:none;"></div>
                    <div id="raEffectsWarn" class="ra-flag-info" style="color:#ffd87a;"></div>
                </div>
                <div class="ra-mb15">
                    <label for="raWallLevel" class="ra-label">
                        ${twSDK.tt('Wall level:')}
                        <input type="number" id="raWallLevel" class="ra-input" value="${parseInt(game_data.village.buildings.wall) || 0}" min="0" max="20" step="1" style="width:70px;display:inline-block;">
                        <span class="ra-flag-info">(${twSDK.tt('now:')} ${parseInt(game_data.village.buildings.wall) || 0})</span>
                    </label>
                </div>
                <div class="ra-mb15">
                    <label for="raUseFlag" class="ra-label">
                        <input type="checkbox" id="raUseFlag"> ${twSDK.tt('Use defense flag')}
                    </label>
                    <div id="raFlagBox" style="display:none;margin-top:6px;">
                        <select id="raFlagSelect" class="ra-input ra-select"></select>
                        <div id="raFlagInfo" class="ra-flag-info"></div>
                    </div>
                </div>
                <div class="ra-mb15">
                    <label for="raMorale" class="ra-label">
                        ${twSDK.tt('Attacker morale (%):')}
                        <input type="number" id="raMorale" class="ra-input" value="100" min="30" max="100" step="1" style="width:70px;display:inline-block;">
                    </label>
                </div>
                <div class="ra-mb15">
                    <a href="javascript:void(0);" id="raCalculateHealthCheckBtn" class="btn">
                        ${twSDK.tt('Check Stack Health')}
                    </a>
                    <a href="javascript:void(0);" id="raResetConfigBtn" class="btn">
                        ${twSDK.tt('Reset')}
                    </a>
                </div>
                <div class="ra-mb15" id="raHealthCheckResult" style="display:none;"></div>
                <div class="ra-mb15" id="raSupportInfo" style="display:none;"></div>
            `;

        const customStyle = `
                #raDefenseHealthCheck { border: 3px solid #6b5a43; border-radius: 12px; padding: 0; overflow: hidden; display: flex; flex-direction: column; max-height: calc(100vh - 70px);
                    background: linear-gradient(#211c17,#14110e); color: #eadfc8; font-size: 13px; line-height: 1.38; text-align: left;
                    box-shadow: 0 0 0 2px #0e0c0a, 0 0 0 4px #a28c5c, 0 10px 30px rgba(0,0,0,.65); }
                #raDefenseHealthCheck .ra-defense-health-check-header { flex: 0 0 auto; display: flex; align-items: center; gap: 12px; padding: 8px 14px; cursor: move;
                    background: linear-gradient(#4d4236,#221d18); border-bottom: 2px solid #a28c5c; }
                #raDefenseHealthCheck .ra-defense-health-check-header h3 { margin: 0; flex: 1; font-size: 17px; letter-spacing: 1.2px; color: #f0d79a; text-shadow: 0 2px 3px #000; }
                #raDefenseHealthCheck .ra-logo { height: 46px; width: 46px; object-fit: cover; border-radius: 50%; border: 2px solid #b8a06a; box-shadow: 0 0 0 2px #0e0c0a, 0 3px 8px rgba(0,0,0,.7); display: block; }
                #raDefenseHealthCheck .ra-world { display: inline-block; background: #8b2a22; color: #fff; border: 1px solid #c9a24a; border-radius: 10px; padding: 0 9px; font-size: 11px; letter-spacing: .5px; margin-left: 8px; vertical-align: middle; text-shadow: none; }
                #raDefenseHealthCheck .ra-corrente { flex: 0 0 auto; height: 6px; background: repeating-linear-gradient(90deg,#9a9a9a 0 9px,#2d2a27 9px 13px); border-bottom: 1px solid #0e0c0a; }
                #raDefenseHealthCheck .ra-defense-health-check-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 12px 14px 4px; }
                #raDefenseHealthCheck .ra-defense-health-check-body::-webkit-scrollbar { width: 9px; }
                #raDefenseHealthCheck .ra-defense-health-check-body::-webkit-scrollbar-thumb { background: #6b5a43; border-radius: 6px; }
                #raDefenseHealthCheck .ra-defense-health-check-body::-webkit-scrollbar-track { background: #14110e; }
                #raDefenseHealthCheck .ra-defense-health-check-footer { flex: 0 0 auto; padding: 7px 12px; text-align: center; font-size: 11px; color: #cdbb92; border-top: 2px solid #a28c5c; background: linear-gradient(#2b241d,#16120f); letter-spacing: .6px; }
                #raDefenseHealthCheck .ra-defense-health-check-footer b { color: #f0d79a; }
                #raDefenseHealthCheck .ra-defense-health-check-footer small { display: block; margin-top: 3px; color: #7d705a; font-size: 10.5px; letter-spacing: 0; }
                #raDefenseHealthCheck .ra-defense-health-check-footer a { color: #a28c5c; }
                #raDefenseHealthCheck .custom-close-button { right: 8px; top: 8px; filter: brightness(1.2); }
                #raDefenseHealthCheck .ra-mb15 { margin-bottom: 12px; }
                #raDefenseHealthCheck .ra-label { color: #eadfc8; font-weight: normal; cursor: pointer; }
                #raDefenseHealthCheck input[type=checkbox] { accent-color: #c9a24a; }
                #raDefenseHealthCheck .ra-input { padding: 6px; width: 80%; text-align: center; font-size: 13px; background: #120f0c; color: #f3ead0; border: 1px solid #6b5a43; border-radius: 6px; }
                #raDefenseHealthCheck .ra-input:focus { outline: none; border-color: #c9a24a; }
                #raDefenseHealthCheck .ra-select { width: 100% !important; text-align: left; margin-top: 4px; }
                #raDefenseHealthCheck .ra-select option { background: #120f0c; color: #f3ead0; }
                #raDefenseHealthCheck table.ra-table { border: 1px solid #5a4a38; border-radius: 8px; border-collapse: separate; border-spacing: 0; overflow: hidden; width: 100%; }
                #raDefenseHealthCheck table.ra-table td, #raDefenseHealthCheck table.ra-table th { background: #1c1814 !important; color: #eadfc8; border: 0; border-bottom: 1px solid #3a3027; padding: 5px; }
                #raDefenseHealthCheck table.ra-table tr:nth-of-type(2n) td { background: #221d18 !important; }
                #raDefenseHealthCheck table.ra-table tr:last-child td { border-bottom: 0; }
                #raDefenseHealthCheck table.ra-table b { color: #f0d79a; }
                #raDefenseHealthCheck a.btn { display: inline-block; padding: 8px 16px; margin-right: 6px; border-radius: 10px; border: 1px solid #a28c5c; cursor: pointer; font-weight: bold; font-size: 13px; text-decoration: none; text-shadow: none; background: #1c1814; color: #e6cd94; }
                #raDefenseHealthCheck a.btn:hover { background: #a28c5c; color: #1b1303; }
                #raDefenseHealthCheck #raCalculateHealthCheckBtn { border: 1px solid #e0a39a; color: #fff2d0; text-shadow: 0 1px 2px #000; background: linear-gradient(#b3372c,#7a1f18); box-shadow: 0 2px 8px rgba(0,0,0,.6); }
                #raDefenseHealthCheck #raCalculateHealthCheckBtn:hover { background: linear-gradient(#c9453a,#8b2a22); color: #fff2d0; }
                #raDefenseHealthCheck a.btn.btn-disabled { opacity: .55; pointer-events: none; }
                #raDefenseHealthCheck .ra-alert-box { border: 2px solid #a28c5c; border-radius: 8px; background: #1c1814; color: #eadfc8; padding: 8px 10px; margin: 0; }
                #raDefenseHealthCheck .ra-alert-box b { color: #f0d79a; font-size: 15px; }
                #raDefenseHealthCheck .ra-alert-box a { color: #e6cd94; font-weight: bold; margin-left: 6px; }
                #raDefenseHealthCheck .ra-alert-box img { vertical-align: middle; margin-right: 4px; }
                #raDefenseHealthCheck .ra-danger { border-color: #c0392b; background: #2a1411; }
                #raDefenseHealthCheck .ra-success { border-color: #3f9b46; background: #14221a; }
                #raDefenseHealthCheck .ra-support-info { font-size: 12px; }
                #raDefenseHealthCheck .ra-support-info summary { cursor: pointer; font-weight: 600; color: #e6cd94; }
                #raDefenseHealthCheck .ra-support-info table { width: 100%; margin-top: 5px; border-collapse: collapse; }
                #raDefenseHealthCheck .ra-support-info td { padding: 2px 4px; border-bottom: 1px solid #3a3027; background: transparent !important; color: #eadfc8; }
                #raDefenseHealthCheck .ra-support-out td { opacity: .5; }
                #raDefenseHealthCheck .ra-flag-info { margin-top: 5px; font-size: 12px; color: #cdbb92; }
                #raDefenseHealthCheck .ra-flag-info b { color: #f0d79a; }
                .ra-mt5 { margin-top: 5px; display: inline-block; }
            `;

        twSDK.renderFixedWidget(
            content,
            'raDefenseHealthCheck',
            'ra-defense-health-check',
            customStyle,
            '420px'
        );

        jQuery('#raUseEffects').on('change', function () {
            renderEffectsInfo();
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });
        jQuery('#raWallLevel').on('change', function () {
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });

        // bandeira de defesa: só aparece quando a caixinha é marcada
        jQuery('#raUseFlag').on('change', async function () {
            const on = jQuery(this).is(':checked');
            jQuery('#raFlagBox').toggle(on);
            if (on) await setupFlagSelect();
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });
        jQuery('#raFlagSelect').on('change', function () {
            updateFlagInfo();
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });

        // visual Nômades: logo + chip do mundo no cabeçalho, corrente e rodapé
        (function applyNomadesTheme() {
            const ondLogo = 'data:image/jpeg;base64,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';
            const $w = jQuery('#raDefenseHealthCheck');
            if (!$w.length || $w.find('.ra-logo').length) return;
            const world = (game_data.world || '').toUpperCase();
            $w.find('.ra-defense-health-check-header').prepend(
                '<img class="ra-logo" src="' + ondLogo + '" alt="OND">'
            );
            $w.find('.ra-defense-health-check-header h3').append(
                '<span class="ra-world">' + world + '</span>'
            );
            $w.find('.ra-defense-health-check-header').after('<div class="ra-corrente"></div>');
            $w.find('.ra-defense-health-check-footer').html(
                '<b>&#9876; OS NÔMADES &bull; OND &#9876;</b> &nbsp; MUNDO ' + world +
                '<small>painel por CASTELO.GUERREIRO &middot; baseado no Defense Health Check ' +
                'v1.2.2 (RedAlert / JawJaw)</small>'
            );
        })();

        // liga/desliga o seletor junto com a caixinha e recalcula ao trocar o ataque
        jQuery('#raCheckFetchIncomings').on('change', function () {
            jQuery('#raSupportMode').prop('disabled', !jQuery(this).is(':checked'));
            // refaz o cálculo (e cancela qualquer leitura de apoios que ainda esteja rodando)
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });
        jQuery('#raSupportMode').on('change', function () {
            jQuery('#raCalculateHealthCheckBtn').trigger('click');
        });

        setTimeout(() => {
            const nonEmptyValues = Object.values(unitAmounts).filter(
                (item) => item !== 0
            );
            if (nonEmptyValues.length) {
                jQuery('#raCalculateHealthCheckBtn').trigger('click');
            }
        }, 1);
    }

    // Action Handler: Check health of stack
    function handleCheckHealthStatus() {
        jQuery('#raCalculateHealthCheckBtn').on('click', async function (e) {
            e.preventDefault();

            jQuery(this).addClass('btn-disabled');
            setTimeout(() => {
                jQuery(this).removeClass('btn-disabled');
            }, 300);

            // collect user input
            const villageId = twSDK.getParameterByName('village');
            const shouldCheckIncomingSupport = jQuery(
                '#raCheckFetchIncomings'
            ).is(':checked');
            const thisRun = ++supportRunId;
            const supportMode = jQuery('#raSupportMode').val() || 'all';
            let incomingSupport = {};
            let supportInfoHtml = '';
            if (shouldCheckIncomingSupport) {
                if (supportMode === 'all') {
                    incomingSupport = await fetchIncomingSupport(villageId);
                } else {
                    const beforeAttack = await fetchSupportBeforeAttack(
                        supportMode.replace('attack:', ''),
                        thisRun
                    );
                    if (beforeAttack.aborted) return; // outro cálculo começou
                    incomingSupport = beforeAttack.troops;
                    supportInfoHtml = beforeAttack.infoHtml;
                }
            }
            if (supportInfoHtml) {
                jQuery('#raSupportInfo').html(supportInfoHtml).show();
            } else {
                jQuery('#raSupportInfo').hide().empty();
            }
            const isNightBonus = jQuery('#raNightBonus').is(':checked');
            const activeEffects = jQuery('#raUseEffects').is(':checked')
                ? readActiveDefenseEffects()
                : null;
            let morale = parseInt(jQuery('#raMorale').val());
            if (isNaN(morale)) morale = 100;
            morale = Math.max(1, Math.min(100, morale));

            // collect troop amounts
            let defTroops = countTotalTroops(incomingSupport);

            let offTroops = {};
            jQuery('.ra-unit-amounts .ra-input').each(function () {
                const unit = jQuery(this).attr('data-unit');
                const amount = jQuery(this).val();

                offTroops = {
                    ...offTroops,
                    [unit]: parseInt(amount) || 0,
                };
            });

            const nonEmptyValues = Object.values(offTroops).filter(
                (item) => item !== 0
            );

            if (!nonEmptyValues.length) {
                UI.ErrorMessage(twSDK.tt('Invalid input!'));
                return;
            }

            localStorage.setItem(
                `${scriptConfig.scriptData.prefix}_data`,
                JSON.stringify(offTroops)
            );

            // efeitos ativos: vão exatamente como o simulador espera (def_benefits)
            let flagToUse = getChosenFlag();
            let effectsWarn = '';
            if (activeEffects && activeEffects.generalPcts.length) {
                if (flagToUse) {
                    effectsWarn = twSDK.tt('Flag chosen in the panel was used instead of the general defense effect.');
                } else {
                    const simFlags = await loadSimulatorFlags();
                    const pct = activeEffects.generalPcts[0];
                    const re = new RegExp('(^|\\D)\\+?' + pct + '\\s*%');
                    const hit = simFlags.name && simFlags.options.find(
                        (o) => re.test(o.text) && /defes|defen/.test(normalizeText(o.text))
                    );
                    if (hit) {
                        flagToUse = { name: simFlags.name, value: hit.value, label: hit.text };
                    } else {
                        effectsWarn = twSDK.tt('Could not apply the general defense effect:') + ` +${pct}%`;
                    }
                }
            }
            jQuery('#raEffectsWarn').html(effectsWarn);
            const defBenefits = activeEffects ? activeEffects.benefits : [];

            const simulationUrl = buildSimulatorUrl(
                defTroops,
                offTroops,
                isNightBonus,
                morale,
                flagToUse,
                defBenefits
            );
            const simulationResults = await fetchSimulationResult(
                simulationUrl
            );

            let content = ``;
            if (simulationResults) {
                if (simulationResults > 10) {
                    content = `
                                <div class="info_box ra-alert-box ra-success">
                                    <img src="/graphic/stat/green.webp"> <b>${simulationResults}</b> ${twSDK.tt(
                        'more nukes like this are killed.'
                    )}</b>
                                    <a href="${simulationUrl}" target="_blank" rel="noreferrer">
                                        ${twSDK.tt('[SIM]')}
                                    </a>
                                </div>
                            `;
                } else {
                    content = `
                                <div class="info_box ra-alert-box">
                                    <img src="/graphic/stat/yellow.webp"> <b>${simulationResults}</b> ${twSDK.tt(
                        simulationResults === 1
                            ? 'more nuke like this is killed.'
                            : 'more nukes like this are killed.'
                    )}</b>
                                    <a href="${simulationUrl}" target="_blank" rel="noreferrer">
                                        ${twSDK.tt('[SIM]')}
                                    </a>
                                </div>
                            `;
                }
            } else {
                content = `
                            <div class="info_box ra-alert-box ra-danger">
                                <img src="/graphic/stat/red.webp"> <b>${twSDK.tt(
                                    'No nuke is killed!'
                                )}</b>
                                <a href="${simulationUrl}" target="_blank" rel="noreferrer">
                                    ${twSDK.tt('[SIM]')}
                                </a>
                            </div>
                        `;
            }

            jQuery('#raHealthCheckResult').fadeIn(300);
            jQuery('#raHealthCheckResult').html(content);
        });
    }

    // Action Handler: Reset script configuration
    function handleResetScriptConfig() {
        jQuery('#raResetConfigBtn').on('click', async () => {
            localStorage.removeItem(`${scriptConfig.scriptData.prefix}_data`);

            UI.SuccessMessage(twSDK.tt('Configuration was resetted!'));
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        });
    }

    // Helper: Calculate current stack size
    function calculateCurrentStack() {
        let units = {
            spear: 0,
            sword: 0,
            archer: 0,
            heavy: 0,
        };

        let rows = jQuery('#show_units table tr');

        for (let i = 0; i < rows.length; i++) {
            let currentRow = rows[i];
            let unit = currentRow
                .getElementsByTagName('a')[0]
                .getAttribute('data-unit');
            if (unit in units) {
                let count = currentRow.textContent.match(/\d+/gi).pop();
                units[unit] = parseInt(count);
            }
        }

        let totalPop =
            units['spear'] +
            units['sword'] +
            units['archer'] +
            6 * units['heavy'];
        let defCount = totalPop / 20724;
        let defVillages = Math.round(defCount * 100) / 100;
        let nukes =
            Math.round((0.205 * defCount * defCount + 1.079 * defCount) * 100) /
            100;

        return {
            defVillages,
            nukes,
        };
    }

    // Helper: Fetch the simulation result
    async function fetchSimulationResult(simulationUrl) {
        try {
            const villageEffects = await jQuery
                .get(simulationUrl)
                .then((response) => {
                    const parser = new DOMParser();
                    const htmlDoc = parser.parseFromString(
                        response,
                        'text/html'
                    );

                    try {
                        const simulationResults =
                            jQuery(htmlDoc).find('#simulation_result');
                        const result = jQuery(simulationResults)
                            .siblings('p')
                            ?.text()
                            ?.match(/\d+/)[0];

                        return result;
                    } catch (error) {
                        return 0;
                    }
                });

            return villageEffects;
        } catch (error) {
            UI.ErrorMessage(
                twSDK.tt('There was an error fetching simulation data!')
            );
            console.error(`${scriptInfo} Error: `, error);
        }
    }

    // ---- Efeitos ativos de defesa (caixa "Efeitos ativos" da visão geral) ----
    const EFFECT_UNIT_NAMES = [
        ['arqueiro a cavalo', 'marcher'], ['cavalaria leve', 'light'],
        ['cavalaria pesada', 'heavy'], ['arqueiro', 'archer'],
        ['lanceiro', 'spear'], ['espadachim', 'sword'], ['barbaro', 'axe'],
        ['machado', 'axe'], ['explorador', 'spy'], ['ariete', 'ram'],
        ['catapulta', 'catapult'], ['paladino', 'knight'], ['nobre', 'snob'],
        ['spearman', 'spear'], ['swordsman', 'sword'], ['axeman', 'axe'],
        ['scout', 'spy'], ['archer', 'archer'], ['light cavalry', 'light'],
        ['heavy cavalry', 'heavy'], ['mounted archer', 'marcher'],
    ];

    const UNIT_PT = {
        spear: 'lanceiro', sword: 'espadachim', axe: 'bárbaro', archer: 'arqueiro',
        spy: 'explorador', light: 'cav. leve', marcher: 'arq. a cavalo',
        heavy: 'cav. pesada', ram: 'aríete', catapult: 'catapulta',
        knight: 'paladino', snob: 'nobre',
    };

    function normalizeText(t) {
        return (t || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Lê só os efeitos de DEFESA. Devolve { night, general, units, list }
    function readActiveDefenseEffects() {
        const result = { night: false, general: 0, generalPcts: [], wall: 0, siege: 0, units: {}, benefits: [], list: [], found: false };
        const $title = jQuery('h4, h3, .head')
            .filter(function () {
                return /^(efeitos ativos|active effects)/i.test(
                    jQuery(this).text().trim()
                );
            })
            .first();
        if (!$title.length) return result;
        let $box = $title.closest('.vis');
        if (!$box.length) $box = $title.parent();
        result.found = true;
        $box.find('tr, li').each(function () {
            if (jQuery(this).find('tr, li').length) return; // só as linhas de baixo
            const text = jQuery(this).text().replace(/\s+/g, ' ').trim();
            const full = text + ' ' + (jQuery(this).find('[title]').attr('title') || '');
            const norm = normalizeText(full);
            // eficácia da muralha: "+15% eficácia da muralha" (não tem a palavra defesa)
            if (/eficacia da muralha|wall efficacy|wall effectiveness/.test(norm)) {
                const wp = parseFloat(
                    ((norm.match(/([+-]?\d+(?:[.,]\d+)?)\s*%/) || [])[1] || '').replace(',', '.')
                );
                if (!isNaN(wp)) {
                    result.wall += wp;
                    result.benefits.push({ type: 'b_walleffectiveness', inputs: [wp] });
                    result.list.push({ text, note: twSDK.tt('wall') });
                }
                return;
            }
            // defesa contra cerco ("+50% na força de defesa vs cerco" / "edifícios mais
            // resistentes a armas de cerco"): no simulador é o efeito b_resistdemolition
            if (
                /cerco|siege/.test(norm) &&
                /vs\b|contra|against|resisten/.test(norm) &&
                !/velocidade|producao|speed|production/.test(norm)
            ) {
                const sp = parseFloat(
                    ((norm.match(/([+-]?\d+(?:[.,]\d+)?)\s*%/) || [])[1] || '').replace(',', '.')
                );
                if (!isNaN(sp)) {
                    result.siege += sp;
                    result.benefits.push({ type: 'b_resistdemolition', inputs: [sp] });
                    result.list.push({ text, note: twSDK.tt('vs siege') });
                }
                return;
            }
            if (!/defes|defen/.test(norm)) return;
            if (/velocidade|producao|speed|production/.test(norm)) return;
            // Se o efeito fala de ataque E defesa, pega a % que é da defesa:
            // "+10% poder de ataque e defesa" -> 10 | "+10% ataque, +5% defesa" -> 5
            const parts = [...norm.matchAll(/([+-]?\d+(?:[.,]\d+)?)\s*%((?:(?![+-]?\d+(?:[.,]\d+)?\s*%).)*)/g)];
            if (!parts.length) return;
            const defPart = parts.find((m) => /defes|defen/.test(m[2])) || parts[0];
            const pct = parseFloat(defPart[1].replace(',', '.'));
            if (isNaN(pct)) return;
            if (/\bvs\b|versus|contra|against/.test(norm)) {
                // efeito condicional (ex.: defesa vs cerco): o simulador não tem como
                // aplicar isso só em parte, então não entra na conta
                result.list.push({ text, note: twSDK.tt('not counted: only works against some attacks'), skipped: true });
                return;
            }
            const unitHit = EFFECT_UNIT_NAMES.find(([n]) =>
                new RegExp('^' + n + '\\b|\\b' + n + '\\s*:').test(norm)
            );
            if (unitHit) {
                result.units[unitHit[1]] = (result.units[unitHit[1]] || 0) + pct;
                result.benefits.push({ type: 'b_unitstat', inputs: [pct, unitHit[1], 'defense_all'] });
                result.list.push({ text, note: unitHit[0] });
            } else if (pct === 100) {
                // +100% de defesa em geral = bônus noturno
                result.list.push({ text, note: twSDK.tt('not counted: use the night bonus box'), skipped: true });
            } else {
                result.general += pct;
                result.generalPcts.push(pct);
                result.list.push({ text, note: twSDK.tt('all troops (flag field)') });
            }
        });
        return result;
    }

    function renderEffectsInfo() {
        const $info = jQuery('#raEffectsInfo');
        if (!jQuery('#raUseEffects').is(':checked')) return $info.hide().empty();
        const eff = readActiveDefenseEffects();
        let html = '';
        if (!eff.list.length) {
            html = twSDK.tt('No active defense effect found in this village.');
        } else {
            html = eff.list
                .map((e) => `&bull; <b>${e.text}</b> <small>(${e.note})</small>`)
                .join('<br>');
            const totals = Object.entries(eff.units).map(
                ([u, v]) => `${UNIT_PT[u] || u} ${v > 0 ? '+' : ''}${v}%`
            );
            if (eff.siege) totals.push(`${twSDK.tt('defense vs siege')} ${eff.siege > 0 ? '+' : ''}${eff.siege}%`);
            if (eff.wall) totals.push(`${twSDK.tt('wall efficiency (approximate)')} ${eff.wall > 0 ? '+' : ''}${eff.wall}%`);
            if (eff.general) totals.unshift(`${twSDK.tt('all troops')} ${eff.general > 0 ? '+' : ''}${eff.general}%`);
            if (totals.length) {
                html += `<br><b>${twSDK.tt('Total:')}</b> ${totals.join(' &middot; ')}`;
            }
            html += `<br><small>${twSDK.tt(
                'Effects are read from now. If the attack arrives at another time, check them.'
            )}</small>`;
        }
        $info.html(html).show();
    }

    // ---- Bandeira de defesa ----
    // As opções (nome do campo e valores) são lidas da própria página do simulador,
    // assim o script não depende de nomes que eu só estaria chutando.
    let flagSimCache = null;
    async function loadSimulatorFlags() {
        if (flagSimCache) return flagSimCache;
        flagSimCache = { name: null, options: [] };
        try {
            const html = await jQuery.get(
                `${game_data.link_base_pure}place&mode=sim`
            );
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const selects = jQuery(doc)
                .find('select')
                .filter(function () {
                    return /flag/i.test(jQuery(this).attr('name') || '');
                })
                .toArray();
            // prefere o campo do defensor; senão, o que não for do atacante
            const sel =
                selects.find((el) => /def/i.test(el.name)) ||
                selects.find((el) => !/att/i.test(el.name));
            if (sel) {
                flagSimCache.name = sel.name;
                flagSimCache.options = jQuery(sel)
                    .find('option')
                    .toArray()
                    .map((o) => ({
                        value: o.value,
                        text: jQuery(o).text().trim(),
                    }))
                    .filter((o) => o.value !== '' && o.value !== '0');
            }
        } catch (error) {
            console.error(`${scriptInfo} Error: `, error);
        }
        return flagSimCache;
    }

    // Tenta descobrir a bandeira de defesa que está na aldeia (página de visão geral)
    function detectVillageFlag(options) {
        const imgs = jQuery('#contentContainer img, #content_value img')
            .filter(function () {
                const txt = [
                    jQuery(this).attr('src'),
                    jQuery(this).attr('title'),
                    jQuery(this).attr('alt'),
                ].join(' ');
                return /flag/i.test(txt) && /def|defes/i.test(txt);
            })
            .toArray();
        for (const img of imgs) {
            const txt = [img.src, img.title, img.alt].join(' ');
            const level = (txt.match(/(\d+)(?!.*\d)/) || [])[1];
            if (!level) continue;
            const found = options.find((o) =>
                new RegExp('(^|\\D)' + level + '(\\D|$)').test(o.text + ' ' + o.value)
            );
            if (found) return found;
        }
        return null;
    }

    async function setupFlagSelect() {
        const $sel = jQuery('#raFlagSelect');
        if ($sel.data('ready')) return updateFlagInfo();
        const sim = await loadSimulatorFlags();
        if (!sim.name || !sim.options.length) {
            $sel.hide();
            jQuery('#raFlagInfo').html(
                twSDK.tt('Could not read the flags from the simulator.')
            );
            return;
        }
        let opts = `<option value="auto">${twSDK.tt('From this village (automatic)')}</option>`;
        opts += `<option value="none">${twSDK.tt('No flag')}</option>`;
        sim.options.forEach((o) => {
            opts += `<option value="v:${o.value}">${o.text}</option>`;
        });
        $sel.html(opts).data('ready', true);
        updateFlagInfo();
    }

    // Qual bandeira entra na conta agora? => { name, value, label } ou null
    function getChosenFlag() {
        if (!jQuery('#raUseFlag').is(':checked') || !flagSimCache || !flagSimCache.name) {
            return null;
        }
        const choice = jQuery('#raFlagSelect').val();
        if (choice === 'none' || !choice) return null;
        if (choice === 'auto') {
            const f = detectVillageFlag(flagSimCache.options);
            return f ? { name: flagSimCache.name, value: f.value, label: f.text } : null;
        }
        const value = choice.replace('v:', '');
        const f = flagSimCache.options.find((o) => o.value === value);
        return { name: flagSimCache.name, value, label: f ? f.text : value };
    }

    function updateFlagInfo() {
        const choice = jQuery('#raFlagSelect').val();
        let html = '';
        if (choice === 'auto') {
            const f = detectVillageFlag(flagSimCache.options);
            html = f
                ? `${twSDK.tt('Flag found in this village:')} <b>${f.text}</b>`
                : twSDK.tt('No defense flag found in this village. Pick one to test:');
        }
        html += `<br>${twSDK.tt('Church is always counted.')}`;
        jQuery('#raFlagInfo').html(html);
    }

    // Helper: Build the simulation URL
    function buildSimulatorUrl(defTroops, offTroops, isNightBonus, morale, flag, defBenefits) {
        let wall = parseInt(jQuery('#raWallLevel').val());
        if (isNaN(wall)) wall = parseInt(game_data.village.buildings.wall) || 0;
        wall = Math.max(0, Math.min(20, wall));
        const villageId = game_data.village.id;

        let queryParams = `&mode=sim&simulate&def_wall=${wall}&id=${villageId}`;

        // def unit amounts
        Object.entries(defTroops).forEach(
            ([unit, amount]) => (queryParams += `&def_${unit}=${amount}`)
        );

        // off unit amounts
        Object.entries(offTroops).forEach(
            ([unit, amount]) => (queryParams += `&att_${unit}=${amount}`)
        );

        // church
        const villageBuildings = Object.keys(game_data.village.buildings);
        if (
            villageBuildings.includes('church') ||
            villageBuildings.includes('church_f')
        ) {
            queryParams += `&belief_def=on&belief_att=on`;
        }

        // efeitos ativos do defensor (formato do próprio simulador: lista em JSON)
        queryParams += `&def_benefits=${encodeURIComponent(JSON.stringify(defBenefits || []))}`;
        queryParams += '&att_benefits=%5B%5D';

        // TODO: nightbonus
        if (isNightBonus) queryParams += '&night=on';

        // bandeira de defesa escolhida (nome do campo lido do próprio simulador)
        if (flag && flag.name) {
            queryParams += `&${flag.name}=${encodeURIComponent(flag.value)}`;
        }

        // moral do atacante (só vai na URL quando for menor que 100%)
        if (morale && morale < 100) queryParams += `&morale_type=morale&moral=${morale}`;

        return `${game_data.link_base_pure}place${queryParams}`;
    }

    // Helper: formata a hora do servidor (hh:mm:ss dd/mm) a partir de um endtime (segundos)
    function formatArrival(endTime) {
        const nowServerSec =
            typeof Timing !== 'undefined' && Timing.getCurrentServerTime
                ? Timing.getCurrentServerTime() / 1000
                : Date.now() / 1000;
        const remaining = Math.max(0, endTime - nowServerSec);
        const arrival = new Date(
            twSDK.getServerDateTimeObject().getTime() + remaining * 1000
        );
        const hhmmss =
            twSDK.zeroPad(arrival.getHours(), 2) +
            ':' +
            twSDK.zeroPad(arrival.getMinutes(), 2) +
            ':' +
            twSDK.zeroPad(arrival.getSeconds(), 2);
        const date =
            twSDK.zeroPad(arrival.getDate(), 2) +
            '/' +
            twSDK.zeroPad(arrival.getMonth() + 1, 2);
        return { clock: hhmmss, date: date, remaining: remaining };
    }

    // Helper: lê os comandos que estão chegando na aldeia (ataques e apoios) da visão geral
    function collectIncomingCommands() {
        const commands = [];
        jQuery('#commands_incomings tr').each(function () {
            const row = jQuery(this);

            let id = row.find('span.quickedit[data-id]').first().attr('data-id');
            if (!id) {
                const href = row.find('a[href*="info_command"]').first().attr('href') || '';
                const m = href.match(/[?&]id=(\d+)/);
                if (m) id = m[1];
            }
            if (!id) return;

            const endTime = parseInt(
                row.find('[data-endtime]').first().attr('data-endtime')
            );
            if (!endTime) return;

            const imgSrc = row.find('img').first().attr('src') || '';
            const label = (
                row.find('.quickedit-label').first().text() || row.text()
            )
                .replace(/\s+/g, ' ')
                .trim();

            let type = null;
            if (/support/i.test(imgSrc)) type = 'support';
            else if (/attack|snob/i.test(imgSrc)) type = 'attack';
            else if (/apoio|support/i.test(label)) type = 'support';
            if (!type) return;

            commands.push({ id: String(id), type, endTime, label });
        });
        return commands;
    }

    // Helper: opções do seletor de apoio
    function buildSupportModeOptions() {
        let options = `<option value="all">${twSDK.tt('All incoming support')}</option>`;

        const attacks = collectIncomingCommands()
            .filter((cmd) => cmd.type === 'attack')
            .sort((a, b) => a.endTime - b.endTime);

        attacks.forEach((attack, index) => {
            const { clock, date, remaining } = formatArrival(attack.endTime);
            const inTime = twSDK.secondsToHms(Math.round(remaining));
            const first = index === 0 ? ` (${twSDK.tt('first attack')})` : '';
            options += `<option value="attack:${attack.id}">${twSDK.tt(
                'Only support arriving before:'
            )} ${clock} ${date} - ${twSDK.tt('in')} ${inTime}${first}</option>`;
        });

        return options;
    }

    // Helper: lê as tropas de um comando de apoio chegando (página info_command)
    // Cache dos apoios já lidos (o comando não muda depois de enviado), guardado no
    // navegador: na próxima vez só os apoios novos precisam ser buscados.
    const SUPPORT_CACHE_KEY = 'defenseHealthCheck_supportTroops';
    const supportTroopsCache = (function loadSupportCache() {
        const out = {};
        try {
            const saved = JSON.parse(localStorage.getItem(SUPPORT_CACHE_KEY) || '{}');
            const limit = Date.now() - 3 * 24 * 3600 * 1000; // guarda por 3 dias
            Object.entries(saved).forEach(([id, v]) => {
                if (v && v.t > limit && v.troops) out[id] = v.troops;
            });
        } catch (e) {}
        return out;
    })();
    const supportCacheTimes = {};
    function saveSupportCache() {
        try {
            const saved = JSON.parse(localStorage.getItem(SUPPORT_CACHE_KEY) || '{}');
            Object.entries(supportTroopsCache).forEach(([id, troops]) => {
                if (!saved[id]) saved[id] = { t: supportCacheTimes[id] || Date.now(), troops };
            });
            const ids = Object.keys(saved);
            if (ids.length > 3000) {
                ids.sort((a, b) => saved[a].t - saved[b].t)
                    .slice(0, ids.length - 3000)
                    .forEach((id) => delete saved[id]);
            }
            localStorage.setItem(SUPPORT_CACHE_KEY, JSON.stringify(saved));
        } catch (e) {}
    }
    let supportRunId = 0; // cada cálculo novo cancela o anterior
    async function fetchSupportCommandTroops(commandId) {
        if (supportTroopsCache[commandId]) return supportTroopsCache[commandId];

        const url = `${game_data.link_base_pure}info_command&id=${commandId}&type=other`;
        const response = await jQuery.get(url);
        const doc = jQuery('<div></div>').append(jQuery.parseHTML(response));

        const troops = {};
        doc.find('[class*="unit-item-"]').each(function () {
            const match = (jQuery(this).attr('class') || '').match(
                /unit-item-([a-z_]+)/
            );
            if (!match) return;
            const amount = parseInt(jQuery(this).text().replace(/\D/g, ''));
            if (!isNaN(amount)) troops[match[1]] = amount;
        });

        // plano B: cabeçalho com ícones das unidades + linha de números
        if (!Object.keys(troops).length) {
            doc.find('table').each(function () {
                const table = jQuery(this);
                const headers = table
                    .find('th img[src*="unit_"], th [data-unit]')
                    .map(function () {
                        const unitFromAttr = jQuery(this).attr('data-unit');
                        if (unitFromAttr) return unitFromAttr;
                        const m = (jQuery(this).attr('src') || '').match(
                            /unit_([a-z_]+)\./
                        );
                        return m ? m[1] : null;
                    })
                    .get();
                if (!headers.length) return;

                const cells = table.find('tr').has('td').last().find('td');
                headers.forEach((unit, i) => {
                    const amount = parseInt(
                        jQuery(cells[cells.length - headers.length + i])
                            .text()
                            .replace(/\D/g, '')
                    );
                    if (unit && !isNaN(amount)) troops[unit] = amount;
                });
                if (Object.keys(troops).length) return false;
            });
        }

        if (Object.keys(troops).length) {
            supportTroopsCache[commandId] = troops;
            supportCacheTimes[commandId] = Date.now();
        }
        return troops;
    }

    // Helper: soma só o apoio que chega antes do ataque escolhido
    async function fetchSupportBeforeAttack(attackId, runId) {
        const commands = collectIncomingCommands();
        const attack = commands.find(
            (cmd) => cmd.type === 'attack' && cmd.id === String(attackId)
        );

        if (!attack) {
            UI.ErrorMessage(twSDK.tt('Attack not found, using all support.'));
            return {
                troops: await fetchIncomingSupport(
                    twSDK.getParameterByName('village')
                ),
                infoHtml: '',
            };
        }

        const supports = commands
            .filter((cmd) => cmd.type === 'support')
            .sort((a, b) => a.endTime - b.endTime);
        const counted = supports.filter((cmd) => cmd.endTime < attack.endTime);
        const leftOut = supports.filter((cmd) => cmd.endTime >= attack.endTime);

        const troops = {};
        const rows = [];
        let failed = 0;

        const pending = counted.filter((cmd) => !supportTroopsCache[cmd.id]);
        const showProgress = (done) => {
            if (!pending.length) return;
            let html = `<b>${twSDK.tt('Reading support commands...')}</b> ${done}/${pending.length}`;
            if (pending.length > 40) {
                html += `<br><small>${twSDK.tt('This can take a while. Commands already read are saved for next time.')}</small>`;
            }
            jQuery('#raSupportInfo')
                .html(`<div class="info_box ra-alert-box ra-support-info">${html}</div>`)
                .show();
        };
        showProgress(0);

        // lê 2 comandos por vez, com pausa entre os pedidos de cada um
        let nextIndex = 0;
        let done = 0;
        const readOne = async (cmd) => {
            for (let attempt = 0; attempt < 2; attempt++) {
                try {
                    const t = await fetchSupportCommandTroops(cmd.id);
                    if (Object.keys(t).length) return t;
                } catch (error) {
                    console.error(`${scriptInfo} Error: `, error);
                }
                await new Promise((r) => setTimeout(r, 1000));
            }
            return {};
        };
        const worker = async () => {
            while (nextIndex < pending.length) {
                if (runId !== undefined && runId !== supportRunId) return;
                const cmd = pending[nextIndex++];
                await readOne(cmd);
                done++;
                showProgress(done);
                await new Promise((r) => setTimeout(r, 300));
            }
        };
        await Promise.all([worker(), worker()]);
        saveSupportCache();
        if (runId !== undefined && runId !== supportRunId) return { aborted: true };

        for (const cmd of counted) {
            const cmdTroops = supportTroopsCache[cmd.id] || {};
            const entries = Object.entries(cmdTroops).filter(([, n]) => n > 0);
            if (!entries.length) failed++;
            entries.forEach(([unit, amount]) => {
                troops[unit] = (troops[unit] || 0) + amount;
            });
            rows.push({ cmd, entries, counted: true });
        }
        leftOut.forEach((cmd) => rows.push({ cmd, entries: [], counted: false }));
        rows.sort((a, b) => a.cmd.endTime - b.cmd.endTime);

        if (failed) {
            UI.ErrorMessage(
                twSDK.tt(
                    'Could not read the troops of {n} support command(s)!'
                ).replace('{n}', failed)
            );
        }

        const attackTime = formatArrival(attack.endTime);
        const tableRows = rows
            .map(({ cmd, entries, counted: isCounted }) => {
                const when = formatArrival(cmd.endTime);
                const troopsText = entries
                    .map(
                        ([unit, amount]) =>
                            `<img src="/graphic/unit/unit_${unit}.webp" alt="${unit}" style="height:14px;vertical-align:middle"> ${twSDK.formatAsNumber(
                                amount
                            )}`
                    )
                    .join(' &nbsp; ');
                return `
                        <tr class="${isCounted ? '' : 'ra-support-out'}">
                            <td>${when.clock} ${when.date}</td>
                            <td>${troopsText || '-'}</td>
                            <td>${
                                isCounted
                                    ? twSDK.tt('counted')
                                    : twSDK.tt('left out')
                            }</td>
                        </tr>
                    `;
            })
            .join('');

        const summary = counted.length
            ? `<b>${twSDK.tt('Support counted')}:</b> ${counted.length} ${twSDK.tt(
                  'of'
              )} ${supports.length} ${twSDK.tt(
                  'support commands on the way'
              )} (${twSDK.tt('arrive before the attack at')} ${attackTime.clock} ${attackTime.date}).`
            : `<b>${twSDK.tt('No support arrives before this attack.')}</b>`;

        const infoHtml = `
                <div class="info_box ra-alert-box ra-support-info">
                    <div>${summary}</div>
                    ${
                        rows.length
                            ? `<details><summary>${twSDK.tt(
                                  'Details'
                              )}</summary><table>${tableRows}</table></details>`
                            : ''
                    }
                </div>
            `;

        return { troops, infoHtml };
    }

    // Fetch incomings information for village
    async function fetchIncomingSupport(villageId) {
        try {
            const urlToFetch = TribalWars.buildURL('get', 'place', {
                mode: 'call',
                village: villageId,
                target: villageId,
            });
            const response = await jQuery.get(urlToFetch);
            const htmlDoc = jQuery.parseHTML(response);
            const troopsRows = jQuery(htmlDoc).find('#support_sum tbody tr');

            let troopsInVillage = {};
            game_data.units.forEach((unit) => {
                troopsRows.each(function () {
                    const unitAmount = jQuery(this)
                        .find(`td[data-unit="${unit}"]`)
                        .text()
                        .trim();
                    if (unitAmount) {
                        troopsInVillage = {
                            ...troopsInVillage,
                            [unit]: parseInt(unitAmount),
                        };
                    }
                });
            });

            return troopsInVillage;
        } catch (error) {
            UI.ErrorMessage(error.message);
            console.error(`${scriptInfo} Error: `, error);
        }
    }

    // Helper: Sum total troops
    function countTotalTroops(incomingSupport) {
        let currentVillageUnits = {};
        jQuery('#unit_overview_table tbody tr.all_unit').each(function () {
            const unit = jQuery(this).find('.unit_link').attr('data-unit');
            const amount = jQuery(this).find('[data-count]').text().trim();
            currentVillageUnits = {
                ...currentVillageUnits,
                [unit]: amount,
            };
        });

        let totalTroops = {};
        game_data.units.forEach((unit) => {
            const unitAmountInc = parseInt(incomingSupport[unit]) || 0;
            const unitAmountCurrent = parseInt(currentVillageUnits[unit]) || 0;

            if (unitAmountInc || unitAmountCurrent) {
                totalTroops = {
                    ...totalTroops,
                    [unit]: unitAmountInc + unitAmountCurrent,
                };
            }
        });

        return totalTroops;
    }
})();
