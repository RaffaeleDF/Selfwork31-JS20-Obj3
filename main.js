let bowling = {
  players: [
    { name: "Livio", scores: [] },
    { name: "Paola", scores: [] },
    { name: "Filippo", scores: [] },
    { name: "Giuseppe", scores: [] }
  ],

  // Crea 10 punteggi casuali per ogni giocatore
  creaPunteggi: function () {
    this.players.forEach(function (player) {
      player.scores = [];

      for (let i = 0; i < 10; i++) {
        let punteggio = Math.floor(Math.random() * 10) + 1;
        player.scores.push(punteggio);
      }
    });
  },

  // Trova il punteggio finale di ogni giocatore
  trovaPunteggioFinale: function () {
    this.players.forEach(function (player) {
      let somma = 0;

      player.scores.forEach(function (score) {
        somma += score;
      });

      player.finalScore = somma;
    });
  },

  // Aggiunge un nuovo giocatore e crea 10 punteggi
  aggiungiGiocatore: function (name) {
    let nuovoGiocatore = {
      name: name,
      scores: []
    };

    for (let i = 0; i < 10; i++) {
      let punteggio = Math.floor(Math.random() * 10) + 1;
      nuovoGiocatore.scores.push(punteggio);
    }

    this.players.push(nuovoGiocatore);
  },

  // Determina il vincitore
  trovaVincitore: function () {
    let vincitore = this.players[0];

    this.players.forEach(function (player) {
      if (player.finalScore > vincitore.finalScore) {
        vincitore = player;
      }
    });

    console.log(
      "Il vincitore è " +
      vincitore.name +
      " con " +
      vincitore.finalScore +
      " punti!"
    );
  },

  // EXTRA: crea la classifica
  classifica: function () {
    let classifica = [...this.players];

    classifica.sort(function (a, b) {
      return b.finalScore - a.finalScore;
    });

    console.log("CLASSIFICA:");

    classifica.forEach(function (player, index) {
      console.log(
        index + 1 + "° " +
        player.name +
        " - " +
        player.finalScore +
        " punti"
      );
    });
  }
};

// Creo i punteggi
bowling.creaPunteggi();

// Calcolo il totale di ogni giocatore
bowling.trovaPunteggioFinale();

// Aggiungo un nuovo giocatore
bowling.aggiungiGiocatore("Raffaele");

// Calcolo anche il punteggio del nuovo giocatore
bowling.trovaPunteggioFinale();

// Trovo il vincitore
bowling.trovaVincitore();

// Creo la classifica
bowling.classifica();