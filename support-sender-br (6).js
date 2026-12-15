/*
 * Painel de Apoio em Massa - por CASTELO.GUERREIRO
 *
 * Baseado no "Support Sender" de Costache Madalin (o original nao declara licenca; os creditos
 * foram mantidos no painel). O que esta versao faz:
 *   1. Escolha do GRUPO de aldeias (troca o grupo do proprio jogo quando a tabela mostra outro)
 *   2. Distribuicao: FRACIONADO (um pouco de cada aldeia) ou CONCENTRADO (poucas aldeias, as mais
 *      proximas do alvo primeiro). Caixinha opcional para POUPAR as mais proximas (usa as mais longes)
 *   3. Envio: tudo junto, so as RAPIDAS (cav. pesada, cav. leve, explorador), so LANCEIROS (+arqueiro) ou so ESPADACHIM
 *   4. RESERVA opcional por aldeia: em UNIDADES ou em %, tropa por tropa
 *   4b. VARIOS DESTINOS (fila): divide a quantidade entre as aldeias de destino e preenche um destino
 *      por vez (o jogo aceita um destino por pagina; voce envia e abre o proximo). Nada e enviado sozinho.
 *   5. Atalhos 25% / 50% / 75% / Tudo, botao "max", meta de populacao
 *   6. Sem arquivo do Dropbox, sem contador externo
 *
 * O script SO PREENCHE os campos da pagina. Voce confere e clica no botao de enviar do proprio jogo.
 *
 * Barra de acesso rapido (heavyCav = populacao da cavalaria pesada):
 *   javascript:var heavyCav=4;$.getScript('https://cdn.jsdelivr.net/gh/USUARIO/REPO@main/support-sender-br.js');void 0;
 */
