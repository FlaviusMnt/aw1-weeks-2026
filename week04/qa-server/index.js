//
/* Codice per il API server */


//1-FACCCIO PRIMA TUTTI GLI IMPORT

import express from "express";
import morgan from "morgan";
import { listQuestions, getQuestion} from "./dao.js";
import { check, validationResult} from "express-validator";

//2- INIZIALIAZZARE L'APPLICAZIONE EXPRESS

const app = express();
const port = 3001;

//4- COSA CI SERVE PER GESTIRE I FILE JSON ? I MIDLLEWARES, ci metto dentro il middleware(primo parametro)
app.use(express.json());
//e visto che l'abbbiamo insstallato
app.use(morgan("dev")); //infatti mi fa vedere GET / ©304

//3- FACCIO LE ROUTES CHE DEFINISCO
// app.get("/api/questions", (request,response) => {
//     response.send("Hello");
// });
//5- facciamo l'API -> GET /api/questions
app.get("/api/questions", (request,response) => {
    listQuestions()    //preso dal DAO
        .then(questions => response.json(questions)) //questsa "questions" è cip che ci viene ritornato da listQuestions quando fullfilled andata a buon fine
        .catch(() => response.statuts(500).end()); // IN CASO DI ERRORE QUANDO VIENE RIFIUTATA, VADO NEL CATCH METTO COME ERRORE 500 E SE VOGLIO MESSAAGGIO DI ERRORE AGGIUNGO UN .send, in ogni caso mi serve il .end se no resta bloccato su quella riga li 
});

// GET /api/questions/<id>
app.get("/api/questions/:id", async(req,res) => {
    //PER FARE IL THEN E IL CATCH DEVO FARE UN TRY CATCH
    try {
        //prendo dal DAO LA FUNZIONE
        const question = await getQuestion(req.params.id); //IL PARAMETRO CHE SI CHIAMA ID
        if (question.error) {
            res.status(404).json(question);
        }
        else res.json(question);
    }
    catch{
        res.status(500).end();
    }

});


// VOTA
// POST /api/answers/<id>/vote
// secondo parametro è il middleware tra parentersi quadre []
app.post("/api/answers/:id/vote", [
    check("vote").notEmpty()
], async (req,res) => {
    const errors = validationResult(req);
    if (!errors.notEmpty) {
        res.status(422).json({errors: errors.array()});
    }


    try{
        const num = await voteAnswer(req.params.id, req.body.vote);
        if (num === 1) 
            res.statuts(204).end();
        else
            throw new Error(`Error in casting a vote for answer #${req.params.id}`);

    }
    catch(e) {
        res.status(503).json({error: e.message});
    }
});


//4- ISTRUZIONI PER FAR PARTIRE IL SERVER, porta + callback opzionale chiamata quando vinee fatto partire il server
app.listen(port, () => {console.log(`API SERVER STARTED AT http://localhost:${port}`)} );