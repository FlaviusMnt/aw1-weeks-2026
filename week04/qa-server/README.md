# `qa-server`

QUALI SONO LE COLLEZIONI CHE ANDREMO A MANIPOLARE?? -> ANSWERS E QUESTIONS
QUAL è L'IDENTIFICATORE DELLE DOMANDE E RISPOSTE ? UN NUMERO(ID)


The `qa-server` is the server-side app companion for HeapOverrun. It presents some APIs to perform some CRUD operations on questions and their answers.

## APIs
Hereafter, we report the designed HTTP APIs, also implemented in the project.

QUALI API FACCIAMO ?

-TUTTE LE RISPOSTE/DOMANDE DI UN CERTO UTENTE( /questions?user=<utente>)

-AGGIUNGERE UNA DOMANDA (POST QUESTIONS)
-ELIMINARE UNA DOMANDA (DELETE /ID)
-OTTENERE TUTTE LE DOMANDE (GET ANSWERS)
-AGGIORNARE UNA DOMANDA (PUT A QUESTIONS/ID)

-AGGIUNGERE UNA RISPOSTA 
-ELIMINARE UNA RISPOSTA (DELETE ANSWERS/ID)
-AGGIORNARE UNA RISPOSTA (PUT ANSWERS/ID)
-VOTARE UNA RISPOSTA (tipo PETCH) oppure, partiamo dalla URL POST /answers/<id>/
prendo il concetto di relazione azione(posso fare una post e una put aggiorna)
(QUI A NOI NON FREGA NINETE CHE CI SIA UN DATABSE SOPRATTTUTTO ALL'API NON INTERESSA NULLA)
(NON C'è UNA CORRISPONDENA COL DATABASE, PERCHE SONON DUE LIVELLI DIVERSI)


*RIASSUNTO*

-AGGIUNGERE UNA DOMANDA POST /quesstions
-OTTENERE TUTTE LE DOMANDE GET /questions
-OTTENERE UNA SINGOLA DOMANDA GET /questions/<id>
-OTTENERE TUTTE LE RISPOSTE GET /answers
-AGGIUNGERE UNA RISPOSTA POST /answers
-AGGIORNARE UNA RISPOSTA PUT /answers/<id>
-VOTARE UNA RISPOSTA POST /answers/<id>/vote    



### __Title__

URL: `/`

HTTP Method: Pick one.

Description: What I do.

Request body:
```
A short example, if any
```

Response: How I reply.

Response body:
```
A short example, if any
```