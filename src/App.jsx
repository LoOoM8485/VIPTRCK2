import React, { useEffect, useMemo, useRef, useState } from 'react';
import { db } from './firebase';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';

const DOC_REF = doc(db, 'appN3', 'main');

const PLAYERS = [
  { id: '6960008929', name: 'PHUA WEI SENG' },
  { id: '6960031366', name: 'VELAŠEVIĆ DANILO' },
  { id: '6960073965', name: 'MITROVIĆ DUŠKO' },
  { id: '6960105864', name: 'STOJANOVIĆ VLADA' },
  { id: '6960188263', name: 'HOLZ FEDOR' },
  { id: '6960193139', name: 'KOON JASON ANTHONY' },
  { id: '6960193383', name: 'ANTONIUS PATRIK' },
  { id: '6960201286', name: 'TANG CHI HANG DANIEL' },
  { id: '6960201300', name: 'LOELIGER LINUS ALARIK' },
  { id: '6960201350', name: 'DVORESS DANIEL' },
  { id: '6960201353', name: 'SOYZA CHRISTOPHER MICHAEL' },
  { id: '6960201354', name: 'HAXTON ISAAK BLUM' },
  { id: '6960201372', name: 'FOXEN WILLIAM ALEXANDER' },
  { id: '6960201380', name: 'BADZIAKOUSKI MIKITA' },
  { id: '6960201382', name: 'WATSON MICHAEL' },
  { id: '6960201426', name: 'VOGELSANG CHRISTOPH' },
  { id: '6960201428', name: 'EIBINGER MATTHIAS' },
  { id: '6960202455', name: 'KALAĐURĐEVIĆ DEJAN' },
  { id: '6960202502', name: 'ZUBOV ALEKSANDR' },
  { id: '6960222334', name: 'BUHAIOV NAZAR' },
  { id: '6960235375', name: 'MATEOS DIAZ ADRIAN' },
  { id: '6960235377', name: 'PONAKOVS ALEKSEJS' },
  { id: '6960235378', name: 'BOIKA ALIAKSEI' },
  { id: '6960235380', name: 'KULEV ALEX KRISTIYAN' },
  { id: '6960235383', name: 'MARTIROSIAN ARTUR' },
  { id: '6960235384', name: 'CHALOT BENJAMIN MICHEL GERARD' },
  { id: '6960235385', name: 'HEATH BENJAMIN FRANK' },
  { id: '6960235395', name: 'NGUYEN CHRISTOPHER NAM' },
  { id: '6960235398', name: 'SMITH DANIEL STEVEN' },
  { id: '6960235401', name: 'DING BIAO' },
  { id: '6960235420', name: 'YAROSHEVSKYY IGOR' },
  { id: '6960235430', name: 'JAFFE JONATHAN REED' },
  { id: '6960235431', name: 'DICKERSON JULES HUGO TIGER' },
  { id: '6960235442', name: 'LEE WAI KIAT' },
  { id: '6960235444', name: 'ROITER KLEMENS' },
  { id: '6960235447', name: 'STURM LEON MARCEL' },
  { id: '6960235448', name: 'MAUE LEONARD OLIVER' },
  { id: '6960235481', name: 'NOUIRA MAHER' },
  { id: '6960235482', name: 'MOSBOCK MARIO' },
  { id: '6960235495', name: 'PETRANGELO NICHOLAS VINCENT' },
  { id: '6960235499', name: 'KISACIKOGLU ORPEN' },
  { id: '6960235500', name: 'PUNSRI PUNNAT' },
  { id: '6960235502', name: 'HAJIYEV RAMIN' },
  { id: '6960235507', name: 'SUVARNA SANTHOSH' },
  { id: '6960235508', name: 'WINTER SEAN SEXTON' },
  { id: '6960235511', name: 'CHIDWICK STEPHEN JAMES' },
  { id: '6960235513', name: 'SCHWECHT TOBIAS MARCUS' },
  { id: '6960235876', name: 'VAITIEKUNAS PAULIUS' },
  { id: '6960235879', name: 'TOLLERENE BENJAMIN TRAVIS' },
  { id: '6960235897', name: 'REZAEI DANIEL' },
  { id: '6960235978', name: 'JU SAMUEL' },
  { id: '6960236109', name: 'THOREL JEAN NOEL ANDRE ROBERT' },
  { id: '6960236111', name: 'DELVAL FREDERIC BENOIT ROLAND' },
  { id: '6960236144', name: 'MALINOWSKI WIKTOR' },
  { id: '6960236262', name: 'ROBL TIMOTHY RAYMOND' },
  { id: '6960236287', name: 'PARSSINEN EELIS' },
  { id: '6960245075', name: 'ZHANG YU' },
  { id: '6960245076', name: 'REARD ALEXANDRE MARIE' },
  { id: '6960245078', name: 'WAKIL AMEER JAMIL MOSES' },
  { id: '6960245085', name: 'MIKOLAITIS DOMINYKAS' },
  { id: '6960245086', name: 'JORSTAD ESPEN UHLEN' },
  { id: '6960245167', name: 'MUHLOCKER THOMAS RYO' },
  { id: '6960245170', name: 'FUCHS TOM ROBIN' },
  { id: '6960245181', name: 'ELAMAWY SAMEH' },
  { id: '6960245185', name: 'HO POSEIDON HAI-CHI' },
  { id: '6960245186', name: 'PLAUŠINAITIS PAULIUS' },
  { id: '6960245198', name: 'BICKNELL KRISTEN DAWN' },
  { id: '6960245203', name: 'LONIS JESSE DAVIDSON' },
  { id: '6960245205', name: 'PIRES NEFFA SIMAO JOAO PAULO' },
  { id: '6960245206', name: 'GARIBLI ILKIN' },
  { id: '6960245207', name: 'ISMAYILOV JAVID' },
  { id: '6960245364', name: 'LIU XUAN' },
  { id: '6960245455', name: 'SHORNIKAU MAKSIM' },
  { id: '6960245456', name: 'CHAUSKIN NATAN' },
  { id: '6960245635', name: 'KENNEY BRYN J' },
  { id: '6960256115', name: 'KUDINOV VICTOR' },
  { id: '6960256116', name: 'LIPP MATTHIAS SEBASTIAN' },
  { id: '6960256117', name: 'LOZUYK ALEXEY' },
  { id: '6960256118', name: 'KLAPSTEIN MATTHEW RAINE' },
  { id: '6960256120', name: 'KANIT MUSTAPHA' },
  { id: '6960256121', name: 'JESCHKA HANNES WIELAND' },
  { id: '6960256123', name: 'MULLUR SAMUEL SABU' },
  { id: '6960256125', name: 'PIEKAZEWICZ MIGUEL ALISSON' },
  { id: '6960256126', name: 'PITAVY EMILIEN' },
  { id: '6960256128', name: 'THEOLOGIS ALEXANDROS' },
  { id: '6960256130', name: 'BOROVKOV ALEKSEI' },
  { id: '6960256131', name: 'D ALESSANDRO DAVID PAUL' },
  { id: '6960256140', name: 'ZLOTNIKOV ANATOLY' },
  { id: '6960256142', name: 'GAHL SEBASTIAN PETER' },
  { id: '6960256149', name: 'STEPHENS KENT CAMPBELL' },
  { id: '6960256154', name: 'YAU ETHAN JUN SENG' },
  { id: '6960256155', name: 'BRUNETTO KERBER KELVIN ANDRE' },
  { id: '6960256157', name: 'GUTIERREZ HERNANDEZ ELIAS ADRIAN' },
  { id: '6960256161', name: 'BEDIR SELAHADDIN' },
  { id: '6960256173', name: 'SOLTANOV MIKHAIL' },
  { id: '6960256188', name: 'ESHKAR EYAL' },
  { id: '6960256190', name: 'KNIGHT CURTIS TURNER' },
  { id: '6960256192', name: 'BOIVIN THOMAS' },
  { id: '6960256197', name: 'UNUBUKH BATMUNKH' },
  { id: '6960256199', name: 'NIEDERREITER FABIAN' },
  { id: '6960256204', name: 'CHAOUI ROQAI MEHDI' },
  { id: '6960256205', name: 'LOCOCO ALEJANDRO ANDRES' },
  { id: '6960256209', name: 'KISELEV DANIIL' },
  { id: '6960256265', name: 'GABRIEL LOUIS GERARD BERNARD' },
  { id: '6960256268', name: 'DA SILVA MOTA RAFAEL' },
  { id: '6960256287', name: 'STOKES SHANEIL EVANS' },
  { id: '6960256321', name: 'COKALIONG CHASE' },
  { id: '6960230055', name: 'PAVIĆEVIĆ ALEKSA' },
  { id: '6960256150', name: 'JORDANIA KAKHI' },
  { id: '6960256280', name: 'ALKHAN EMIL' },
  { id: '6960256151', name: 'ARVELADZE NIKOLOZ' },
  { id: '6960256354', name: 'BINDER BERNHARD' },
  { id: '6960235999', name: 'MADHARIWAR KRISHNA' },
  { id: '6960256159', name: 'MORIHAIN GILLES GERARD' },
  { id: '6960256124', name: 'PHAM CONG' },
  { id: '6960245175', name: 'WANG YE' },
  { id: '6960201368', name: 'CHAN WAI LEONG' },
  { id: '6960245645', name: 'UNLU SINAN' },
  { id: '6960188070', name: 'YONG SENG CHEN' },
  { id: '6960256372', name: 'MO JASON' },
  { id: '6960256342', name: 'MULLUR SALVIN JOSEPH' },
  { id: '6960201268', name: 'YONG ROBERT THOMAS' },
  { id: '6960256368', name: 'ENRIQUEZ GALLO STEVE JAVIER' },
  { id: '6960188145', name: 'CAO RUI' },
  { id: '6960256355', name: 'BROOKS JONATHAN MICHAEL' },
  { id: '6960245087', name: 'VOULGARIS HARALABOS' },
  { id: '6960245202', name: 'TEUSL JESSICA' },
  { id: '6960256373', name: 'BERG ANDRE BYE' },
  { id: '6960256371', name: 'TALVITIE ELIAS JAANKKO OSKARI' },
  { id: '6960256334', name: 'ANDRADE GABRIEL ALEJANDRO' },
  { id: '6960236163', name: 'KALIETINA DIANA' },
  { id: '6960235440', name: 'MOKRI ROSHANFEKR KAYHAN' },
  { id: '6960188178', name: 'DECAROLIS ALFRED JOSEPH' },
  { id: '6960245077', name: 'DE BERRY CHAD VINSON' },
  { id: '6960235376', name: 'DAHER ALBERT' },
  { id: '6960235491', name: 'VASKABOINIKAU MIKALAI' },
  { id: '6960235421', name: 'NIKIFOROV ILYA' },
  { id: '6960188096', name: 'YONG WAI KIN' },
];