(function () {
  'use strict';

  var AUTOR = 'CASTELO.GUERREIRO';
  var TRIBO = 'Os Nômades';
  var SIGLA = 'OND';
  var MUNDO = String(game_data.world || 'br143').toUpperCase();
  var BANNER = 'data:image/jpeg;base64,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';

  // ------------------------- ENTRADA -------------------------

  var heavyCav = Number(window.heavyCav) > 0 ? Number(window.heavyCav) : 4;

  if (!/screen=place/.test(location.href) || !/mode=call/.test(location.href)) {
    UI.InfoMessage('Indo para o apoio em massa da Praça de Reunião. Clique no script de novo lá.', 3000);
    setTimeout(function () {
      location.href = game_data.link_base_pure + 'place&mode=call';
    }, 800);
    return;
  }

  var irPara = (typeof window.__ssIrPara === 'function') ? window.__ssIrPara : function (u) { window.location.href = u; };

  var units = Array.from(game_data.units).filter(function (u) {
    return u !== 'snob' && u !== 'militia' && u !== 'knight';
  });
  // tropas defensivas que aparecem no painel (na ordem de exibicao)
  var COLUNAS = ['spear', 'sword', 'archer', 'heavy', 'light', 'spy'];
  var exibidas = COLUNAS.filter(function (u) { return units.indexOf(u) !== -1; });
  var comArqueiro = game_data.units.indexOf('archer') !== -1;

  var NOMES = { spear: 'Lanceiro', sword: 'Espadachim', archer: 'Arqueiro', heavy: 'Cav. pesada', light: 'Cav. leve', spy: 'Explorador' };
  var PLURAL = { spear: 'lanceiros', sword: 'espadachins', archer: 'arqueiros', heavy: 'cav. pesadas', light: 'cav. leves', spy: 'exploradores' };
  var RAPIDAS = ['heavy', 'light', 'spy'];        // chegam antes
  var LANCEIROS = ['spear', 'archer'];            // mesma velocidade (18 min/campo)
  var ESPADACHINS = ['sword'];                    // a mais lenta (22 min/campo)
  var POP_LEVE = 4;

  // ------------------------- ESTADO -------------------------

  var groupCoords = null;          // Set com as coordenadas do grupo escolhido (null = sem filtro)
  var lastTotals = {};             // ultimo total disponivel por unidade (exato, em tropas)
  var lastPop = 0;
  var CHAVE_CONFIG = game_data.world + 'support_sender_settings_br2';
  var CHAVE_FILA = game_data.world + 'support_sender_queue_br';

  // ------------------------- UTIL -------------------------

  function fmt(n) { return Number(n || 0).toLocaleString('pt-BR'); }

  function aviso(msg, tipo) {
    var st = $('#ss_status');
    st.removeClass('ss-ok ss-err ss-info').addClass(tipo === 'ok' ? 'ss-ok' : tipo === 'erro' ? 'ss-err' : 'ss-info').text(msg);
    try {
      if (tipo === 'ok') UI.SuccessMessage(msg, 3500);
      else if (tipo === 'erro') UI.ErrorMessage(msg, 4500);
      else UI.InfoMessage(msg, 3000);
    } catch (e) { /* sem UI */ }
  }

  // ------------------------- ESTILO -------------------------

  function addCssStyle() {
    $('#ss_style').remove();
    var css = `
    #ss_panel{position:fixed;z-index:13000;width:720px;max-width:98vw;max-height:calc(100vh - 70px);overflow:hidden;display:flex;flex-direction:column;
      background:linear-gradient(#211c17,#14110e);border:3px solid #6b5a43;border-radius:12px;
      box-shadow:0 0 0 2px #0e0c0a,0 0 0 4px #a28c5c,0 10px 30px rgba(0,0,0,.65);color:#eadfc8;font-size:13px;line-height:1.38;text-align:left}
    #ss_panel *{box-sizing:border-box}
    #ss_body{flex:1 1 auto;min-height:0;overflow-y:auto}
    #ss_body::-webkit-scrollbar{width:9px}#ss_body::-webkit-scrollbar-thumb{background:#6b5a43;border-radius:6px}#ss_body::-webkit-scrollbar-track{background:#14110e}
    #ss_panel .ss-head,#ss_panel .ss-corrente,#ss_panel .ss-foot{flex:0 0 auto}
    #ss_panel .ss-head{display:flex;align-items:center;gap:14px;padding:9px 14px;cursor:move;
      background:linear-gradient(#4d4236,#221d18);border-bottom:2px solid #a28c5c;border-radius:9px 9px 0 0}
    #ss_panel .ss-banner{height:58px;width:58px;object-fit:cover;border-radius:50%;border:2px solid #b8a06a;
      box-shadow:0 0 0 2px #0e0c0a,0 3px 8px rgba(0,0,0,.7);display:block}
    #ss_panel .ss-title{flex:1}
    #ss_panel .ss-t1{font-size:20px;font-weight:bold;letter-spacing:1.5px;color:#f0d79a;text-shadow:0 2px 3px #000}
    #ss_panel .ss-world{display:inline-block;background:#8b2a22;color:#fff;border:1px solid #c9a24a;border-radius:10px;
      padding:0 9px;font-size:11px;letter-spacing:.5px;margin-left:8px;vertical-align:middle;text-shadow:none}
    #ss_panel .ss-t2{font-size:11.5px;color:#cdbb92;letter-spacing:.8px;margin-top:2px}
    #ss_panel .ss-ctrl a{display:inline-block;width:30px;height:30px;line-height:28px;text-align:center;margin-left:6px;
      border:1px solid #a28c5c;border-radius:6px;color:#e6cd94;cursor:pointer;font-size:16px;text-decoration:none;background:#1c1814}
    #ss_panel .ss-ctrl a:hover{background:#a28c5c;color:#1b1303}
    #ss_panel .ss-corrente{height:7px;background:repeating-linear-gradient(90deg,#9a9a9a 0 9px,#2d2a27 9px 13px);border-bottom:1px solid #0e0c0a}
    #ss_panel .ss-card{margin:10px 12px;padding:10px 12px;background:#282119;border:1px solid #4a3f33;border-left:4px solid #8b2a22;border-radius:8px}
    #ss_panel .ss-card h3{margin:0 0 8px 0;font-size:13px;letter-spacing:.6px;color:#e6cd94;text-transform:uppercase;font-weight:bold}
    #ss_panel .ss-n{display:inline-block;width:21px;height:21px;line-height:19px;text-align:center;border-radius:50%;
      background:#8b2a22;color:#fff;border:1px solid #c9a24a;margin-right:7px;font-size:12px}
    #ss_panel .ss-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    #ss_panel select{background:#120f0c;color:#f3ead0;border:1px solid #6b5a43;border-radius:6px;padding:6px;font-size:13px;min-width:260px;max-width:100%}
    #ss_panel input[type=number],#ss_panel input[type=datetime-local]{background:#120f0c;color:#f3ead0;border:1px solid #6b5a43;
      border-radius:6px;padding:5px 6px;font-size:13px;width:96px;text-align:center}
    #ss_panel input[type=datetime-local]{width:auto}
    #ss_panel input:focus,#ss_panel select:focus,#ss_panel textarea:focus{outline:none;border-color:#e6cd94;box-shadow:0 0 0 2px rgba(230,205,148,.2)}
    #ss_panel .ss-badge{color:#b3a283;font-size:12px}
    #ss_panel .ss-warn{margin-top:8px;padding:8px 10px;border:1px solid #c98a14;background:#3a2a0a;border-radius:8px;color:#ffd87a}
    #ss_panel .ss-btn{display:inline-block;margin-left:8px;padding:4px 10px;border-radius:6px;background:#c9a24a;color:#1b1303;
      font-weight:bold;cursor:pointer;text-decoration:none}
    #ss_panel .ss-quick{margin-bottom:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
    #ss_panel .ss-quick span{color:#b3a283;margin-right:4px}
    #ss_panel .ss-chip{padding:5px 13px;border:1px solid #a28c5c;border-radius:999px;background:#1c1814;color:#e6cd94;cursor:pointer;font-weight:bold;font-size:12px}
    #ss_panel .ss-chip:hover{background:#a28c5c;color:#1b1303}
    #ss_panel table.ss-units{width:100%;border-collapse:collapse}
    #ss_panel table.ss-units th{background:#15120f !important;background-image:none !important;color:#e6cd94 !important;text-shadow:none !important;font-weight:bold;font-size:11px;text-transform:uppercase;letter-spacing:.6px;padding:6px 4px;border-bottom:1px solid #6b5a43}
    #ss_panel table.ss-units td{padding:5px 4px;text-align:center;border-bottom:1px solid #3a3027;background:transparent !important;color:#eadfc8}
    #ss_panel table.ss-units tr:hover td{background:#31281e !important}
    #ss_panel table.ss-units td.ss-un{text-align:left;white-space:nowrap}
    #ss_panel table.ss-units td.ss-un img{vertical-align:middle;margin-right:6px}
    #ss_panel .ss-av{font-weight:bold;color:#fff}
    #ss_panel .ss-max{margin-left:6px;color:#e6cd94;cursor:pointer;font-size:11px;text-decoration:underline}
    #ss_panel input.ss-over{border-color:#e5534b;background:#3a1210}
    #ss_panel .ss-pop{margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;color:#b3a283}
    #ss_panel .ss-pop b{color:#fff}
    #ss_panel .ss-sub{margin-top:10px;color:#b3a283;font-weight:bold;letter-spacing:.3px}
    #ss_panel .ss-seg{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
    #ss_panel .ss-seg input{position:absolute;opacity:0;pointer-events:none}
    #ss_panel .ss-seg label{padding:7px 13px;border:1px solid #5a4a38;border-radius:999px;background:#1c1814;color:#eadfc8;cursor:pointer;font-size:12.5px;transition:border-color .15s,background .15s}
    #ss_panel .ss-seg label small{display:block;font-size:10.5px;color:#b3a283;margin-top:1px}
    #ss_panel .ss-seg input:checked + label{background:linear-gradient(#e6cd94,#b8964f);border-color:#f3e2b0;color:#1b1303;font-weight:bold}
    #ss_panel .ss-seg input:checked + label small{color:#3b2c04}
    #ss_panel .ss-seg label:hover{border-color:#e6cd94}
    #ss_panel .ss-big label{padding:9px 16px}
    #ss_panel .ss-off{opacity:.38;pointer-events:none}
    #ss_panel details.ss-card summary{cursor:pointer;color:#e6cd94;font-weight:bold;text-transform:uppercase;font-size:12.5px}
    #ss_panel .ss-adv{margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}
    #ss_panel .ss-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:12px 0 0 0;padding:10px 12px;
      position:sticky;bottom:0;background:#14110e;border-top:1px solid #3a3027;z-index:2}
    #ss_panel .ss-primary{padding:12px 34px;border:1px solid #f3e2b0;border-radius:10px;cursor:pointer;font-size:16px;font-weight:bold;letter-spacing:1px;
      color:#fff2d0;background:linear-gradient(#b3372c,#7a1f18);text-shadow:0 1px 2px #000;box-shadow:0 2px 8px rgba(0,0,0,.6)}
    #ss_panel .ss-primary:hover{background:linear-gradient(#c9453a,#8b2a22)}
    #ss_panel .ss-second{padding:10px 18px;border:1px solid #a28c5c;border-radius:10px;cursor:pointer;color:#e6cd94;background:#1c1814;font-weight:bold}
    #ss_panel .ss-second:hover{background:#352c22}
    #ss_panel .ss-mudar{display:inline-block;margin-left:6px;padding:2px 11px;border-radius:999px;background:linear-gradient(#e6cd94,#b8964f);color:#1b1303 !important;font-weight:bold;font-size:11.5px;cursor:pointer;text-decoration:none !important;border:1px solid #f3e2b0}
    #ss_panel .ss-mudar:hover{background:#f3e2b0}
    #ss_panel .ss-auto{color:#b3a283;font-size:12px}
    #ss_panel .ss-status{flex:1 1 100%;margin:0;font-weight:bold;padding:2px 2px}
    #ss_panel .ss-status:empty{display:none}
    #ss_panel .ss-ok{color:#6fdc8c}
    #ss_panel .ss-err{color:#ff8a80}
    #ss_panel .ss-info{color:#cdbb92}
    #ss_panel .ss-foot{padding:8px 12px;text-align:center;font-size:11px;color:#cdbb92;border-top:2px solid #a28c5c;
      background:linear-gradient(#2b241d,#16120f);border-radius:0 0 9px 9px;letter-spacing:.6px}
    #ss_panel .ss-foot b{color:#f0d79a}
    #ss_panel .ss-foot small{display:block;margin-top:3px;color:#7d705a;letter-spacing:0;font-size:10.5px}
    #ss_panel .ss-seg input:checked + label::before{content:'✓  ';font-weight:bold}
    #ss_panel .ss-check{display:flex;gap:8px;align-items:center;cursor:pointer;font-size:13px}
    #ss_panel .ss-check input{width:16px;height:16px;accent-color:#b8964f;margin:0}
    #ss_panel .ss-hint{font-size:11.5px;color:#b3a283;margin:3px 0 0 24px}
    #ss_panel .ss-resgrid{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    #ss_panel .ss-resitem{display:flex;flex-direction:column;align-items:center;gap:4px;background:#1c1814;border:1px solid #4a3f33;border-radius:8px;padding:6px 10px;min-width:104px}
    #ss_panel .ss-resitem span.n{font-size:11px;color:#b3a283}
    #ss_panel .ss-resitem input{width:78px}
    #ss_panel .ss-sum{margin-top:10px;color:#e6cd94;font-weight:bold}
    #ss_panel textarea{width:100%;min-height:62px;margin-top:8px;background:#120f0c;color:#f3ead0;border:1px solid #6b5a43;border-radius:8px;padding:8px;font-family:Consolas,monospace;font-size:13px;resize:vertical}
    #ss_panel .ss-fila{margin-top:8px;display:flex;flex-direction:column;gap:4px}
    #ss_panel .ss-fi{display:flex;gap:10px;align-items:center;padding:5px 9px;background:#1c1814;border:1px solid #4a3f33;border-radius:6px}
    #ss_panel .ss-fi.atual{border-color:#e6cd94;background:#352c22}
    #ss_panel .ss-fi.feito{opacity:.65}
    #ss_panel .ss-fi b{font-family:Consolas,monospace;color:#fff;min-width:78px}
    #ss_panel .ss-fi i{font-style:normal;color:#b3a283;font-size:12px;flex:1}
    #ss_panel .ss-fi a{color:#e6cd94;font-size:11.5px;cursor:pointer;text-decoration:underline}
    #ss_panel .ss-dest{margin-bottom:8px;color:#b3a283}
    #ss_panel .ss-dest b{color:#fff}
    #ss_panel a{color:#e6cd94}
    @media (max-width:700px){#ss_panel{width:98vw}#ss_panel .ss-banner{height:44px;width:44px}#ss_panel .ss-t1{font-size:15px}#ss_panel select{min-width:0;width:100%}}
    `;
    $('<style id="ss_style">').text(css).appendTo('head');
  }

  // ------------------------- INTERFACE -------------------------

  function createMainInterface() {
    var linhas = '';
    var itensReserva = '';
    exibidas.forEach(function (u) {
      linhas += '<tr>' +
        '<td class="ss-un"><img src="https://dsen.innogamescdn.com/asset/1d2499b/graphic/unit/unit_' + u + '.png" alt="' + u + '">' + NOMES[u] + '</td>' +
        '<td><span class="ss-av" id="tot_' + u + '">0</span></td>' +
        '<td><input id="' + u + 'send" type="number" min="0" step="1" value="0" class="sendTroops"><a class="ss-max" data-u="' + u + '">máx</a></td>' +
        '</tr>';
      itensReserva += '<div class="ss-resitem"><span class="n">' + NOMES[u] + '</span>' +
        '<span><input id="' + u + 'Reserve" type="number" min="0" step="1" value="0" class="reserveTroops"> <span class="ss-suf">un</span></span></div>';
    });

    var html = `
    <div id="ss_panel">
      <div class="ss-head" id="ss_head">
        <img class="ss-banner" src="${BANNER}" alt="${SIGLA}">
        <div class="ss-title">
          <div class="ss-t1">APOIO EM MASSA<span class="ss-world">${MUNDO}</span></div>
          <div class="ss-t2">${TRIBO.toUpperCase()} &bull; ${SIGLA}</div>
        </div>
        <div class="ss-ctrl"><a id="ss_min" title="Recolher / abrir">&#8211;</a><a id="ss_close" title="Fechar">&#10005;</a></div>
      </div>
      <div class="ss-corrente"></div>

      <div id="ss_body">
        <section class="ss-card">
          <h3><span class="ss-n">1</span>De onde sai o apoio</h3>
          <div class="ss-row">
            <select id="group_select"><option value="0">Todas as aldeias da tabela do jogo</option></select>
            <span id="group_info" class="ss-badge"></span>
          </div>
          <div id="group_warn" class="ss-warn" style="display:none"></div>
        </section>

        <section class="ss-card">
          <h3><span class="ss-n">2</span>Quanto enviar</h3>
          <div class="ss-quick">
            <span>Atalhos:</span>
            <a class="ss-chip" data-pct="25">25%</a><a class="ss-chip" data-pct="50">50%</a>
            <a class="ss-chip" data-pct="75">75%</a><a class="ss-chip" data-pct="100">Tudo</a>
            <a class="ss-chip" data-pct="0">Zerar</a>
          </div>
          <table class="ss-units">
            <thead><tr><th style="text-align:left">Tropa</th><th>Disponível</th><th id="th_send">Enviar</th></tr></thead>
            <tbody>${linhas}</tbody>
          </table>
          <div class="ss-pop">
            <span>População disponível: <b id="pop_total">0</b></span>
            <span>A enviar: <b id="pop_send">0</b></span>
          </div>
        </section>

        <section class="ss-card">
          <h3><span class="ss-n">3</span>Como enviar</h3>
          <div class="ss-sub" style="margin-top:0">Distribuição entre as aldeias</div>
          <div class="ss-seg ss-big">
            <input type="radio" name="dist_mode" id="dm_fractioned" value="fractioned" checked>
            <label for="dm_fractioned">Fracionado<small>um pouco de cada aldeia</small></label>
            <input type="radio" name="dist_mode" id="dm_concentrated" value="concentrated">
            <label for="dm_concentrated">Concentrado<small>só as aldeias mais próximas do alvo</small></label>
          </div>
          <div id="conc_opts" style="margin-top:8px">
            <label class="ss-check"><input type="checkbox" id="spare_near"> Poupar as aldeias mais próximas do alvo</label>
            <div class="ss-hint" id="spare_hint"></div>
            <div id="spare_params" style="display:none;margin:4px 0 0 24px">
              <div class="ss-hint" style="margin:0"><span id="spare_preview"></span> <a id="spare_edit" class="ss-mudar">&#9998; mudar</a></div>
              <div id="spare_inputs" class="ss-row" style="display:none;margin-top:6px">
                <span>Deixar de fora</span>
                <input type="number" id="spare_val" min="0" step="1" value="30">
                <select id="spare_unit" style="min-width:0">
                  <option value="pct">% das aldeias</option>
                  <option value="n">aldeias</option>
                  <option value="campos">campos (a menos de...)</option>
                </select>
                <span>mais perto do alvo</span>
              </div>
            </div>
          </div>
          <div class="ss-sub">Tropas neste envio</div>
          <div class="ss-seg">
            <input type="radio" name="batch" id="ba_all" value="all" checked>
            <label for="ba_all">Tudo junto<small>mesmo comando</small></label>
            <input type="radio" name="batch" id="ba_fast" value="fast">
            <label for="ba_fast">Só as rápidas<small>cav. pesada, cav. leve e explorador</small></label>
            <input type="radio" name="batch" id="ba_spear" value="spear">
            <label for="ba_spear">Só lanceiros<small>${comArqueiro ? 'e arqueiros (mesma velocidade)' : 'chegam antes dos espadachins'}</small></label>
            <input type="radio" name="batch" id="ba_sword" value="sword">
            <label for="ba_sword">Só espadachim<small>a tropa mais lenta</small></label>
          </div>
          <div id="batch_hint" class="ss-hint" style="display:none;margin-left:0">Preencha e envie este lote. Depois escolha o próximo e preencha de novo: cada tipo de tropa anda numa velocidade e chega em horários diferentes.</div>
        </section>

        <section class="ss-card">
          <h3><span class="ss-n">4</span>Reserva (opcional)</h3>
          <label class="ss-check"><input type="checkbox" id="reserve_on"> Deixar tropas em casa em cada aldeia</label>
          <div id="reserve_body" style="display:none">
            <div class="ss-seg">
              <input type="radio" name="reserve_mode" id="rm_units" value="units" checked>
              <label for="rm_units">Em unidades<small>ex.: 500 lanceiros</small></label>
              <input type="radio" name="reserve_mode" id="rm_pct" value="pct">
              <label for="rm_pct">Em %<small>ex.: 20% do estoque</small></label>
            </div>
            <div class="ss-resgrid">${itensReserva}</div>
            <div class="ss-sum" id="reserve_sum"></div>
          </div>
        </section>

        <details class="ss-card" id="adv_box">
          <summary>Avançado</summary>
          <div class="ss-adv">
            <label><input type="checkbox" id="checkbox_window" value="land_specific"> só tropas que chegam entre</label>
            <label>início <input type="datetime-local" id="start_window"></label>
            <label>fim <input type="datetime-local" id="stop_window"></label>
          </div>
          <div class="ss-adv">
            <label title="Bônus de velocidade das tropas (da bandeira). Só entra no cálculo do horário de chegada.">Bandeira: bônus de velocidade (%) <input type="number" id="flag_boost" min="0" max="100" placeholder="0" value="0"></label>
            <label title="Reparte esta população entre as tropas, proporcionalmente ao disponível.">Meta de população <input id="packets_send" type="number" min="0" step="1" value="0"></label>
          </div>
        </details>

        <div class="ss-actions">
          <button type="button" class="ss-primary" id="btn_fill">PREENCHER</button>
          <button type="button" class="ss-second" id="btn_calc">Recalcular</button>
          <label class="ss-auto"><input type="checkbox" id="auto_min" checked> recolher o painel depois de preencher</label>
          <div id="ss_status" class="ss-status"></div>
        </div>
      </div>

      <div class="ss-foot" id="ss_foot">&#9876; ${TRIBO.toUpperCase()} &bull; ${SIGLA} &#9876; &nbsp; MUNDO ${MUNDO} <small>painel por ${AUTOR} &middot; cálculo baseado no Support Sender (Costache Madalin)</small></div>
    </div>`;

    $('#ss_panel').remove();
    var alvoDom = $('#contentContainer').eq(0).length ? $('#contentContainer').eq(0) : $('#mobileContent').eq(0);
    if (!alvoDom.length) alvoDom = $('body');
    alvoDom.prepend(html);

    var p = $('#ss_panel');
    p.css({ top: '60px', left: Math.max(10, Math.round(($(window).width() - 720) / 2)) + 'px' });
    if ($.fn.draggable) p.draggable({ handle: '#ss_head' });

    $('#ss_close').on('click', function () { $('#ss_panel').remove(); });
    $('#ss_min').on('click', function () { alternarPainel(); });

    restaurarConfig();
    if (!$('input[name=batch]:checked').length) $('#ba_all').prop('checked', true);
    atualizarDistribuicao();
    atualizarLote();
    atualizarReserva();
    atualizarDestinos();
  }

  function alternarPainel(forcarRecolher) {
    var aberto = $('#ss_body').is(':visible');
    var recolher = (forcarRecolher === true) ? true : aberto;
    $('#ss_body, #ss_foot').toggle(!recolher);
  }

  function atualizarDistribuicao() {
    var conc = $('input[name=dist_mode]:checked').val() === 'concentrated';
    var ligado = $('#spare_near').is(':checked');
    $('#spare_hint').text(conc
      ? 'Usa as mais longes primeiro e deixa as perto livres (snipe, nobres, etc.).'
      : 'Só as aldeias mais longe mandam tropas. As mais perto do alvo ficam livres.');
    $('#spare_params').toggle(ligado && !conc);
    atualizarPoupar();
  }

  var lastDists = [];
  function atualizarPoupar() {
    var v = parseFloat($('#spare_val').val()), tipo = $('#spare_unit').val(), n = lastDists.length;
    var txt;
    if (!(v > 0)) txt = 'Nenhuma aldeia será deixada de fora.';
    else if (tipo === 'campos') {
      var q = lastDists.filter(function (d) { return d < v; }).length;
      txt = 'Fica de fora quem está a menos de ' + v + ' campos do alvo (' + q + ' de ' + n + ' aldeias).';
    } else {
      var f = tipo === 'pct' ? Math.round(n * Math.min(v, 100) / 100) : Math.min(Math.floor(v), n);
      txt = 'Ficam de fora as ' + f + ' aldeias mais perto do alvo; as outras ' + (n - f) + ' dividem o envio.';
    }
    $('#spare_preview').text(txt);
  }

  function proximoLote(lote) {
    if (lote === 'fast') return ' Depois escolha "Só lanceiros" e "Só espadachim", se faltar enviar.';
    if (lote === 'spear') return ' Depois escolha "Só espadachim" (e "Só as rápidas", se faltar enviar).';
    if (lote === 'sword') return ' Depois escolha "Só lanceiros" e "Só as rápidas", se faltar enviar.';
    return '';
  }

  function atualizarLote() {
    var lote = $('input[name=batch]:checked').val();
    if (!lote) { $('#ba_all').prop('checked', true); lote = 'all'; }
    $('#batch_hint').toggle(lote !== 'all');
    $('#btn_fill').text(lote === 'fast' ? 'PREENCHER RÁPIDAS' : lote === 'spear' ? 'PREENCHER LANCEIROS' : lote === 'sword' ? 'PREENCHER ESPADACHINS' : 'PREENCHER');
  }

  // mostra/esconde a reserva, ajusta o rotulo (un / %) e escreve um resumo do que vai ficar em casa
  function atualizarReserva() {
    var ligada = $('#reserve_on').is(':checked');
    $('#reserve_body').toggle(ligada);
    var pct = $('input[name=reserve_mode]:checked').val() === 'pct';
    $('.ss-suf').text(pct ? '%' : 'un');
    $('.reserveTroops').attr('max', pct ? 100 : null);
    var partes = [];
    exibidas.forEach(function (u) {
      var v = parseFloat($('#' + u + 'Reserve').val());
      if (!(v > 0)) return;
      partes.push(pct ? (Math.min(v, 100) + '% dos ' + PLURAL[u]) : (fmt(Math.floor(v)) + ' ' + PLURAL[u]));
    });
    $('#reserve_sum').text(!ligada ? '' : partes.length
      ? 'Cada aldeia deixa em casa: ' + partes.join(' · ')
      : 'Digite quanto deixar em casa (ex.: ' + (pct ? '20% dos lanceiros' : '500 lanceiros') + ').');
  }

  // ---- configuracao salva (por id: adicionar campos nao embaralha o que ja foi salvo)

  function salvarConfig() {
    var cfg = {};
    $('#ss_panel input, #ss_panel select, #ss_panel textarea').each(function () {
      if (!this.id || this.disabled) return;
      cfg[this.id] = (this.type === 'checkbox' || this.type === 'radio') ? this.checked : this.value;
    });
    try { localStorage.setItem(CHAVE_CONFIG, JSON.stringify(cfg)); } catch (e) { /* ignora */ }
  }

  function lerConfigSalva() {
    try { return JSON.parse(localStorage.getItem(CHAVE_CONFIG) || 'null'); } catch (e) { return null; }
  }

  function restaurarConfig() {
    var cfg = lerConfigSalva();
    if (!cfg) return;
    $('#ss_panel input, #ss_panel select, #ss_panel textarea').each(function () {
      if (!this.id || this.disabled || !(this.id in cfg)) return;
      if (this.id === 'group_select') return;           // restaurado depois que os grupos carregam
      if (this.type === 'checkbox' || this.type === 'radio') this.checked = !!cfg[this.id];
      else this.value = cfg[this.id];
    });
  }

  // ------------------------- VARIOS DESTINOS (FILA) -------------------------

  // aldeia de destino da pagina atual
  function detectarDestino() {
    var c = null;
    if (game_data.device === 'desktop') {
      var m = $('.village-name').text().match(/\d+\|\d+/);
      c = m ? m[0] : null;
    } else {
      c = $('#inputx').val() + '|' + $('#inputy').val();
    }
    return (c && /^\d+\|\d+$/.test(c)) ? c : null;
  }

  function parseCoords(texto) {
    var m = String(texto || '').match(/\b\d{1,3}\|\d{1,3}\b/g) || [];
    var vistos = {}, lista = [];
    m.forEach(function (c) { if (!vistos[c]) { vistos[c] = 1; lista.push(c); } });
    return lista.slice(0, 50);
  }

  function lerFila() {
    try {
      var f = JSON.parse(localStorage.getItem(CHAVE_FILA) || 'null');
      if (f && Array.isArray(f.feitos)) return f;
    } catch (e) { /* ignora */ }
    return { feitos: [] };
  }

  function salvarFila(f) {
    try { localStorage.setItem(CHAVE_FILA, JSON.stringify(f)); } catch (e) { /* ignora */ }
  }

  // Lista completa de destinos quando "varios destinos" esta ligado (senao null).
  // O destino desta pagina entra no inicio da lista se ainda nao estiver nela e a fila nao comecou.
  // gravar=true escreve a lista completa de volta na caixa (assim ela fica certa nas proximas paginas).
  function destinosAtivos(gravar) {
    if (!$('#multi_on').is(':checked')) return null;
    var atual = detectarDestino();
    var lista = parseCoords($('#dest_list').val());
    var fila = lerFila();
    if (atual && lista.indexOf(atual) === -1 && fila.feitos.length === 0) lista.unshift(atual);
    if (gravar) $('#dest_list').val(lista.join('\n'));
    return { lista: lista, atual: atual, idx: atual ? lista.indexOf(atual) : -1, fila: fila };
  }

  // quanto deste destino: divide o total (restos vao para os primeiros da lista) ou repete o total
  function parteDoDestino(total, d) {
    if (!d || d.idx < 0) return total;
    if (($('input[name=multi_mode]:checked').val() || 'split') === 'each') return total;
    var n = d.lista.length;
    var base = Math.floor(total / n);
    var resto = total - base * n;
    return base + (d.idx < resto ? 1 : 0);
  }

  function atualizarDestinos() {
    var ligado = $('#multi_on').is(':checked');
    $('#multi_body').toggle(ligado);
    $('#dest_atual').text(detectarDestino() || 'não encontrado');
    $('#th_send').text(ligado ? 'Enviar (total)' : 'Enviar');
    if (!ligado) return;

    var d = destinosAtivos(false);
    var fila = $('#multi_fila').empty();
    var n = d.lista.length;
    var split = ($('input[name=multi_mode]:checked').val() || 'split') === 'split';

    // resumo do que cada destino recebe
    var partes = [];
    exibidas.forEach(function (u) {
      var t = lerEnvio(u);
      if (t <= 0) return;
      var v = (split && n > 1) ? Math.floor(t / n) : t;
      partes.push(fmt(v) + ' ' + PLURAL[u]);
    });
    var txt;
    if (n < 2) txt = 'Adicione as coordenadas dos outros destinos acima.';
    else if (!partes.length) txt = 'Digite quantas tropas enviar (o total): o painel divide entre os ' + n + ' destinos.';
    else txt = (split ? 'Cada um dos ' + n + ' destinos recebe: ' : 'Cada destino recebe a quantidade inteira: ') + partes.join(' · ');
    $('#multi_sum').text(txt);

    // fila: feito / esta pagina / pendente
    d.lista.forEach(function (c) {
      var feito = d.fila.feitos.indexOf(c) !== -1;
      var atual = c === d.atual;
      var item = $('<div class="ss-fi">').toggleClass('atual', atual).toggleClass('feito', feito && !atual);
      item.append($('<b>').text(c));
      item.append($('<i>').text(atual ? (feito ? '▶ esta página (já preenchido)' : '▶ esta página') : (feito ? '✔ já preenchido' : 'pendente')));
      var xy = c.split('|');
      item.append($('<a>').text('ver no mapa').attr('href', game_data.link_base_pure + 'map&x=' + xy[0] + '&y=' + xy[1]).attr('target', '_blank'));
      fila.append(item);
    });
    if (d.lista.length && d.lista.every(function (c) { return d.fila.feitos.indexOf(c) !== -1; })) {
      fila.append($('<div class="ss-sum">').text('✔ Todos os destinos já foram preenchidos.'));
    }
  }

  // ------------------------- GRUPOS -------------------------

  function extrairCoords(texto) {
    var m = String(texto || '').match(/\d{1,3}\|\d{1,3}/g);
    return m ? m[m.length - 1] : null;
  }

  function coordsDaTabela() {
    var set = new Set();
    $('#village_troup_list tbody tr').each(function () {
      var m = this.children[0] && this.children[0].innerText.match(/\d+\|\d+/);
      if (m) set.add(m[0]);
    });
    return set;
  }

  // endereco do proprio jogo para mostrar o grupo escolhido
  function urlDoGrupoNoJogo(id) {
    var achada = null, qualquer = null;
    $('a[href*="group="]').each(function () {
      var m = (this.getAttribute('href') || '').match(/[?&]group=(\d+)/);
      if (!m || m[1] !== String(id)) return;
      if (/mode=call/.test(this.href)) { achada = this.href; return false; }
      if (!qualquer) qualquer = this.href;
    });
    if (achada || qualquer) return achada || qualquer;
    var u = location.href;
    if (/[?&]group=\d+/.test(u)) return u.replace(/([?&])group=\d+/, '$1group=' + id);
    return u + (u.indexOf('?') === -1 ? '?' : '&') + 'group=' + id;
  }

  function trocarGrupoNoJogo(id) {
    salvarConfig();
    aviso('Trocando o grupo do jogo... depois que a página recarregar, clique no script de novo.', 'info');
    setTimeout(function () { irPara(urlDoGrupoNoJogo(id)); }, 700);
  }

  function atualizarStatusGrupo() {
    var tabela = coordsDaTabela();
    var info = $('#group_info');
    var warn = $('#group_warn').hide().empty();
    if (!groupCoords) {
      info.text(tabela.size + ' aldeia(s) na tabela do jogo');
      return;
    }
    var comuns = 0;
    groupCoords.forEach(function (c) { if (tabela.has(c)) comuns++; });
    if (comuns === groupCoords.size) {
      info.text('✔ ' + comuns + ' aldeia(s) do grupo');
      return;
    }
    info.text(comuns + ' de ' + groupCoords.size + ' aldeias do grupo na tabela');
    var texto = comuns === 0
      ? 'A tabela do jogo está mostrando outro grupo, por isso não há tropas desse grupo para calcular.'
      : 'Só ' + comuns + ' de ' + groupCoords.size + ' aldeias deste grupo aparecem na tabela do jogo.';
    warn.append($('<span>').text(texto + ' '));
    warn.append($('<a class="ss-btn" id="btn_trocar_grupo">').text('Trocar grupo no jogo').on('click', function () {
      trocarGrupoNoJogo($('#group_select').val());
    }));
    warn.show();
  }

  async function carregarGrupos() {
    var select = $('#group_select');
    var vistos = {};
    function add(id, nome) {
      id = String(id);
      if (id === '0' || vistos[id]) return;
      vistos[id] = 1;
      select.append($('<option>').val(id).text(nome));
    }

    try {
      var texto = await $.ajax({ url: game_data.link_base_pure + 'groups&mode=overview&ajax=load_group_menu', dataType: 'text' });
      var json = JSON.parse(texto);
      ((json && json.result) || []).forEach(function (g) {
        if (!g || g.group_id == null || g.type === 'separator') return;
        add(g.group_id, g.name == null ? ('grupo ' + g.group_id) : String(g.name));
      });
    } catch (e) {
      console.warn('[ApoioEmMassa] lista de grupos pelo endpoint falhou', e);
    }

    if (select.find('option').length < 2) {
      // alternativa: os links do menu de grupos da propria pagina
      $('a[href*="group="]').each(function () {
        var m = (this.getAttribute('href') || '').match(/[?&]group=(\d+)/);
        if (!m) return;
        var nome = $(this).text().replace(/^[\s\[>]+|[\s\]<]+$/g, '').trim();
        add(m[1], nome || ('grupo ' + m[1]));
      });
    }

    if (select.find('option').length < 2) {
      $('#group_info').text('(não consegui listar os grupos)');
      return;
    }

    // restaura o grupo escolhido da ultima vez, se ainda existir
    var cfg = lerConfigSalva();
    var salvo = cfg && cfg.group_select;
    if (salvo && salvo !== '0' && select.find('option').filter(function () { return this.value === String(salvo); }).length) {
      select.val(String(salvo));
      var set = await carregarAldeiasDoGrupo(String(salvo));
      if (set) {
        groupCoords = set;
      } else {
        select.val('0');
        groupCoords = null;
      }
      countTotalTroops();
    }
  }

  // devolve um Set de coordenadas do grupo, ou null se nao conseguiu
  async function carregarAldeiasDoGrupo(id) {
    // 1) endpoint de grupos do jogo
    try {
      var texto = await $.ajax({
        url: game_data.link_base_pure + 'groups&ajax=load_villages_from_group',
        type: 'POST',
        data: { h: game_data.csrf, group_id: id },
        dataType: 'text'
      });
      var json = JSON.parse(texto);
      var doc = new DOMParser().parseFromString((json && json.html) || '', 'text/html');
      var set = new Set();
      doc.querySelectorAll('#group_table tr').forEach(function (tr) {
        var c = extrairCoords(tr.textContent);
        if (c) set.add(c);
      });
      if (set.size) return set;
    } catch (e) {
      console.warn('[ApoioEmMassa] load_villages_from_group falhou, tentando a visao de edificios', e);
    }

    // 2) alternativa: visao geral de edificios filtrada pelo grupo
    try {
      var html = await $.get(game_data.link_base_pure + 'overview_villages&mode=buildings&group=' + encodeURIComponent(id) + '&page=-1');
      var doc2 = new DOMParser().parseFromString(html, 'text/html');
      var set2 = new Set();
      doc2.querySelectorAll('#villages tr .quickedit-label').forEach(function (el) {
        var c = extrairCoords(el.textContent);
        if (c) set2.add(c);
      });
      if (set2.size) return set2;
    } catch (e) {
      console.error('[ApoioEmMassa] nao consegui ler as aldeias do grupo', e);
    }
    return null;
  }

  // ------------------------- CALCULOS -------------------------

  function getSpeedConstant() {
    var chave = game_data.world + 'speedWorld';
    if (localStorage.getItem(chave) !== null) {
      return JSON.parse(localStorage.getItem(chave));
    }
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open('GET', '/interface.php?func=get_config', false);
    xmlHttp.send(null);
    var htmlDoc = new DOMParser().parseFromString(xmlHttp.responseText, 'text/html');
    var obj = {
      worldSpeed: Number(htmlDoc.getElementsByTagName('speed')[0].innerHTML),
      unitSpeed: Number(htmlDoc.getElementsByTagName('unit_speed')[0].innerHTML)
    };
    localStorage.setItem(chave, JSON.stringify(obj));
    return obj;
  }

  function calcDistance(coord1, coord2) {
    var a = coord1.split('|'), b = coord2.split('|');
    var dx = parseInt(a[0], 10) - parseInt(b[0], 10);
    var dy = parseInt(a[1], 10) - parseInt(b[1], 10);
    return Math.sqrt(dx * dx + dy * dy);
  }

  function horaDoServidor() {
    try {
      var hora = document.getElementById('serverTime').innerText;
      var d = document.getElementById('serverDate').innerText.split('/');
      var data = new Date(d[1] + '/' + d[0] + '/' + d[2] + ' ' + hora);
      if (!isNaN(data.getTime())) return data;
    } catch (e) { /* cai no fallback */ }
    return new Date();
  }

  function countTotalTroops() {
    var dateStart = new Date();
    var dateStop = new Date();
    dateStart.setFullYear(dateStart.getFullYear() - 1);
    dateStop.setFullYear(dateStop.getFullYear() + 1);

    var sigil = 0;
    var timeWindow = document.getElementById('checkbox_window').checked;
    if (timeWindow) {
      dateStart = new Date(document.getElementById('start_window').value);
      dateStop = new Date(document.getElementById('stop_window').value);
      sigil = parseInt(document.getElementById('flag_boost').value, 10);
      if (isNaN(dateStart.getTime())) aviso('A data de início da janela está em formato inválido.', 'erro');
      if (isNaN(dateStop.getTime())) aviso('A data de fim da janela está em formato inválido.', 'erro');
      sigil = Number.isNaN(sigil) ? 0 : sigil;
    }

    var mapVillages = new Map();

    var coordDestination = detectarDestino();
    if (!coordDestination) {
      aviso('Não encontrei a aldeia de destino na página.', 'erro');
      return mapVillages;
    }

    var speeds = getSpeedConstant();
    var k = 1000 / (speeds.worldSpeed * speeds.unitSpeed);
    var speedTroop = {
      snob: 2100 * k, ram: 1800 * k, catapult: 1800 * k, sword: 1320 * k,
      axe: 1080 * k, spear: 1080 * k, archer: 1080 * k,
      heavy: 660 * k, light: 600 * k, marcher: 600 * k, knight: 600 * k, spy: 540 * k
    };

    var modoReserva = $('#reserve_on').is(':checked') ? ($('input[name=reserve_mode]:checked').val() || 'units') : 'none';
    var agora = horaDoServidor();

    Array.from($('#village_troup_list tbody tr')).forEach(function (row) {
      var m = row.children[0] && row.children[0].innerText.match(/\d+\|\d+/);
      if (!m) return;
      var coord = m[0];

      // filtro de grupo: aldeia fora do grupo nao participa
      if (groupCoords && !groupCoords.has(coord)) return;

      var distance = calcDistance(coord, coordDestination);
      var objTroops = { distance: distance };

      units.forEach(function (troopName) {
        var totalTroops = parseInt($(row).find("[data-unit='" + troopName + "']").text(), 10);
        if (Number.isNaN(totalTroops)) totalTroops = 0;

        // reserva por aldeia: em unidades OU em %, definida tropa por tropa
        var guardar = 0;
        if (modoReserva !== 'none' && COLUNAS.indexOf(troopName) !== -1) {
          var v = parseFloat($('#' + troopName + 'Reserve').val());
          if (!Number.isNaN(v) && v > 0) {
            guardar = (modoReserva === 'pct') ? Math.ceil(totalTroops * Math.min(v, 100) / 100) : Math.floor(v);
          }
        }
        totalTroops = Math.max(totalTroops - guardar, 0);

        var timeTroop = speedTroop[troopName] * distance;       // ms
        timeTroop = timeTroop / (1 + sigil / 100.0);
        var chegada = new Date(agora.getTime() + timeTroop);

        if (totalTroops > 0 && dateStart.getTime() < chegada.getTime() && chegada.getTime() < dateStop.getTime()) {
          objTroops[troopName + '_speed'] = troopName;
        }
        objTroops[troopName] = totalTroops;

        if (timeWindow === false) {
          delete objTroops.ram;
          delete objTroops.catapult;
          delete objTroops.ram_speed;
          delete objTroops.catapult_speed;
        }
      });

      mapVillages.set(coord, objTroops);
    });

    var objTroopsTotal = { spear: 0, sword: 0, archer: 0, spy: 0, heavy: 0, light: 0 };

    mapVillages.forEach(function (obj) {
      if (obj.ram_speed != undefined || obj.catapult_speed != undefined || obj.sword_speed != undefined) {
        objTroopsTotal.spear += obj.spear;
        objTroopsTotal.sword += obj.sword;
        objTroopsTotal.spy += obj.spy;
        objTroopsTotal.heavy += obj.heavy;
        objTroopsTotal.light += obj.light || 0;
        if (obj.archer != undefined) objTroopsTotal.archer += obj.archer;
      } else if (obj.spear_speed != undefined || obj.archer_speed != undefined) {
        objTroopsTotal.spear += obj.spear;
        objTroopsTotal.heavy += obj.heavy;
        objTroopsTotal.light += obj.light || 0;
        objTroopsTotal.spy += obj.spy;
        if (obj.archer != undefined) objTroopsTotal.archer += obj.archer;
      } else if (obj.heavy_speed != undefined) {
        objTroopsTotal.heavy += obj.heavy;
        objTroopsTotal.light += obj.light || 0;
        objTroopsTotal.spy += obj.spy;
      } else if (obj.light_speed != undefined) {
        objTroopsTotal.light += obj.light || 0;
        objTroopsTotal.spy += obj.spy;
      } else if (obj.spy_speed != undefined) {
        objTroopsTotal.spy += obj.spy;
      }
    });

    if (!comArqueiro) delete objTroopsTotal.archer;

    lastDists = []; mapVillages.forEach(function (o) { lastDists.push(o.distance); });
    atualizarPoupar();
    exibidas.forEach(function (u) { $('#tot_' + u).text(fmt(objTroopsTotal[u] || 0)); });

    lastPop = (objTroopsTotal.spear || 0) + (objTroopsTotal.sword || 0) + (objTroopsTotal.archer || 0) + (objTroopsTotal.heavy || 0) * heavyCav + (objTroopsTotal.light || 0) * POP_LEVE;
    $('#pop_total').text(fmt(lastPop));
    lastTotals = objTroopsTotal;

    atualizarResumo();
    return mapVillages;
  }

  // soma a populacao a enviar e marca em vermelho o que passa do disponivel
  function lerEnvio(u) {
    var v = parseFloat($('#' + u + 'send').val());
    return (Number.isNaN(v) || v < 0) ? 0 : Math.round(v);
  }

  function atualizarResumo() {
    var pop = 0;
    exibidas.forEach(function (u) {
      var v = lerEnvio(u);
      $('#' + u + 'send').toggleClass('ss-over', v > (lastTotals[u] || 0));
      if (u === 'heavy') pop += v * heavyCav;
      else if (u === 'light') pop += v * POP_LEVE;
      else if (u === 'spear' || u === 'sword' || u === 'archer') pop += v;
    });
    $('#pop_send').text(fmt(pop));
  }

  // ------------------------- DISTRIBUICAO -------------------------

  // Divide `alvo` unidades entre as aldeias.
  //   disp[i]  = quanto a aldeia i pode enviar
  //   dist[i]  = distancia da aldeia i ate o alvo
  //   modo     = 'fractioned' (um pouco de cada) | 'concentrated' (enche uma aldeia por vez)
  //   ordem    = 'far' | 'near' | 'stock' (prioridade das aldeias)
  // Retorna um array de inteiros, na mesma ordem, cuja soma e exatamente `alvo`
  // (ou tudo o que existir, se nao houver tropas suficientes).
  function distribuir(disp, alvo, modo, ordem, dist) {
    var n = disp.length;
    var aloc = [];
    for (var z = 0; z < n; z++) aloc.push(0);
    alvo = Math.round(alvo);
    if (!n || !(alvo > 0)) return aloc;

    var idx = [];
    for (var i = 0; i < n; i++) if (disp[i] > 0) idx.push(i);
    if (!idx.length) return aloc;

    var prioridade = idx.slice().sort(function (a, b) {
      if (ordem === 'far' && dist[a] !== dist[b]) return dist[b] - dist[a];
      if (ordem === 'near' && dist[a] !== dist[b]) return dist[a] - dist[b];
      if (disp[a] !== disp[b]) return disp[b] - disp[a];          // empate / ordem "stock"
      return dist[b] - dist[a];
    });

    var restante = alvo;

    if (modo === 'concentrated') {
      prioridade.forEach(function (v) {
        if (restante <= 0) return;
        var t = Math.min(disp[v], restante);
        aloc[v] = t;
        restante -= t;
      });
      return aloc;
    }

    // fracionado: divide igualmente; quem tem pouco manda tudo e o resto e redistribuido
    var asc = idx.slice().sort(function (a, b) { return disp[a] - disp[b]; });
    var faltam = asc.length;
    asc.forEach(function (v) {
      var parte = Math.floor(restante / faltam);
      var t = Math.min(disp[v], parte);
      aloc[v] = t;
      restante -= t;
      faltam--;
    });

    // sobras do arredondamento: 1 por vez, seguindo a prioridade
    var andou = true;
    while (restante > 0 && andou) {
      andou = false;
      for (var j = 0; j < prioridade.length && restante > 0; j++) {
        var v = prioridade[j];
        if (aloc[v] < disp[v]) { aloc[v]++; restante--; andou = true; }
      }
    }
    return aloc;
  }

  // ------------------------- PREENCHER -------------------------

  // como cada aldeia pode participar, conforme a tropa mais lenta que chega dentro da janela
  var CLASSES = [
    { flag: 'ram_speed',      speed: 'ram',      ram: 1, cat: 0, sword: true,  spear: true,  heavy: true,  light: true,  spy: true,     archer: true  },
    { flag: 'catapult_speed', speed: 'catapult', ram: 0, cat: 1, sword: true,  spear: true,  heavy: true,  light: true,  spy: true,     archer: true  },
    { flag: 'sword_speed',    speed: 'sword',    ram: 0, cat: 0, sword: true,  spear: true,  heavy: true,  light: true,  spy: true,     archer: true  },
    { flag: 'spear_speed',    speed: 'spear',    ram: 0, cat: 0, sword: false, spear: true,  heavy: true,  light: true,  spy: true,     archer: true  },
    { flag: 'archer_speed',   speed: 'archer',   ram: 0, cat: 0, sword: false, spear: true,  heavy: true,  light: true,  spy: true,     archer: true  },
    { flag: 'heavy_speed',    speed: 'heavy',    ram: 0, cat: 0, sword: false, spear: false, heavy: true,  light: true,  spy: 'always', archer: false },
    { flag: 'light_speed',    speed: 'light',    ram: 0, cat: 0, sword: false, spear: false, heavy: false, light: true,  spy: 'always', archer: false },
    { flag: 'spy_speed',      speed: 'spy',      ram: 0, cat: 0, sword: false, spear: false, heavy: false, light: false, spy: true,     archer: false }
  ];

  async function fillInputs() {
    // confere o grupo na hora de preencher (se voce mexeu nos grupos no meio tempo)
    var grupoId = $('#group_select').val();
    if (grupoId !== '0') {
      var set = await carregarAldeiasDoGrupo(grupoId);
      if (!set) {
        aviso('Não consegui carregar o grupo. Nada foi preenchido.', 'erro');
        return;
      }
      groupCoords = set;
    }

    var mapVillages = countTotalTroops();
    if (!mapVillages.size) {
      atualizarStatusGrupo();
      aviso('Nenhuma aldeia disponível: confira o grupo e a tabela do jogo.', 'erro');
      return;
    }

    var modo = $('input[name=dist_mode]:checked').val() || 'fractioned';
    // concentrado: por padrao usa as mais PERTO do alvo; com a caixinha marcada, poupa as perto e usa as mais LONGE
    var ordem = (modo === 'concentrated' && $('#spare_near').is(':checked')) ? 'far' : 'near';
    var lote = $('input[name=batch]:checked').val() || 'all';
    var timeWindow = document.getElementById('checkbox_window').checked;

    function noLote(u) {
      return lote === 'all' || (lote === 'fast' && RAPIDAS.indexOf(u) !== -1) ||
        (lote === 'spear' && LANCEIROS.indexOf(u) !== -1) || (lote === 'sword' && ESPADACHINS.indexOf(u) !== -1);
    }

    // varios destinos: este destino recebe so a parte dele
    var multi = destinosAtivos(true);
    if (multi && multi.idx < 0) {
      aviso('Este destino (' + (multi.atual || '?') + ') não está na lista de destinos. Adicione a coordenada na lista ou desmarque "Enviar também para outras aldeias".', 'erro');
      return;
    }

    var sendTotal = exibidas.map(function (u) { return { troopName: u, value: noLote(u) ? parteDoDestino(lerEnvio(u), multi) : 0 }; });
    var sendTotalObj = {};
    sendTotal.forEach(function (e) { sendTotalObj[e.troopName] = e.value; });

    if (!sendTotal.some(function (e) { return e.value > 0; })) {
      aviso(lote === 'all'
        ? 'Digite quantas tropas enviar (ou use os atalhos 25% / 50% / 75% / Tudo).'
        : 'Você não digitou nenhuma tropa ' + (lote === 'fast' ? 'rápida (cav. pesada / cav. leve / explorador).' : lote === 'spear' ? 'de lanceiro (ou arqueiro).' : 'de espadachim.'), 'erro');
      return;
    }

    for (var s = 0; s < sendTotal.length; s++) {
      var un = sendTotal[s].troopName;
      var disponivel = lastTotals[un] || 0;
      if (sendTotal[s].value > disponivel) {
        aviso('Tropas insuficientes de ' + NOMES[un] + ': você pediu ' + fmt(sendTotal[s].value) + ' e há ' + fmt(disponivel) + ' disponíveis.', 'erro');
        return;
      }
    }

    // colunas de tropas marcadas no cabecalho da tabela do jogo
    var checkbox = document.getElementById('village_troup_list').children[0].children[0].getElementsByTagName('input');
    for (var c = 0; c < checkbox.length - 1; c++) {
      var idUnidade = checkbox[c].id.split('_')[1];
      checkbox[c].checked = ['spear', 'sword', 'archer', 'spy', 'heavy', 'light', 'ram', 'catapult'].indexOf(idUnidade) !== -1;
    }
    var todas = document.getElementById('place_call_select_all');
    if (todas && !todas.checked) todas.click();
    $('#village_troup_list').find('input[type=number]:visible').val(0);

    // disponibilidade de cada aldeia conforme a classe de velocidade
    var listTotalRange = [];
    mapVillages.forEach(function (obj, coord) {
      var cls = null;
      for (var k = 0; k < CLASSES.length; k++) {
        if (obj[CLASSES[k].flag] != undefined) { cls = CLASSES[k]; break; }
      }
      if (!cls) return;

      function cond(u, permitido) {
        if (!permitido) return 0;
        return (sendTotalObj[u] > 0) ? obj[u] : 0;
      }

      var t = { coord: coord, speedTroop: cls.speed };
      t.ram = cls.ram;
      t.catapult = cls.cat;
      t.sword = cond('sword', cls.sword);
      t.spear = cond('spear', cls.spear);
      t.heavy = cond('heavy', cls.heavy);
      t.spy = (cls.spy === 'always') ? obj.spy : cond('spy', cls.spy);
      if (obj.archer != undefined) t.archer = cond('archer', cls.archer);
      t.axe = 0;
      t.light = cond('light', cls.light);
      if (obj.marcher != undefined) t.marcher = 0;
      listTotalRange.push(t);
    });

    if (!listTotalRange.length) {
      aviso('Nenhuma aldeia consegue enviar nessas condições.', 'erro');
      return;
    }

    // distribuicao
    var dist = listTotalRange.map(function (v) { return mapVillages.get(v.coord).distance; });

    // fracionado + "poupar as mais proximas": essas aldeias ficam fora da divisao
    var poupadas = new Set();
    if (modo === 'fractioned' && $('#spare_near').is(':checked')) {
      var valP = parseFloat($('#spare_val').val()), tipoP = $('#spare_unit').val();
      if (valP > 0) {
        var candidatas = [];
        listTotalRange.forEach(function (v, i) {
          var pode = false;
          sendTotal.forEach(function (e) { if (e.value > 0 && (v[e.troopName] || 0) > 0) pode = true; });
          if (pode) candidatas.push(i);
        });
        candidatas.sort(function (a, b) { return dist[a] - dist[b]; });
        var fora;
        if (tipoP === 'campos') fora = candidatas.filter(function (i) { return dist[i] < valP; });
        else {
          var qtd = tipoP === 'pct' ? Math.round(candidatas.length * Math.min(valP, 100) / 100) : Math.floor(valP);
          fora = candidatas.slice(0, Math.min(qtd, candidatas.length));
        }
        fora.forEach(function (i) {
          var v = listTotalRange[i];
          poupadas.add(v.coord);
          ['spear', 'sword', 'archer', 'heavy', 'light', 'spy'].forEach(function (u) { if (v[u] != null) v[u] = 0; });
        });
      }
    }

    var faltou = [];
    sendTotal.forEach(function (elem) {
      var disp = listTotalRange.map(function (v) { return v[elem.troopName] || 0; });
      var aloc = distribuir(disp, elem.value, modo, ordem, dist);
      listTotalRange.forEach(function (v, i) { v[elem.troopName] = aloc[i]; });
      var soma = aloc.reduce(function (a, b) { return a + b; }, 0);
      if (elem.value > 0 && soma < elem.value) faltou.push(fmt(elem.value - soma) + ' ' + PLURAL[elem.troopName]);
    });
    var avisoFalta = faltou.length ? ' Atenção: não deu para alocar ' + faltou.join(', ') + (poupadas.size ? ' (as aldeias poupadas ficaram de fora).' : ' (faltam tropas nas aldeias que chegam a tempo).') : '';

    var mapResult = new Map();
    listTotalRange.forEach(function (v) {
      var marcador = v.speedTroop;
      if (timeWindow && !poupadas.has(v.coord) && sendTotalObj[marcador] !== undefined && v[marcador] === 0) v[marcador] = 1;
      if (timeWindow === false) { v.ram = 0; v.catapult = 0; }
      mapResult.set(v.coord, v);
    });

    // escreve nos campos da pagina
    var usadas = 0;
    Array.from($('.overview_table .selected')).forEach(function (row) {
      var m = row.children[0].innerText.match(/\d+\|\d+/);
      if (!m || !mapResult.has(m[0])) return;
      var obj = mapResult.get(m[0]);
      var totalTroopCount = 0;
      Object.keys(obj).forEach(function (n) {
        if (n !== 'speedTroop' && n !== 'coord') totalTroopCount += obj[n];
      });
      if (totalTroopCount > 1) {
        usadas++;
        Object.keys(obj).forEach(function (n) {
          if (n !== 'speedTroop' && n !== 'coord') $(row).find('.call-unit-box-' + n).val(obj[n]);
        });
      }
    });

    var partesTxt = [modo === 'concentrated' ? ('concentrado, ' + (ordem === 'far' ? 'poupando as mais próximas' : 'mais próximas primeiro')) : 'fracionado'];
    if (lote === 'fast') partesTxt.push('só as rápidas');
    if (lote === 'spear') partesTxt.push('só lanceiros' + (comArqueiro ? ' e arqueiros' : ''));
    if (lote === 'sword') partesTxt.push('só espadachins');
    if (poupadas.size) partesTxt.push('poupando as ' + poupadas.size + ' aldeias mais próximas');
    var extra = '';
    if (multi) {
      if (multi.fila.feitos.indexOf(multi.atual) === -1) multi.fila.feitos.push(multi.atual);
      salvarFila(multi.fila);
      var pend = multi.lista.filter(function (c) { return multi.fila.feitos.indexOf(c) === -1; });
      extra = ' Destino ' + (multi.idx + 1) + ' de ' + multi.lista.length + '.' + (pend.length ? ' Próximo: ' + pend[0] + '.' : ' Fila concluída.');
      atualizarDestinos();
    }
    aviso('Preenchido em ' + usadas + ' aldeia(s) (' + partesTxt.join(', ') + '). Confira a tabela e envie pelo botão do jogo.' + extra +
      avisoFalta + proximoLote(lote), 'ok');
    if ($('#auto_min').is(':checked')) alternarPainel(true);
  }

  // ------------------------- EVENTOS -------------------------

  function addEvents() {
    // qualquer mudanca nos campos: recalcula e salva
    $('#ss_panel').on('input change', 'input, select, textarea', function () {
      if (this.id === 'packets_send') return;
      countTotalTroops();
      salvarConfig();
      atualizarReserva();
      atualizarDestinos();
    });

    // ao sair da caixa de coordenadas, grava a lista completa (com o destino desta pagina)
    $('#dest_list').on('change', function () {
      destinosAtivos(true);
      salvarConfig();
      atualizarDestinos();
    });

    $('#fila_reset').on('click', function () {
      salvarFila({ feitos: [] });
      atualizarDestinos();
      aviso('Fila reiniciada.', 'info');
    });

    $('input[name=dist_mode]').on('change', atualizarDistribuicao);
    $('#spare_near').on('change', atualizarDistribuicao);
    $('#spare_edit').on('click', function () { $('#spare_inputs').toggle(); });
    $('input[name=batch]').on('change', atualizarLote);

    // atalhos 25 / 50 / 75 / tudo / zerar
    $('#ss_panel').on('click', '.ss-chip', function () {
      var pct = parseInt($(this).attr('data-pct'), 10);
      exibidas.forEach(function (u) {
        $('#' + u + 'send').val(Math.floor((lastTotals[u] || 0) * pct / 100));
      });
      atualizarResumo();
      salvarConfig();
    });

    // "max" por tropa
    $('#ss_panel').on('click', '.ss-max', function () {
      var u = $(this).attr('data-u');
      $('#' + u + 'send').val(lastTotals[u] || 0);
      atualizarResumo();
      salvarConfig();
    });

    // meta de populacao: reparte proporcionalmente entre as tropas (explorador fica de fora)
    $('#packets_send').on('input', function () {
      var meta = parseFloat($(this).val());
      if (!(lastPop > 0) || Number.isNaN(meta) || meta < 0) return;
      var ratio = Math.min(meta / lastPop, 1);
      exibidas.forEach(function (u) {
        $('#' + u + 'send').val(u === 'spy' ? 0 : Math.floor((lastTotals[u] || 0) * ratio));
      });
      atualizarResumo();
      salvarConfig();
    });

    $('#group_select').on('change', async function () {
      var sel = $(this);
      var id = String(sel.val());
      var set = await carregarAldeiasDoGrupo(id);

      if (!set) {
        groupCoords = null;
        if (id !== '0') {
          sel.val('0');
          aviso('Não consegui carregar as aldeias desse grupo. Usando as aldeias da tabela.', 'erro');
        }
        atualizarStatusGrupo();
        countTotalTroops();
        salvarConfig();
        return;
      }

      var tabela = coordsDaTabela();
      var comuns = 0;
      set.forEach(function (c) { if (tabela.has(c)) comuns++; });
      groupCoords = (id === '0') ? null : set;
      salvarConfig();

      if (comuns < set.size) {
        // a tabela do jogo nao tem as aldeias desse grupo: muda o grupo do proprio jogo
        atualizarStatusGrupo();
        trocarGrupoNoJogo(id);
        return;
      }
      atualizarStatusGrupo();
      countTotalTroops();
    });

    $('#btn_fill').on('click', function () {
      fillInputs().catch(function (e) {
        console.error('[ApoioEmMassa] erro ao preencher', e);
        aviso('Erro ao preencher (veja o console, F12).', 'erro');
      });
    });

    $('#btn_calc').on('click', function () {
      countTotalTroops();
      atualizarStatusGrupo();
      aviso('Disponibilidade recalculada.', 'info');
    });
  }

  // ------------------------- INICIO -------------------------

  async function main() {
    addCssStyle();
    createMainInterface();
    addEvents();
    countTotalTroops();
    atualizarStatusGrupo();
    await carregarGrupos();
    atualizarStatusGrupo();
  }

  main().catch(function (e) {
    console.error('[ApoioEmMassa] erro ao iniciar', e);
    try { UI.ErrorMessage('Erro ao iniciar o script (veja o console, F12).'); } catch (x) { /* sem UI */ }
  });
})();
