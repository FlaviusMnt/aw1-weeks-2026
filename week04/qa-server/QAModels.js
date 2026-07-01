/*LA FUNZIONE COSTRUTTRICE DELLE DOMANDE E DELLE RISPOSTE ESATTAMANETE COME ABBIAMO SEMPRE FATTO*/


/* Come l'esercizio di settimana 3 ma senza metodi */
import dayjs from "dayjs";

function Question(id, text, authorEmail, authorId, date) {
  this.id = id;
  this.text = text;
  this.author = {email: authorEmail, id: authorId};
  this.date = dayjs(date);
}

function Answer(id, text, authorEmail, authorId, date, score = 0) {
  this.id = id;
  this.text = text;
  this.author = {email: authorEmail, id: authorId};
  this.score = score;
  this.date = dayjs(date);
}

// ESPORTATI CON LE PARENTESI GRAFFE E LE IMPORTIAMO NEL DAO, CI SERVONO SEMPRE LE PARENTESTI GRAFFE
export {Question, Answer};