function createInitialState() {
  return {
    players: PLAYERS.map((p) => ({
      ...p,
      giftNlh: false,
      giftPlo: false,
      form: false,
    })),
    filters: {
      missingNlh: false,
      missingPlo: false,
      missingForm: false,
      complete: false,
    },
    search: '',
    sort: {
      field: 'id',
      direction: 'asc',
    },
  };
}

function mergeState(data) {
  const base = createInitialState();
  const baseIds = new Set(PLAYERS.map((p) => String(p.id)));
  const existingPlayers = data?.players || [];

  const manualPlayers = existingPlayers.filter(
    (p) => !baseIds.has(String(p.id))
  );

  const existing = new Map(existingPlayers.map((p) => [String(p.id), p]));

  const fullPlayerList = [...PLAYERS, ...manualPlayers];

  return {
    ...base,
    ...data,
    filters: data?.filters || base.filters,
    sort: data?.sort || base.sort,
    players: fullPlayerList.map((p) => ({
      ...p,
      giftNlh: Boolean(existing.get(String(p.id))?.giftNlh),
      giftPlo: Boolean(existing.get(String(p.id))?.giftPlo),
      form: Boolean(existing.get(String(p.id))?.form),
      manual: Boolean(p.manual),
    })),
  };
}

export default function App() {
  const [state, setState] = useState(createInitialState());
  const [loaded, setLoaded] = useState(false);
  const latestRef = useRef(state);

  useEffect(() => {
    latestRef.current = state;
  }, [state]);

  useEffect(() => {
    async function init() {
      const snap = await getDoc(DOC_REF);

      if (!snap.exists()) {
        await setDoc(DOC_REF, createInitialState());
      }

      return onSnapshot(DOC_REF, (snapshot) => {
        if (snapshot.exists()) {
          setState(mergeState(snapshot.data()));
          setLoaded(true);
        }
      });
    }

    let unsubscribe;

    init().then((unsub) => {
      unsubscribe = unsub;
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  async function saveState(newState) {
    latestRef.current = newState;
    setState(newState);
    await setDoc(DOC_REF, newState);
  }

  function updateField(id, field) {
    const current = latestRef.current;

    saveState({
      ...current,
      players: current.players.map((player) =>
        player.id === id ? { ...player, [field]: !player[field] } : player
      ),
    });
  }

  function addPlayer() {
    const id = window.prompt('Enter Player ID:');
    if (!id) return;

    const cleanId = id.trim();
    if (!cleanId) return;

    const exists = latestRef.current.players.some(
      (player) => String(player.id) === String(cleanId)
    );

    if (exists) {
      alert('This ID already exists.');
      return;
    }

    const name = window.prompt('Enter Player Name:');
    if (!name) return;

    const cleanName = name.trim().toUpperCase();
    if (!cleanName) return;

    const current = latestRef.current;

    const newPlayer = {
      id: cleanId,
      name: cleanName,
      giftNlh: false,
      giftPlo: false,
      form: false,
      manual: true,
    };

    saveState({
      ...current,
      players: [...current.players, newPlayer],
    });
  }

  function toggleFilter(filterName) {
    const current = latestRef.current;

    saveState({
      ...current,
      filters: {
        ...current.filters,
        complete: filterName === 'complete' ? !current.filters.complete : false,
        [filterName]: !current.filters[filterName],
      },
    });
  }

  function clearFilters() {
    saveState({
      ...latestRef.current,
      filters: {
        missingNlh: false,
        missingPlo: false,
        missingForm: false,
        complete: false,
      },
    });
  }

  function setSearch(search) {
    saveState({
      ...latestRef.current,
      search,
    });
  }

  function setSort(field) {
    const current = latestRef.current;
    const currentSort = current.sort || { field: 'id', direction: 'asc' };

    const direction =
      currentSort.field === field && currentSort.direction === 'asc'
        ? 'desc'
        : 'asc';

    saveState({
      ...current,
      sort: {
        field,
        direction,
      },
    });
  }

  function resetAll() {
    if (!window.confirm('Reset all Gift/Form ticks?')) return;

    const current = latestRef.current;

    saveState({
      ...current,
      players: current.players.map((player) => ({
        ...player,
        giftNlh: false,
        giftPlo: false,
        form: false,
      })),
    });
  }

  const counts = useMemo(() => {
    return {
      total: state.players.length,
      nlh: state.players.filter((p) => p.giftNlh).length,
      plo: state.players.filter((p) => p.giftPlo).length,
      form: state.players.filter((p) => p.form).length,
    };
  }, [state.players]);

  const filteredPlayers = useMemo(() => {
    const search = state.search.trim().toLowerCase();
    const filters = state.filters || {};
    const sort = state.sort || { field: 'id', direction: 'asc' };

    const filtered = state.players.filter((player) => {
      const matchesSearch =
        player.name.toLowerCase().includes(search) ||
        player.id.toLowerCase().includes(search);

      if (!matchesSearch) return false;

      if (filters.complete) {
        return player.giftNlh && player.giftPlo && player.form;
      }

      if (filters.missingNlh && player.giftNlh) return false;
      if (filters.missingPlo && player.giftPlo) return false;
      if (filters.missingForm && player.form) return false;

      return true;
    });

    return filtered.sort((a, b) => {
      let result = 0;

      if (sort.field === 'id') {
        result = Number(a.id) - Number(b.id);
      }

      if (sort.field === 'name') {
        result = a.name.localeCompare(b.name);
      }

      if (['giftNlh', 'giftPlo', 'form'].includes(sort.field)) {
        result = Number(a[sort.field]) - Number(b[sort.field]);
      }

      return sort.direction === 'asc' ? result : -result;
    });
  }, [state.players, state.search, state.filters, state.sort]);

  if (!loaded) {
    return <div style={styles.loading}>Loading APP N3...</div>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.app}>
        <header style={styles.header}>
          <div>
            <img src="/logo.png" alt="Logo" style={styles.logo} />
            <h1 style={styles.title}>APP N3 — GIFT / FORM TRACKER</h1>
          </div>

          <div style={styles.counterRow}>
            <Counter label="TOTAL" value={counts.total} />
            <Counter label="NLH" value={counts.nlh} color="#dcfce7" />
            <Counter label="PLO" value={counts.plo} color="#dbeafe" />
            <Counter label="FORM" value={counts.form} color="#fef3c7" />
          </div>
        </header>

        <section style={styles.controls}>
          <input
            value={state.search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID or name..."
            style={styles.search}
          />

          <button style={styles.button} onClick={clearFilters}>
            ALL
          </button>

          <button
            style={
              state.filters.missingNlh ? styles.activeButton : styles.button
            }
            onClick={() => toggleFilter('missingNlh')}
          >
            MISSING NLH
          </button>

          <button
            style={
              state.filters.missingPlo ? styles.activeButton : styles.button
            }
            onClick={() => toggleFilter('missingPlo')}
          >
            MISSING PLO
          </button>

          <button
            style={
              state.filters.missingForm ? styles.activeButton : styles.button
            }
            onClick={() => toggleFilter('missingForm')}
          >
            MISSING FORM
          </button>

          <button
            style={state.filters.complete ? styles.activeButton : styles.button}
            onClick={() => toggleFilter('complete')}
          >
            COMPLETE
          </button>

          <button style={styles.addButton} onClick={addPlayer}>
            ADD PLAYER
          </button>

          <button style={styles.resetButton} onClick={resetAll}>
            RESET
          </button>
        </section>

        <section style={styles.tableWrap}>
          <div style={styles.tableHeader}>
            <SortHead
              label="ID"
              field="id"
              sort={state.sort}
              setSort={setSort}
            />
            <SortHead
              label="NAME"
              field="name"
              sort={state.sort}
              setSort={setSort}
            />
            <SortHead
              label="GIFT NLH"
              field="giftNlh"
              sort={state.sort}
              setSort={setSort}
            />
            <SortHead
              label="GIFT PLO"
              field="giftPlo"
              sort={state.sort}
              setSort={setSort}
            />
            <SortHead
              label="FORM"
              field="form"
              sort={state.sort}
              setSort={setSort}
            />
          </div>

          {filteredPlayers.map((player) => {
            const nameStyle = getNameStyle(player);

            return (
              <div key={player.id} style={styles.row}>
                <div style={styles.idCell}>{player.id}</div>

                <div style={{ ...styles.nameCell, ...nameStyle }}>
                  {player.name}
                </div>

                <TickButton
                  active={player.giftNlh}
                  onClick={() => updateField(player.id, 'giftNlh')}
                  label="NLH"
                />

                <TickButton
                  active={player.giftPlo}
                  onClick={() => updateField(player.id, 'giftPlo')}
                  label="PLO"
                />

                <TickButton
                  active={player.form}
                  onClick={() => updateField(player.id, 'form')}
                  label="FORM"
                />
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}

function SortHead({ label, field, sort, setSort }) {
  const active = sort?.field === field;
  const arrow = active ? (sort.direction === 'asc' ? ' ▲' : ' ▼') : '';

  return (
    <button onClick={() => setSort(field)} style={styles.sortHeaderButton}>
      {label}
      {arrow}
    </button>
  );
}

function Counter({ label, value, color = 'white' }) {
  return (
    <div style={{ ...styles.counter, background: color }}>
      <div style={styles.counterLabel}>{label}</div>
      <div style={styles.counterValue}>{value}</div>
    </div>
  );
}

function TickButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={active ? styles.tickActive : styles.tickButton}
    >
      {active ? '✓' : label}
    </button>
  );
}

function getNameStyle(player) {
  if (player.giftNlh && player.giftPlo && player.form) {
    return styles.nameGold;
  }

  if (player.giftNlh && player.giftPlo && !player.form) {
    return styles.nameRed;
  }

  if (player.giftNlh && !player.giftPlo) {
    return styles.nameGreen;
  }

  if (player.giftPlo && !player.giftNlh) {
    return styles.nameBlue;
  }

  return {};
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#e5e7eb",
    padding: 10,
    fontFamily: "Arial, Helvetica, sans-serif",
    boxSizing: "border-box",
  },

  app: {
    maxWidth: 900,
    margin: "0 auto",
    background: "white",
    borderRadius: 14,
    padding: 10,
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },

  loading: {
    padding: 40,
    fontFamily: "Arial",
    fontWeight: 900,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  logo: {
    height: 58,
    maxWidth: 200,
    objectFit: "contain",
  },

  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 900,
    color: "#111827",
  },

  counterRow: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },

  counter: {
    border: "2px solid #111827",
    borderRadius: 10,
    minWidth: 70,
    padding: 5,
    textAlign: "center",
  },

  counterLabel: {
    fontSize: 10,
    fontWeight: 900,
    color: "#475569",
  },

  counterValue: {
    fontSize: 22,
    fontWeight: 900,
    color: "#111827",
  },

  controls: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
    marginBottom: 10,
  },

  search: {
    flex: "1 1 220px",
    minHeight: 34,
    borderRadius: 8,
    border: "2px solid #94a3b8",
    padding: "0 10px",
    fontSize: 14,
    fontWeight: 800,
    color: "#111827",
    background: "#ffffff",
  },

  button: {
    border: "2px solid #334155",
    background: "#f8fafc",
    color: "#111827",
    borderRadius: 8,
    padding: "7px 9px",
    fontWeight: 900,
    cursor: "pointer",
  },

  activeButton: {
    border: "2px solid #111827",
    background: "#111827",
    color: "#ffffff",
    borderRadius: 8,
    padding: "7px 9px",
    fontWeight: 900,
    cursor: "pointer",
  },

  addButton: {
    border: "2px solid #15803d",
    background: "#22c55e",
    color: "#ffffff",
    borderRadius: 8,
    padding: "7px 9px",
    fontWeight: 900,
    cursor: "pointer",
  },

  resetButton: {
    border: "2px solid #b91c1c",
    background: "#ef4444",
    color: "#ffffff",
    borderRadius: 8,
    padding: "7px 9px",
    fontWeight: 900,
    cursor: "pointer",
  },

  tableWrap: {
    maxHeight: "calc(100vh - 180px)",
    overflowY: "auto",
    border: "2px solid #111827",
    borderRadius: 10,
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "120px 1fr 90px 90px 80px",
    gap: 4,
    background: "#111827",
    color: "#ffffff",
    fontWeight: 900,
    fontSize: 12,
    padding: 6,
    position: "sticky",
    top: 0,
    zIndex: 5,
  },

  sortHeaderButton: {
    background: "transparent",
    color: "#ffffff",
    border: "0",
    fontWeight: 900,
    cursor: "pointer",
    textAlign: "left",
    fontSize: 12,
  },

  row: {
    display: "grid",
    gridTemplateColumns: "120px 1fr 90px 90px 80px",
    gap: 4,
    padding: 4,
    alignItems: "center",
    background: "#f8fafc",
    borderBottom: "1px solid #cbd5e1",
  },

  idCell: {
    fontSize: 12,
    fontWeight: 900,
    background: "#ffffff",
    borderRadius: 6,
    padding: 6,
    textAlign: "center",
    color: "#111827",
  },

  nameCell: {
    fontSize: 13,
    fontWeight: 900,
    background: "#ffffff",
    borderRadius: 6,
    padding: 6,
    color: "#111827",
  },

  nameGreen: {
    background: "#bbf7d0",
    color: "#14532d",
  },

  nameBlue: {
    background: "#bfdbfe",
    color: "#1e3a8a",
  },

  nameRed: {
    background: "#fecaca",
    color: "#7f1d1d",
  },

  nameGold: {
    background: "#facc15",
    color: "#422006",
  },

  tickButton: {
    minHeight: 30,
    borderRadius: 7,
    border: "2px solid #94a3b8",
    background: "#ffffff",
    color: "#111827",
    fontWeight: 900,
    cursor: "pointer",
  },

  tickActive: {
    minHeight: 30,
    borderRadius: 7,
    border: "2px solid #15803d",
    background: "#22c55e",
    color: "#ffffff",
    fontWeight: 900,
    fontSize: 18,
    cursor: "pointer",
  },
};