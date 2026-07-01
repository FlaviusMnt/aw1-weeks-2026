# `qa-server`
# ‘QUALI SONO LE COLLEZIONI CHE ANDREMO A MANIPOLARE?? -> ANSWERS E QUESTIONS
QUAL è L'IDENTIFICATORE DELLE DOMANDE E RISPOSTE ? UN NUMERO(ID)‘

The `qa-server` is the server-side app companion for HeapOverrun. It presents some APIs to perform some CRUD operations on questions and their answers.

## APIs
Hereafter, we report the designed HTTP APIs, also implemented in the project.

*201(created) in caso tipo di creazione domanda/risposta

Summary
1) list the questions GET /questions
2) get a single question GET /questions/
list the answers GET /answers
add a new answer POST /answers
3) update an existing answer PUT /answers/
4) vote for an answer POST /answers//vote



### 1\) LIST THE QUESTIONS

URL: `/api/questions ma anche /api/v1/questions oppure quella iniziale /questions non dipende dall'architettura della URL`

HTTP Method: GET.

Description: Retrieve all the questions.

Request body: GET NON HA CORPO DELLA RICHEISTA X
```
A short example, if any (GET NON HA CORPO DELLA RICHEISTA X)
```

Response: `200 OK` (success) or `500 Internal Server Error` (failure). In case of success, returns an array of question in JSON format(see below);
otherwise, an error message.

Response body:
```
[
    {
        "id" : 1,
        "text" : "Is Javascript bettere thant Python?",
        "author" : {
            "luigi.derussis@polito.it",
            "id" : 1
        },
        "date" : "2026-02-26"
    }
]
```

### 2\) GET A SINGLE QUESTION

URL: `/api/questions/<id`

HTTP Method: GET 

Description: Retrieve the question identified by id <id>. 

Request body: X
```
X
```

Response: `200 OK` (success), `404 Not Found` (failure, if id doesn't exist, tipo metto id 34924 ma ho solo 2 id e non  lo trova nel database quindi query vuota) or `500 Internal Server Error` (failure). In case of success, returns an array of question in JSON format(see below);
otherwise, an error message.

Response body:
```
ovviamente senza quadre perchè me ne da solo una.

{
    "id" : 1,
    "text" : "Is Javascript bettere thant Python?",
    "author" : {
        "luigi.derussis@polito.it",
        "id" : 1
    },
    "date" : "2026-02-26"
}
```

### 3\) UPDATE AN ANSWER

URL: `/api/answer/<id>`

HTTP Method: PUT

Description: Update the answer identified by id <id>

Request body: 
```
id non ce lha perchè è gia nella URL, DOBBIAMO PASSARE AGGIORNAMENTO DI UNA DOMANDA
{
    
    "text" : "Maybe!",
    "author" : {
        "luigi.derussis@polito.it",
        "id" : 1
    },
    "date" : "2026-02-26"
}
```

Response: `200 OK` (success), `404 Not Found` (failure, if id doesn't exist) or `500 Internal Server Error` (failure).If the request body isn't valid, `422 Unprocessable Entity` (validation error). 

Response body: X
```
X
```

### 4\) VOTE FOR AN ANSWER

URL: `/api/answer/<id>/vote`

HTTP Method: POST perchè è un azione che vogliamo fare su una risorsa.

Description: Upvote(+1) or downvote(-1) the answer identified by id <id>

Request body:
```
{
    "vote" : "up"
}
```

Response: `204 No content` (success), `404 Not Found` (failure, if id doesn't exist) or `500 Internal Server Error` (failure).If the request body isn't valid, `422 Unprocessable Entity` (validation error). 

Response body:
```
A short example, if any
```