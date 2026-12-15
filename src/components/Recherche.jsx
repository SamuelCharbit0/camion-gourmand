function Recherche({ valeur, onChangerValeur }) {
  return (
    <input
      type="search"
      placeholder="Rechercher un plat…"
      aria-label="Rechercher un plat"
      value={valeur}
      onChange={(e) => onChangerValeur(e.target.value)}
    />
  );
}

export default Recherche;