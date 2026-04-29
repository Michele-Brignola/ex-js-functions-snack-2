/* Snack 1
Crea una funzione che somma due numeri. */
const somma = (num1, num2) => num1 + num2;

/* Snack 2
Crea una arrow function che calcola il quadrato di un numero. */
const quadrato = (num) => num ** 2;

/* Snack 3
Crea una funzione eseguiOperazione. */
const sotrazione = (num1, num2) => num1 - num2;
const moltiplicazione = (num1, num2) => num1 * num2;
const divisione = (num1, num2) => num1 / num2;
const eseguiOperazione = (num1, num2, operazione) => operazione(num1, num2);

/* Snack 4
Crea un generatore di funzioni creaTimer. */
function creaTimer(tempo) {
  return () => {
    setTimeout(() => {
      console.log("Tempo scaduto!");
    }, tempo);
  };
}

/* Snack 5
Crea una funzione stampaOgniSecondo con setInterval. */
function stampaOgniSecondo(messaggio) {
  setInterval(() => {
    console.log(messaggio);
  }, 1000);
}

/* Snack 6
Crea un contatore automatico con setInterval. */
function creaContatoreAutomatico(intervallo) {
  let count = 0;
  return () => {
    setInterval(() => {
      count += 1;
      console.log("Conteggio aumentato ", count);
    }, intervallo);
  };
}

/* Snack 7
Crea una funzione che ferma un timer dopo un certo tempo. */
function eseguiEferma(messaggio, intervallo, durata) {
  const intervalId = setInterval(() => {
    console.log(messaggio);
  }, intervallo);

  setTimeout(() => {
    clearInterval(intervalId);
  }, durata);
}

/* Snack 8
Crea una funzione che simula un conto alla rovescia. */
function contoAllaRovescia(num) {
  let count = num;
  console.log(count);
  const intervallo = setInterval(() => {
    count--;
    console.log(count);
    if (count === 0) {
      console.log("Tempo scaduto!");
      clearInterval(intervallo);
    }
  }, 1000);
}

/* Snack 9
Creare una funzione che esegue una sequenza di operazioni con ritardi. */
function sequenzaOperazioni(operazioni, intervallo) {
  operazioni.forEach((operazione, index) => {
    setTimeout(() => {
      operazione();
    }, intervallo * index);
  });
}

/* Snack 10
Creare un throttler per limitare l’esecuzione di una funzione. */
function creaThrottler(callback, limite) {
  let ultimaEsecuzione = 0;
  return (...args) => {
    const ora = Date.now();
    if (ora - ultimaEsecuzione >= limite) {
      ultimaEsecuzione = ora;
      callback(...args);
    } else {
      console.log("Non posso eseguire.");
    }
  };
}
